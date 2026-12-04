(function () {
  "use strict";

  var DIFFS = [
    { id: "star-left", label: "The star on the left wall changes from yellow to pink.", cx: 0.0412, cy: 0.1128, nx: 0.0061, ny: 0.0648, nw: 0.0703, nh: 0.0961 },
    { id: "ribbon", label: "The hanging ribbon on the left curtain changes from pink to teal.", cx: 0.1263, cy: 0.1256, nx: 0.0903, ny: 0.0, nw: 0.072, nh: 0.2512 },
    { id: "heart", label: "The heart on the water bottle changes from pink to teal.", cx: 0.0208, cy: 0.8524, nx: 0.0043, ny: 0.8079, nw: 0.033, nh: 0.088 },
    { id: "pompom", label: "The fluffy pom-pom on the floor changes from pink to yellow.", cx: 0.1168, cy: 0.8854, nx: 0.046, ny: 0.8079, nw: 0.1415, nh: 0.1551 },
    { id: "clock", label: "The clock changes from 3 o’clock to 6 o’clock.", cx: 0.684, cy: 0.11, nx: 0.6267, ny: 0.0336, nw: 0.1146, nh: 0.1528 },
    { id: "star-right", label: "The star on the right wall changes from blue to yellow.", cx: 0.8845, cy: 0.331, nx: 0.8542, ny: 0.2917, nw: 0.059, nh: 0.0787 },
    { id: "balloon", label: "The balloon changes from teal to pink.", cx: 0.9475, cy: 0.1354, nx: 0.8984, ny: 0.0451, nw: 0.0998, nh: 0.1806 }
  ];
  var TOTAL = DIFFS.length;

  var found = Object.create(null);
  var foundCount = 0;
  var hintTimer = 0;

  var scoreEl = document.getElementById("spot-score");
  var statusEl = document.getElementById("spot-status");
  var completeEl = document.getElementById("spot-complete");
  var hintBtn = document.getElementById("hint-btn");
  var againBtn = document.getElementById("again-btn");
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

  function reset() {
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

  if (againBtn) againBtn.addEventListener("click", reset);

  updateScore();
})();
