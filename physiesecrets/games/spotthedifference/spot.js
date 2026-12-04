(function () {
  "use strict";

  var STORAGE = "sapphire-physie-spot";

  var LEVELS = {
    easy: {
      total: 8,
      lede: "Sophie, Lucy and Laura are ready for their Physie class. The two pictures look the same — but eight things have changed. Can you find them all?",
      sources: {
        a: { webp: "scene-a.webp?v=2", jpg: "scene-a.jpg?v=2", alt: "Picture 1: Lucy, Sophie and Laura posing in a Physie studio." },
        b: { webp: "scene-b.webp?v=2", jpg: "scene-b.jpg?v=2", alt: "Picture 2: the same studio scene with eight differences to find." }
      },
      diffs: [
        { id: "sophie-bow", label: "Sophie’s hair bow changes from purple to teal.", cx: 0.497, cy: 0.1759, nx: 0.4514, ny: 0.1366, nw: 0.0911, nh: 0.0787 },
        { id: "lucy-wink", label: "Lucy winks her eye.", cx: 0.2413, cy: 0.2697, nx: 0.2144, ny: 0.2361, nw: 0.0538, nh: 0.0671 },
        { id: "clock", label: "The clock changes from 3 o’clock to 6 o’clock.", cx: 0.7248, cy: 0.1013, nx: 0.6684, ny: 0.0231, nw: 0.1128, nh: 0.1562 },
        { id: "ribbon", label: "The hanging ribbon on the left curtain changes from pink to teal.", cx: 0.1402, cy: 0.1244, nx: 0.1024, ny: 0.0, nw: 0.0755, nh: 0.2488 },
        { id: "bunting-yellow", label: "The yellow flag in the bunting changes to pink.", cx: 0.4297, cy: 0.0822, nx: 0.3863, ny: 0.0428, nw: 0.0868, nh: 0.0787 },
        { id: "chair-pink", label: "The pink chair changes to yellow.", cx: 0.4618, cy: 0.548, nx: 0.441, ny: 0.4618, nw: 0.0417, nh: 0.1725 },
        { id: "star-blue", label: "The star on the right wall changes from blue to yellow.", cx: 0.8941, cy: 0.3339, nx: 0.8594, ny: 0.287, nw: 0.0694, nh: 0.0938 },
        { id: "sticky-blue", label: "The blue sticky note on the notice board changes to yellow.", cx: 0.053, cy: 0.3189, nx: 0.0295, ny: 0.2859, nw: 0.0469, nh: 0.066 }
      ]
    },
    hard: {
      total: 10,
      lede: "The dance studio is busy now! Sophie, Lucy and Laura are still here — but ten smaller details have changed. Look carefully.",
      sources: {
        a: { webp: "hard-a.webp?v=2", jpg: "hard-a.jpg?v=2", alt: "Picture 1: Sophie, Lucy and Laura in a busy Physie dance studio." },
        b: { webp: "hard-b.webp?v=2", jpg: "hard-b.jpg?v=2", alt: "Picture 2: the same busy studio with ten differences to find." }
      },
      diffs: [
        { id: "sophie-bow", label: "Sophie’s hair bow changes from purple to teal.", cx: 0.2296, cy: 0.2182, nx: 0.1988, ny: 0.1933, nw: 0.0616, nh: 0.0498 },
        { id: "lucy-wink", label: "Lucy winks her eye.", cx: 0.4683, cy: 0.2691, nx: 0.4453, ny: 0.2407, nw: 0.046, nh: 0.0567 },
        { id: "clock", label: "The clock changes from 3 o’clock to 6 o’clock.", cx: 0.7227, cy: 0.0943, nx: 0.6684, ny: 0.0093, nw: 0.1085, nh: 0.1701 },
        { id: "flower-orange", label: "The orange flower in the vase changes to pink.", cx: 0.9622, cy: 0.1169, nx: 0.9271, ny: 0.0567, nw: 0.0703, nh: 0.1204 },
        { id: "ribbon-pink", label: "The pink ribbon on the hook changes to yellow.", cx: 0.9722, cy: 0.4404, nx: 0.9444, ny: 0.3067, nw: 0.0556, nh: 0.2674 },
        { id: "medal-star", label: "The star on the medal changes from gold to pink.", cx: 0.217, cy: 0.9404, nx: 0.1892, ny: 0.9028, nw: 0.0556, nh: 0.0752 },
        { id: "socks", label: "The heels and toes of the socks change from pink to teal.", cx: 0.74, cy: 0.9288, nx: 0.6944, ny: 0.8877, nw: 0.0911, nh: 0.0822 },
        { id: "pen-pompom", label: "The pom-pom on the pen changes from pink to yellow.", cx: 0.6463, cy: 0.9248, nx: 0.6111, ny: 0.8808, nw: 0.0703, nh: 0.088 },
        { id: "book-top", label: "The top book on the shelf changes from orange to teal.", cx: 0.9822, cy: 0.2025, nx: 0.9644, ny: 0.1806, nw: 0.0356, nh: 0.044 },
        { id: "star-low", label: "The lower pink wall star changes to yellow.", cx: 0.6454, cy: 0.5446, nx: 0.6181, ny: 0.5069, nw: 0.0547, nh: 0.0752 }
      ]
    }
  };

  var difficulty = "easy";
  var DIFFS = LEVELS.easy.diffs;
  var TOTAL = LEVELS.easy.total;
  var found = Object.create(null);
  var foundCount = 0;
  var hintTimer = 0;

  var scoreEl = document.getElementById("spot-score");
  var statusEl = document.getElementById("spot-status");
  var ledeEl = document.getElementById("spot-lede");
  var completeEl = document.getElementById("spot-complete");
  var hintBtn = document.getElementById("hint-btn");
  var againBtn = document.getElementById("again-btn");
  var easyBtn = document.getElementById("diff-easy");
  var hardBtn = document.getElementById("diff-hard");
  var frames = Array.prototype.slice.call(document.querySelectorAll(".spot-frame"));

  function reducedMotion() {
    return window.PhysieFX ? PhysieFX.reducedMotion() : !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function setStatus(text, cls) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.className = "spot-status" + (cls ? " " + cls : "");
  }

  function updateScore() {
    if (scoreEl) scoreEl.textContent = foundCount + "/" + TOTAL;
  }

  function saveDifficulty() {
    try { localStorage.setItem(STORAGE, difficulty); } catch (err) { /* ignore */ }
  }

  function loadDifficulty() {
    try {
      var raw = localStorage.getItem(STORAGE);
      if (raw === "hard" || raw === "easy") return raw;
    } catch (err) { /* ignore */ }
    return "easy";
  }

  function syncToggle() {
    if (easyBtn) easyBtn.setAttribute("aria-pressed", difficulty === "easy" ? "true" : "false");
    if (hardBtn) hardBtn.setAttribute("aria-pressed", difficulty === "hard" ? "true" : "false");
  }

  function setPicture(frame, src) {
    var picture = frame.querySelector("picture");
    var img = frame.querySelector("img");
    var source = frame.querySelector("source");
    if (source) source.setAttribute("srcset", src.webp);
    if (img) {
      img.setAttribute("src", src.jpg);
      img.setAttribute("alt", src.alt);
    }
    if (picture && source && img) {
      /* force Safari to pick up the new source */
      img.src = src.jpg;
    }
  }

  function hitTest(pt) {
    var best = null;
    var bestD = Infinity;
    for (var i = 0; i < DIFFS.length; i++) {
      var d = DIFFS[i];
      if (found[d.id]) continue;
      var minNx = 44 / pt.dispW;
      var minNy = 44 / pt.dispH;
      var rx = Math.max(d.nw / 2 + 0.01, minNx / 2);
      var ry = Math.max(d.nh / 2 + 0.01, minNy / 2);
      var dx = (pt.x - d.cx) / rx;
      var dy = (pt.y - d.cy) / ry;
      var dist = dx * dx + dy * dy;
      if (dist <= 1 && dist < bestD) {
        best = d;
        bestD = dist;
      }
    }
    return best;
  }

  function pointFromEvent(frame, ev) {
    var img = frame.querySelector("img");
    if (!img) return null;
    var r = img.getBoundingClientRect();
    var x = ev.clientX;
    var y = ev.clientY;
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) return null;
    return {
      x: (x - r.left) / r.width,
      y: (y - r.top) / r.height,
      dispW: r.width,
      dispH: r.height
    };
  }

  function addMark(d, kind) {
    frames.forEach(function (frame) {
      var overlay = frame.querySelector(".spot-overlay");
      if (!overlay) return;
      var existing = overlay.querySelector('[data-diff="' + d.id + '"]');
      if (existing) existing.remove();
      var el = document.createElement("span");
      el.className = "spot-mark" + (kind === "hint" ? " is-hint" : "");
      el.setAttribute("data-diff", d.id);
      el.setAttribute("aria-hidden", "true");
      var pad = 0.012;
      el.style.left = ((d.nx - pad) * 100) + "%";
      el.style.top = ((d.ny - pad) * 100) + "%";
      el.style.width = ((d.nw + pad * 2) * 100) + "%";
      el.style.height = ((d.nh + pad * 2) * 100) + "%";
      overlay.appendChild(el);
    });
  }

  function clearHints() {
    if (hintTimer) {
      window.clearTimeout(hintTimer);
      hintTimer = 0;
    }
    frames.forEach(function (frame) {
      var marks = frame.querySelectorAll(".spot-mark.is-hint");
      Array.prototype.forEach.call(marks, function (m) {
        if (!found[m.getAttribute("data-diff")]) m.remove();
        else m.classList.remove("is-hint");
      });
    });
  }

  function onFound(d) {
    found[d.id] = true;
    foundCount += 1;
    clearHints();
    addMark(d, "found");
    updateScore();
    setStatus("You found one! " + d.label, "is-found");
    if (window.PhysieFX) {
      PhysieFX.onCorrectWord();
      frames.forEach(function (frame) {
        var mark = frame.querySelector('.spot-mark[data-diff="' + d.id + '"]');
        PhysieFX.popEl(mark);
        PhysieFX.sparkle(mark);
      });
    }
    if (foundCount >= TOTAL) onComplete();
  }

  function onComplete() {
    setStatus("You found them all!", "is-done");
    if (completeEl) completeEl.hidden = false;
    if (hintBtn) hintBtn.disabled = true;
    if (window.PhysieFX) PhysieFX.celebrate();
  }

  function onMiss(frame) {
    setStatus("Try again!", "is-miss");
    if (window.PhysieFX) PhysieFX.onMiss();
    if (reducedMotion()) return;
    frame.classList.remove("is-miss");
    void frame.offsetWidth;
    frame.classList.add("is-miss");
    window.setTimeout(function () { frame.classList.remove("is-miss"); }, 400);
  }

  function onTap(frame, ev) {
    if (foundCount >= TOTAL) return;
    ev.preventDefault();
    var pt = pointFromEvent(frame, ev);
    if (!pt) return;
    var d = hitTest(pt);
    if (d) onFound(d);
    else onMiss(frame);
  }

  frames.forEach(function (frame) {
    frame.addEventListener("click", function (ev) { onTap(frame, ev); });
  });

  if (hintBtn) {
    hintBtn.addEventListener("click", function () {
      if (foundCount >= TOTAL) return;
      clearHints();
      var next = null;
      for (var i = 0; i < DIFFS.length; i++) {
        if (!found[DIFFS[i].id]) { next = DIFFS[i]; break; }
      }
      if (!next) return;
      addMark(next, "hint");
      setStatus("Here’s a hint… look for this one!", "is-found");
      hintTimer = window.setTimeout(function () {
        clearHints();
      }, reducedMotion() ? 2000 : 2800);
    });
  }

  function resetMarks() {
    found = Object.create(null);
    foundCount = 0;
    clearHints();
    frames.forEach(function (frame) {
      var overlay = frame.querySelector(".spot-overlay");
      if (overlay) overlay.textContent = "";
      frame.classList.remove("is-miss");
    });
    if (completeEl) completeEl.hidden = true;
    if (hintBtn) hintBtn.disabled = false;
    updateScore();
    setStatus("Tap a difference when you see it.", "");
  }

  function startLevel(diff, fromUser) {
    if (diff !== "easy" && diff !== "hard") return;
    var level = LEVELS[diff];
    difficulty = diff;
    DIFFS = level.diffs;
    TOTAL = level.total;
    if (ledeEl) ledeEl.textContent = level.lede;
    setPicture(frames[0], level.sources.a);
    setPicture(frames[1], level.sources.b);
    frames[0].setAttribute("aria-label", "Picture 1. " + level.sources.a.alt + " Tap a difference when you see it.");
    frames[1].setAttribute("aria-label", "Picture 2. " + level.sources.b.alt);
    syncToggle();
    saveDifficulty();
    resetMarks();
    if (fromUser && window.PhysieFX) PhysieFX.unlock();
  }

  if (againBtn) againBtn.addEventListener("click", function () { resetMarks(); });
  if (easyBtn) easyBtn.addEventListener("click", function () { startLevel("easy", true); });
  if (hardBtn) hardBtn.addEventListener("click", function () { startLevel("hard", true); });

  startLevel(loadDifficulty(), false);
})();
