/* Remember the Routine: a Simon-style memory game with Physie positions. */
(function () {
  "use strict";

  var BEST_KEY = "sapphire-physie-memory-best";
  var POSES = [
    { id: "attention", name: "Attention",      note: 523.25,  alt: "Sophie standing tall with her hands resting on the sides of her thighs, shoulders back" },
    { id: "yard",      name: "Yard",           note: 587.33,  alt: "Sophie with her arms straight out to the sides at shoulder height" },
    { id: "upward",    name: "Upward Stretch", note: 659.25,  alt: "Sophie with both arms stretched straight up beside her ears" },
    { id: "oblique",   name: "Oblique",        note: 783.99,  alt: "Sophie with her arms stretched up and out in a V" },
    { id: "heave",     name: "Heave",          note: 880.0,   alt: "Sophie with her fists tucked tight to her shoulders" },
    { id: "topstand",  name: "Top Stand",      note: 1046.5,  alt: "Sophie with her elbows out and her fingertips touching on top of her head" },
    { id: "hips",      name: "Hips Firm",      note: 1174.66, alt: "Sophie with her hands on the sides of her ribs, elbows out, fingers pointing up" },
    { id: "crossbend", name: "Cross Bend",     note: 1318.51, alt: "Sophie with her elbows out and her straight fingertips touching just above her chest" }
  ];
  var PRAISE = ["Great routine!", "Brilliant!", "Sophie is impressed!", "You’ve got it!", "Fantastic moves!", "Wow, what a memory!", "Perfect!", "Superstar!"];

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("pose-grid");
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".pose-card"));
  var stage = $("stage");
  var stageImg = $("stage-img");
  var stageSrc = $("stage-src");
  var stageName = $("stage-name");
  var praiseEl = $("praise");
  var statusEl = $("status");
  var srPose = $("sr-pose");
  var startBtn = $("start-btn");
  var watchBtn = $("watch-btn");
  var scoreNow = $("score-now");
  var scoreBest = $("score-best");

  var fx = window.PhysieFX || null;
  var state = "idle";     /* idle | showing | input | cheering | over */
  var sequence = [];
  var inputIdx = 0;
  var cleared = 0;
  var best = loadBest();
  var runId = 0;
  var timers = [];
  var audio = null;
  var praiseIdx = 0;
  var bestAtStart = 0;    /* best when this game began */
  var beatBest = false;   /* true once this game has passed the old best */

  /* ---------- storage ---------- */
  function loadBest() {
    try {
      var n = parseInt(localStorage.getItem(BEST_KEY), 10);
      return isFinite(n) && n > 0 ? n : 0;
    } catch (e) { return 0; }
  }
  function saveBest(n) {
    try { localStorage.setItem(BEST_KEY, String(n)); } catch (e) { /* ignore */ }
  }

  /* ---------- helpers ---------- */
  function poseById(id) {
    for (var i = 0; i < POSES.length; i++) if (POSES[i].id === id) return POSES[i];
    return POSES[0];
  }
  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }
  function reduced() { return fx && fx.reducedMotion ? fx.reducedMotion() : false; }
  function later(fn, ms, id) {
    var t = window.setTimeout(function () {
      if (id !== undefined && id !== runId) return;
      fn();
    }, ms);
    timers.push(t);
    return t;
  }
  function clearTimers() {
    timers.forEach(function (t) { window.clearTimeout(t); });
    timers = [];
  }
  function randomPose(prev) {
    /* never three of the same pose in a row, so every step can be seen */
    var pick;
    var guard = 0;
    do {
      pick = POSES[Math.floor(Math.random() * POSES.length)].id;
      guard++;
    } while (guard < 20 && prev.length >= 2 && prev[prev.length - 1] === pick && prev[prev.length - 2] === pick);
    return pick;
  }

  /* ---------- sound (honours the shared sound toggle) ---------- */
  function soundOn() { return fx && fx.isEnabled ? fx.isEnabled() : true; }
  function getAudio() {
    if (audio) return audio;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { audio = new AC(); } catch (e) { audio = null; }
    return audio;
  }
  function playNote(freq, dur) {
    if (!soundOn()) return;
    var ctx = getAudio();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume().catch(function () { /* ignore */ });
    var t0 = ctx.currentTime;
    [["sine", 1, 0.13], ["triangle", 2, 0.04]].forEach(function (p) {
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = p[0];
      o.frequency.setValueAtTime(freq * p[1], t0);
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(p[2], t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.03);
    });
  }

  /* ---------- UI ---------- */
  function setStatus(msg) { statusEl.textContent = msg; }
  function renderScores() {
    scoreNow.textContent = String(cleared);
    scoreBest.textContent = String(best);
  }
  function setStage(poseId, caption, mode) {
    var p = poseById(poseId);
    stageSrc.setAttribute("srcset", "poses/" + p.id + ".webp?v=3");
    stageImg.setAttribute("src", "poses/" + p.id + ".png?v=4");
    stageImg.setAttribute("alt", p.alt);
    stageName.textContent = caption === undefined ? p.name : caption;
    stage.setAttribute("data-pose", p.id);
    stage.setAttribute("data-mode", mode || "show");
    if (!reduced()) {
      stage.classList.remove("is-bounce");
      void stage.offsetWidth;
      stage.classList.add("is-bounce");
    }
  }
  function lightCard(poseId, on) {
    cards.forEach(function (c) {
      var hit = c.getAttribute("data-pose") === poseId;
      if (on) c.classList.toggle("is-lit", hit);
      else if (hit) c.classList.remove("is-lit");
    });
  }
  function clearMarks() {
    cards.forEach(function (c) { c.classList.remove("is-lit", "is-wrong", "is-right"); });
  }
  function lockCards(locked) {
    cards.forEach(function (c) { c.setAttribute("aria-disabled", locked ? "true" : "false"); });
    grid.classList.toggle("is-locked", locked);
  }
  function setState(s) {
    state = s;
    document.body.setAttribute("data-mem-state", s);
    stage.setAttribute("data-state", s);
    var canWatch = s === "input" && sequence.length === 2 && inputIdx === 0 && cleared === 0;
    watchBtn.hidden = !canWatch;
  }

  /* ---------- game flow ---------- */
  function newGame() {
    runId++;
    clearTimers();
    clearMarks();
    praiseEl.textContent = "";
    praiseEl.classList.remove("is-on");
    stage.classList.remove("is-best");
    cleared = 0;
    beatBest = false;
    bestAtStart = best;
    sequence = [];
    sequence.push(randomPose(sequence));
    sequence.push(randomPose(sequence));
    inputIdx = 0;
    renderScores();
    startBtn.hidden = true;
    var id = runId;
    setState("showing");
    lockCards(true);
    setStatus("Get ready! Level 1: watch Sophie’s routine of 2 poses.");
    setStage("attention", "Get ready…", "ready");
    later(function () { playSequence(id); }, 900, id);
  }

  function stepTiming() {
    /* a little quicker every level, but never too fast for little eyes */
    var level = cleared + 1;
    var factor = Math.max(0.55, 1 - (level - 1) * 0.04);
    return { on: Math.round(850 * factor), gap: Math.round(280 * Math.max(0.7, factor)) };
  }

  function playSequence(id) {
    if (id !== runId) return;
    setState("showing");
    lockCards(true);
    clearMarks();
    var level = cleared + 1;
    setStatus("Level " + level + ": watch Sophie’s routine of " + sequence.length + " poses.");
    var t = stepTiming();
    var at = 0;
    sequence.forEach(function (poseId, i) {
      later(function () {
        var p = poseById(poseId);
        lightCard(poseId, true);
        setStage(poseId, p.name, "show");
        srPose.textContent = "Pose " + (i + 1) + ": " + p.name;
        playNote(p.note, Math.min(0.6, t.on / 1000));
      }, at, id);
      later(function () { lightCard(poseId, false); }, at + t.on, id);
      at += t.on + t.gap;
    });
    later(function () { beginInput(id); }, at + 150, id);
  }

  function beginInput(id) {
    if (id !== runId) return;
    inputIdx = 0;
    lockCards(false);
    clearMarks();
    setState("input");
    setStage("attention", "Your turn!", "ready");
    setStatus("Your turn! Tap the " + sequence.length + " poses in the same order. 0 of " + sequence.length + " done.");
    srPose.textContent = "Your turn. Tap the " + sequence.length + " poses in order.";
  }

  function onPick(poseId) {
    if (state !== "input") return;
    if (fx && fx.unlock) fx.unlock();
    var p = poseById(poseId);
    var expected = sequence[inputIdx];
    var card = cards.filter(function (c) { return c.getAttribute("data-pose") === poseId; })[0];
    if (poseId !== expected) { return gameOver(poseId, card); }
    inputIdx++;
    watchBtn.hidden = true;
    playNote(p.note, 0.35);
    setStage(poseId, p.name, "pick");
    lightCard(poseId, true);
    var id = runId;
    later(function () { lightCard(poseId, false); }, 260, id);
    if (fx && fx.popEl && card) fx.popEl(card);
    if (inputIdx >= sequence.length) {
      roundComplete(id);
    } else {
      setStatus("Nice! " + inputIdx + " of " + sequence.length + " done. Keep going!");
    }
  }

  function roundComplete(id) {
    setState("cheering");
    lockCards(true);
    cleared++;
    var isNewBest = cleared > best;
    if (isNewBest) { best = cleared; saveBest(best); }
    var beating = bestAtStart > 0 && cleared > bestAtStart;   /* past the old best */
    var crossing = beating && cleared === bestAtStart + 1;    /* first time past it */
    renderScores();
    var line = PRAISE[praiseIdx++ % PRAISE.length];
    var msg = line + " You cleared level " + cleared + ".";
    if (beating) { msg += " That’s a new best!"; beatBest = true; }
    praiseEl.textContent = line;
    praiseEl.classList.add("is-on");
    stage.classList.toggle("is-best", beating);
    setStatus(msg);
    setStage("upward", "Level " + cleared + " cleared!", "cheer");
    if (fx) {
      if (crossing) { fx.celebrate && fx.celebrate(); }
      else {
        fx.onCorrectWord && fx.onCorrectWord();
        fx.confetti && fx.confetti(document.body);
      }
    }
    later(function () {
      praiseEl.classList.remove("is-on");
      stage.classList.remove("is-best");
      sequence.push(randomPose(sequence));
      inputIdx = 0;
      setStage("attention", "Get ready…", "ready");
      setStatus("Level " + (cleared + 1) + " is coming. Get ready!");
      later(function () { playSequence(id); }, 900, id);
    }, 1900, id);
  }

  function gameOver(wrongId, wrongCard) {
    runId++;           /* cancel any pending timers' work */
    clearTimers();
    var expected = poseById(sequence[inputIdx]);
    setState("over");
    lockCards(true);
    clearMarks();
    if (wrongCard) wrongCard.classList.add("is-wrong");
    cards.forEach(function (c) {
      if (c.getAttribute("data-pose") === expected.id) c.classList.add("is-right");
    });
    if (fx && fx.onMiss) fx.onMiss();
    setStage(expected.id, "Next was: " + expected.name, "over");
    var msg = "Oops, so close! The next pose was " + expected.name + ".";
    msg += cleared > 0 ? " You cleared " + plural(cleared, "level") + ". Great try!" : " Have another go!";
    if (beatBest) msg += " And that’s your new best!";
    setStatus(msg);
    srPose.textContent = "Game over. The next pose was " + expected.name + ".";
    startBtn.textContent = "Play again";
    startBtn.hidden = false;
    startBtn.focus({ preventScroll: true });
  }

  /* ---------- events ---------- */
  startBtn.addEventListener("click", function () {
    if (fx && fx.unlock) fx.unlock();
    newGame();
  });
  watchBtn.addEventListener("click", function () {
    if (!(state === "input" && inputIdx === 0 && cleared === 0)) return;
    runId++;
    clearTimers();
    var id = runId;
    watchBtn.hidden = true;
    later(function () { playSequence(id); }, 200, id);
  });
  cards.forEach(function (c) {
    c.addEventListener("click", function () {
      if (c.getAttribute("aria-disabled") === "true") return;
      onPick(c.getAttribute("data-pose"));
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= cards.length && state === "input") {
      e.preventDefault();
      onPick(cards[n - 1].getAttribute("data-pose"));
    }
  });

  /* ---------- init ---------- */
  renderScores();
  setState("idle");
  lockCards(true);
  setStage("attention", "Ready?", "ready");

  /* small read-only hook used by automated tests */
  window.PhysieMemory = {
    sequence: function () { return sequence.slice(); },
    state: function () { return state; },
    best: function () { return best; },
    cleared: function () { return cleared; }
  };
})();
