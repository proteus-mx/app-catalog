(function () {
  "use strict";

  var STORAGE = "sapphire-physie-spot";
  var STORAGE_LAST = "sapphire-physie-spot-last";

  var LEVELS = {
    easy: {
      pick: 8,
      total: 8,
      lede: "Sophie, Lucy and Laura are ready for their Physie class. The two pictures look the same — but eight things have changed. Can you find them all?",
      sources: {
        a: { webp: "scene-a.webp?v=2", jpg: "scene-a.jpg?v=2", alt: "Picture 1: Lucy, Sophie and Laura posing in a Physie studio." },
        all: { webp: "easy-all.webp?v=1", jpg: "easy-all.jpg?v=1" },
        bFallback: { webp: "scene-b.webp?v=2", jpg: "scene-b.jpg?v=2", alt: "Picture 2: the same studio scene with eight differences to find." }
      },
      pool: [
        { id: "sophie-bow", label: "Sophie’s hair bow changes from purple to teal.", index: 1, box: [522, 120, 623, 184], copy: [528, 126, 617, 178], cx: 0.497, cy: 0.1759, nx: 0.4531, ny: 0.1389, nw: 0.0877, nh: 0.0741 },
        { id: "ribbon", label: "The hanging ribbon on the left curtain changes from pink to teal.", index: 2, box: [110, 0, 213, 223], copy: [116, 0, 207, 217], cx: 0.1402, cy: 0.1291, nx: 0.0955, ny: 0.0, nw: 0.0894, nh: 0.2581 },
        { id: "bunting-yellow", label: "The yellow flag in the bunting changes to pink.", index: 3, box: [447, 39, 543, 103], copy: [453, 45, 537, 97], cx: 0.4297, cy: 0.0822, nx: 0.388, ny: 0.0451, nw: 0.0833, nh: 0.0741 },
        { id: "chair-pink", label: "The pink chair changes to yellow.", index: 4, box: [500, 391, 564, 556], copy: [506, 397, 558, 550], cx: 0.4618, cy: 0.548, nx: 0.434, ny: 0.4525, nw: 0.0556, nh: 0.191 },
        { id: "star-blue", label: "The star on the right wall changes from blue to yellow.", index: 5, box: [992, 250, 1068, 327], copy: [998, 256, 1062, 321], cx: 0.8941, cy: 0.3339, nx: 0.8611, ny: 0.2894, nw: 0.066, nh: 0.0891 },
        { id: "sticky-blue", label: "The blue sticky note on the notice board changes to yellow.", index: 6, box: [36, 249, 86, 302], copy: [42, 255, 80, 296], cx: 0.053, cy: 0.3189, nx: 0.0312, ny: 0.2882, nw: 0.0434, nh: 0.0613 },
        { id: "star-left", label: "The star on the left wall changes from yellow to pink.", index: 7, box: [2, 38, 95, 132], copy: [8, 44, 89, 126], cx: 0.0421, cy: 0.0984, nx: 0.0017, ny: 0.044, nw: 0.0807, nh: 0.1088 },
        { id: "balloon", label: "The balloon changes from teal to pink.", index: 8, box: [1038, 32, 1152, 199], copy: [1044, 38, 1152, 193], cx: 0.9505, cy: 0.1337, nx: 0.901, ny: 0.037, nw: 0.099, nh: 0.1933 },
        { id: "heart", label: "The heart on the water bottle changes from pink to teal.", index: 9, box: [10, 696, 54, 738], copy: [16, 702, 48, 732], cx: 0.0278, cy: 0.8299, nx: 0.0087, ny: 0.8056, nw: 0.0382, nh: 0.0486 },
        { id: "pompom", label: "The fluffy pom-pom on the floor changes from pink to yellow.", index: 10, box: [62, 732, 213, 846], copy: [68, 738, 207, 840], cx: 0.1194, cy: 0.9132, nx: 0.0538, ny: 0.8472, nw: 0.1311, nh: 0.1319 },
        { id: "flower", label: "The flower in the pot changes from pink to yellow.", index: 11, box: [2, 474, 77, 547], copy: [8, 480, 71, 541], cx: 0.0343, cy: 0.5909, nx: 0.0017, ny: 0.5486, nw: 0.0651, nh: 0.0845 },
        { id: "chair-purple", label: "The purple chair changes to teal.", index: 12, box: [392, 391, 504, 525], copy: [398, 397, 498, 519], cx: 0.3889, cy: 0.5301, nx: 0.3403, ny: 0.4525, nw: 0.0972, nh: 0.1551 },
        { id: "shelf-box", label: "The box on the shelf changes from teal to pink.", index: 13, box: [692, 429, 778, 495], copy: [698, 435, 772, 489], cx: 0.638, cy: 0.5347, nx: 0.6007, ny: 0.4965, nw: 0.0747, nh: 0.0764 },
        { id: "laura-scrunchie", label: "Laura’s hair scrunchie changes from pink to teal.", index: 14, box: [880, 140, 972, 199], copy: [886, 146, 966, 193], cx: 0.8038, cy: 0.1962, nx: 0.7639, ny: 0.162, nw: 0.0799, nh: 0.0683 },
        { id: "clock", label: "The clock changes from 3 o’clock to 6 o’clock.", index: 15, box: [770, 20, 900, 155], copy: [829, 42, 875, 114], cx: 0.7248, cy: 0.1013, nx: 0.6684, ny: 0.0231, nw: 0.1128, nh: 0.1562 },
        { id: "lucy-wink", label: "Lucy winks her eye.", index: 16, box: [249, 206, 307, 260], copy: [255, 212, 301, 254], cx: 0.2413, cy: 0.2697, nx: 0.2161, ny: 0.2384, nw: 0.0503, nh: 0.0625 }
      ]
    },
    hard: {
      pick: 10,
      total: 10,
      lede: "The dance studio is busy now! Sophie, Lucy and Laura are still here — but ten smaller details have changed. Look carefully.",
      sources: {
        a: { webp: "hard-a.webp?v=2", jpg: "hard-a.jpg?v=2", alt: "Picture 1: Sophie, Lucy and Laura in a busy Physie dance studio." },
        all: { webp: "hard-all.webp?v=1", jpg: "hard-all.jpg?v=1" },
        bFallback: { webp: "hard-b.webp?v=2", jpg: "hard-b.jpg?v=2", alt: "Picture 2: the same busy studio with ten differences to find." }
      },
      pool: [
        { id: "sophie-bow", label: "Sophie’s hair bow changes from purple to teal.", index: 1, box: [231, 169, 298, 208], copy: [237, 175, 292, 202], cx: 0.2296, cy: 0.2182, nx: 0.2005, ny: 0.1956, nw: 0.0582, nh: 0.0451 },
        { id: "flower-orange", label: "The orange flower in the vase changes to pink.", index: 2, box: [1070, 51, 1147, 151], copy: [1076, 57, 1141, 145], cx: 0.9622, cy: 0.1169, nx: 0.9288, ny: 0.059, nw: 0.0668, nh: 0.1157 },
        { id: "ribbon-pink", label: "The pink ribbon on the hook changes to yellow.", index: 3, box: [1080, 257, 1152, 504], copy: [1086, 263, 1152, 498], cx: 0.9688, cy: 0.4404, nx: 0.9375, ny: 0.2975, nw: 0.0625, nh: 0.2859 },
        { id: "medal-star", label: "The star on the medal changes from gold to pink.", index: 4, box: [220, 782, 280, 843], copy: [226, 788, 274, 837], cx: 0.217, cy: 0.9404, nx: 0.191, ny: 0.9051, nw: 0.0521, nh: 0.0706 },
        { id: "socks", label: "The heels and toes of the socks change from pink to teal.", index: 5, box: [792, 759, 913, 846], copy: [798, 765, 907, 840], cx: 0.74, cy: 0.9288, nx: 0.6875, ny: 0.8785, nw: 0.105, nh: 0.1007 },
        { id: "pen-pompom", label: "The pom-pom on the pen changes from pink to yellow.", index: 6, box: [706, 763, 783, 835], copy: [712, 769, 777, 829], cx: 0.6463, cy: 0.9248, nx: 0.6128, ny: 0.8831, nw: 0.0668, nh: 0.0833 },
        { id: "book-top", label: "The top book on the shelf changes from orange to teal.", index: 7, box: [1113, 158, 1152, 192], copy: [1119, 164, 1152, 186], cx: 0.9831, cy: 0.2025, nx: 0.9661, ny: 0.1829, nw: 0.0339, nh: 0.0394 },
        { id: "star-low", label: "The lower pink wall star changes to yellow.", index: 8, box: [714, 440, 773, 501], copy: [720, 446, 767, 495], cx: 0.6454, cy: 0.5446, nx: 0.6198, ny: 0.5093, nw: 0.0512, nh: 0.0706 },
        { id: "balloon-yellow", label: "The yellow balloon changes to teal.", index: 9, box: [149, 0, 281, 115], copy: [155, 0, 275, 109], cx: 0.1866, cy: 0.0666, nx: 0.1293, ny: 0.0, nw: 0.1146, nh: 0.1331 },
        { id: "star-clock", label: "The pink star near the clock changes to teal.", index: 10, box: [636, 42, 703, 112], copy: [642, 48, 697, 106], cx: 0.5812, cy: 0.0891, nx: 0.5521, ny: 0.0486, nw: 0.0582, nh: 0.081 },
        { id: "bottle-heart", label: "The heart on the water bottle changes from pink to teal.", index: 11, box: [118, 631, 159, 671], copy: [124, 637, 153, 665], cx: 0.1202, cy: 0.7535, nx: 0.1024, ny: 0.7303, nw: 0.0356, nh: 0.0463 },
        { id: "shoes", label: "The shoes change from pink to yellow.", index: 12, box: [22, 747, 178, 852], copy: [28, 753, 172, 846], cx: 0.0868, cy: 0.9253, nx: 0.0191, ny: 0.8646, nw: 0.1354, nh: 0.1215 },
        { id: "laura-scrunchie", label: "Laura’s hair scrunchie changes from pink to teal.", index: 13, box: [847, 169, 936, 216], copy: [853, 175, 930, 210], cx: 0.7739, cy: 0.2228, nx: 0.7352, ny: 0.1956, nw: 0.0773, nh: 0.0544 },
        { id: "bag-stripe", label: "The stripe on the bag changes from pink to yellow.", index: 14, box: [966, 577, 1084, 633], copy: [972, 583, 1078, 627], cx: 0.8898, cy: 0.7002, nx: 0.8385, ny: 0.6678, nw: 0.1024, nh: 0.0648 },
        { id: "clock", label: "The clock changes from 3 o’clock to 6 o’clock.", index: 15, box: [770, 8, 895, 155], copy: [789, 44, 863, 122], cx: 0.7227, cy: 0.0943, nx: 0.6684, ny: 0.0093, nw: 0.1085, nh: 0.1701 },
        { id: "lucy-wink", label: "Lucy winks her eye.", index: 16, box: [515, 210, 564, 255], copy: [521, 216, 558, 249], cx: 0.4683, cy: 0.2691, nx: 0.447, ny: 0.2431, nw: 0.0425, nh: 0.0521 }
      ]
    }
  };

  var difficulty = "easy";
  var DIFFS = [];
  var TOTAL = 8;
  var found = Object.create(null);
  var foundCount = 0;
  var hintTimer = 0;
  var blobUrls = [];
  var imgCache = {};
  var composeGen = 0;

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

  function loadLast(mode) {
    try {
      var raw = localStorage.getItem(STORAGE_LAST);
      if (!raw) return null;
      var data = JSON.parse(raw);
      return data && data[mode] ? data[mode] : null;
    } catch (err) { return null; }
  }

  function saveLast(mode, ids) {
    try {
      var data = {};
      try { data = JSON.parse(localStorage.getItem(STORAGE_LAST) || "{}") || {}; } catch (err2) { data = {}; }
      data[mode] = ids.slice();
      localStorage.setItem(STORAGE_LAST, JSON.stringify(data));
    } catch (err) { /* ignore */ }
  }

  function shuffle(arr) {
    var a = arr.slice();
    var i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function sameSet(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    return a.slice().sort().join("\t") === b.slice().sort().join("\t");
  }

  function pickIds(pool, n, last) {
    var ids = [];
    var i;
    for (i = 0; i < pool.length; i++) ids.push(pool[i].id);
    var pick, tries = 0;
    do {
      pick = shuffle(ids).slice(0, n);
      tries += 1;
    } while (sameSet(pick, last) && tries < 50);
    return pick;
  }

  function diffsForIds(pool, ids) {
    var map = {};
    var i, out = [];
    for (i = 0; i < pool.length; i++) map[pool[i].id] = pool[i];
    for (i = 0; i < ids.length; i++) {
      if (map[ids[i]]) out.push(map[ids[i]]);
    }
    return out;
  }

  function syncToggle() {
    if (easyBtn) easyBtn.setAttribute("aria-pressed", difficulty === "easy" ? "true" : "false");
    if (hardBtn) hardBtn.setAttribute("aria-pressed", difficulty === "hard" ? "true" : "false");
  }

  function setPicture(frame, src) {
    var img = frame.querySelector("img");
    var source = frame.querySelector("source");
    if (source) source.setAttribute("srcset", src.webp);
    if (img) {
      img.setAttribute("src", src.jpg);
      if (src.alt) img.setAttribute("alt", src.alt);
      img.src = src.jpg;
    }
  }

  function loadImage(url, done) {
    if (imgCache[url] && imgCache[url].complete && imgCache[url].naturalWidth) {
      done(imgCache[url]);
      return;
    }
    var img = imgCache[url] || new Image();
    imgCache[url] = img;
    img.onload = function () { done(img); };
    img.onerror = function () { done(null); };
    if (!img.getAttribute("src")) img.src = url;
    else if (img.complete && img.naturalWidth) done(img);
  }

  function revokeBlobs() {
    var i;
    for (i = 0; i < blobUrls.length; i++) {
      try { URL.revokeObjectURL(blobUrls[i]); } catch (err) { /* ignore */ }
    }
    blobUrls = [];
  }

  function composePictureB(level, diffs, destFrame, done) {
    var destImg = destFrame.querySelector("img");
    var source = destFrame.querySelector("source");
    loadImage(level.sources.a.jpg, function (baseImg) {
      loadImage(level.sources.all.jpg, function (allImg) {
        if (!baseImg || !allImg || !destImg) {
          setPicture(destFrame, { webp: level.sources.bFallback.webp, jpg: level.sources.bFallback.jpg, alt: level.sources.bFallback.alt });
          if (done) done();
          return;
        }
        var w = 1152, h = 864;
        var canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(baseImg, 0, 0, w, h);
        var i, b, bw, bh;
        for (i = 0; i < diffs.length; i++) {
          b = diffs[i].copy;
          bw = b[2] - b[0];
          bh = b[3] - b[1];
          if (bw > 0 && bh > 0) ctx.drawImage(allImg, b[0], b[1], bw, bh, b[0], b[1], bw, bh);
        }
        function apply(url) {
          blobUrls.push(url);
          if (source) source.removeAttribute("srcset");
          destImg.setAttribute("alt", level.sources.bFallback.alt);
          destImg.onload = function () {
            destImg.onload = null;
            if (done) done();
          };
          destImg.src = url;
        }
        if (canvas.toBlob) {
          canvas.toBlob(function (blob) {
            if (!blob) { apply(canvas.toDataURL("image/jpeg", 0.92)); return; }
            apply(URL.createObjectURL(blob));
          }, "image/jpeg", 0.92);
        } else {
          apply(canvas.toDataURL("image/jpeg", 0.92));
        }
      });
    });
  }

  function hitTest(pt) {
    var best = null;
    var bestD = Infinity;
    var i, d, minNx, minNy, rx, ry, dx, dy, dist;
    for (i = 0; i < DIFFS.length; i++) {
      d = DIFFS[i];
      if (found[d.id]) continue;
      minNx = 44 / pt.dispW;
      minNy = 44 / pt.dispH;
      rx = Math.max(d.nw / 2 + 0.01, minNx / 2);
      ry = Math.max(d.nh / 2 + 0.01, minNy / 2);
      dx = (pt.x - d.cx) / rx;
      dy = (pt.y - d.cy) / ry;
      dist = dx * dx + dy * dy;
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
      var i;
      for (i = 0; i < DIFFS.length; i++) {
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

  function publishRound(ids) {
    var token = ids.slice().sort().join(",");
    document.body.setAttribute("data-spot-ids", token);
    document.body.setAttribute("data-spot-mode", difficulty);
    window.__spotRound = { mode: difficulty, ids: ids.slice(), diffs: DIFFS };
  }

  function startRound(fromUser) {
    var level = LEVELS[difficulty];
    var last = loadLast(difficulty);
    var ids = pickIds(level.pool, level.pick, last);
    saveLast(difficulty, ids);
    DIFFS = diffsForIds(level.pool, ids);
    TOTAL = level.pick;
    if (ledeEl) ledeEl.textContent = level.lede;
    setPicture(frames[0], level.sources.a);
    frames[0].setAttribute("aria-label", "Picture 1. " + level.sources.a.alt + " Tap a difference when you see it.");
    frames[1].setAttribute("aria-label", "Picture 2. " + level.sources.bFallback.alt);
    syncToggle();
    saveDifficulty();
    composeGen += 1;
    var gen = composeGen;
    revokeBlobs();
    resetMarks();
    publishRound(ids);
    composePictureB(level, DIFFS, frames[1], function () {
      if (gen !== composeGen) return;
    });
    if (fromUser && window.PhysieFX) PhysieFX.unlock();
  }

  function startLevel(diff, fromUser) {
    if (diff !== "easy" && diff !== "hard") return;
    difficulty = diff;
    startRound(fromUser);
  }

  if (againBtn) againBtn.addEventListener("click", function () { startRound(true); });
  if (easyBtn) easyBtn.addEventListener("click", function () { startLevel("easy", true); });
  if (hardBtn) hardBtn.addEventListener("click", function () { startLevel("hard", true); });

  startLevel(loadDifficulty(), false);
})();
