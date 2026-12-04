(function () {
  "use strict";

  var STORAGE = "sapphire-physie-spot";

  var LEVELS = {
    easy: {
      total: 7,
      lede: "Sophie, Lucy and Laura are ready for their Physie dance. The two pictures look the same — but seven things have changed. Can you find them all?",
      sources: {
        a: { webp: "scene-a.webp?v=1", jpg: "scene-a.jpg?v=1", alt: "Picture 1: Lucy, Sophie and Laura posing in a Physie dance hall." },
        b: { webp: "scene-b.webp?v=1", jpg: "scene-b.jpg?v=1", alt: "Picture 2: the same dance hall scene with seven differences to find." }
      },
      diffs: [
        { id: "star-left", label: "The star on the left wall changes from yellow to pink.", cx: 0.0412, cy: 0.1128, nx: 0.0061, ny: 0.0648, nw: 0.0703, nh: 0.0961 },
        { id: "ribbon", label: "The hanging ribbon on the left curtain changes from pink to teal.", cx: 0.1263, cy: 0.1256, nx: 0.0903, ny: 0.0, nw: 0.072, nh: 0.2512 },
        { id: "heart", label: "The heart on the water bottle changes from pink to teal.", cx: 0.0208, cy: 0.8524, nx: 0.0043, ny: 0.8079, nw: 0.033, nh: 0.088 },
        { id: "pompom", label: "The fluffy pom-pom on the floor changes from pink to yellow.", cx: 0.1168, cy: 0.8854, nx: 0.046, ny: 0.8079, nw: 0.1415, nh: 0.1551 },
        { id: "clock", label: "The clock changes from 3 o’clock to 6 o’clock.", cx: 0.684, cy: 0.11, nx: 0.6267, ny: 0.0336, nw: 0.1146, nh: 0.1528 },
        { id: "star-right", label: "The star on the right wall changes from blue to yellow.", cx: 0.8845, cy: 0.331, nx: 0.8542, ny: 0.2917, nw: 0.059, nh: 0.0787 },
        { id: "balloon", label: "The balloon changes from teal to pink.", cx: 0.9475, cy: 0.1354, nx: 0.8984, ny: 0.0451, nw: 0.0998, nh: 0.1806 }
      ]
    },
    hard: {
      total: 10,
      lede: "The dance studio is busy now! Sophie, Lucy and Laura are still here — but ten smaller details have changed. Look carefully.",
      sources: {
        a: { webp: "hard-a.webp?v=1", jpg: "hard-a.jpg?v=1", alt: "Picture 1: Sophie, Lucy and Laura in a busy Physie dance studio." },
        b: { webp: "hard-b.webp?v=1", jpg: "hard-b.jpg?v=1", alt: "Picture 2: the same busy studio with ten differences to find." }
      },
      diffs: [
        { id: "balloon-yellow", label: "The yellow balloon changes to teal.", cx: 0.1862, cy: 0.0619, nx: 0.1363, ny: 0.0, nw: 0.0998, nh: 0.1238 },
        { id: "star-clock", label: "The pink star near the clock changes to teal.", cx: 0.5812, cy: 0.0891, nx: 0.559, ny: 0.0579, nw: 0.0443, nh: 0.0625 },
        { id: "clock", label: "The clock changes from 3 o’clock to 6 o’clock.", cx: 0.7227, cy: 0.0943, nx: 0.6684, ny: 0.0093, nw: 0.1085, nh: 0.1701 },
        { id: "flower-orange", label: "The orange flower in the vase changes to pink.", cx: 0.9622, cy: 0.1169, nx: 0.9358, ny: 0.0683, nw: 0.053, nh: 0.0972 },
        { id: "ribbon-pink", label: "The pink ribbon on the hook changes to yellow.", cx: 0.9722, cy: 0.4404, nx: 0.9444, ny: 0.3067, nw: 0.0556, nh: 0.2674 },
        { id: "medal-star", label: "The star on the medal changes from gold to pink.", cx: 0.217, cy: 0.9404, nx: 0.1979, ny: 0.9144, nw: 0.0382, nh: 0.0521 },
        { id: "socks", label: "The heels and toes of the socks change from pink to teal.", cx: 0.74, cy: 0.9288, nx: 0.6944, ny: 0.8877, nw: 0.0911, nh: 0.0822 },
        { id: "pen-pompom", label: "The pom-pom on the pen changes from pink to yellow.", cx: 0.6463, cy: 0.9248, nx: 0.6198, ny: 0.8924, nw: 0.053, nh: 0.0648 },
        { id: "book-top", label: "The top book on the shelf changes from orange to teal.", cx: 0.9865, cy: 0.2025, nx: 0.9731, ny: 0.1921, nw: 0.0269, nh: 0.0208 },
        { id: "star-low", label: "The lower pink wall star changes to yellow.", cx: 0.6454, cy: 0.5446, nx: 0.6267, ny: 0.5185, nw: 0.0373, nh: 0.0521 }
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
