(function () {
  "use strict";

  var PASTELS = [
    "#ffb3c8", "#ffe27a", "#9ee6d8", "#c9b4ff",
    "#ffc59a", "#9fd4ff", "#c8f09a", "#ffb4e4",
    "#f5c6a0", "#b8e0ff", "#e6b0ff", "#b8f0c8",
    "#ffd6a5", "#a0e7e5", "#ffc2d1", "#d4f0a8",
    "#c5c0ff", "#fde68a", "#89d4c4", "#f9a8d4",
    "#bfdbfe", "#fde2a0"
  ];
  var DIRS = [
    [0, 1], [0, -1], [1, 0], [-1, 0],
    [1, 1], [1, -1], [-1, 1], [-1, -1]
  ];
  var LEVEL_KEY = "sapphire-physie-find-a-word-level";

  var PUZZLES = {
    large: {
      id: "large",
      label: "Large 13×13",
      size: 13,
      storageKey: "sapphire-physie-find-a-word-v1",
      lede: "Find the 22 hidden Physie words. Look across, backwards, up, down and diagonally.",
      celebrate: "You found all 22 words!",
      grid: [
        "EBSJPNWEYWPCO",
        "TACPLARIGPOER",
        "ECNALABUONXTQ",
        "SODYIIJSTNIOP",
        "IMJHRDTEACHER",
        "OPHCDUMSNUZET",
        "PECTRPAIDDLNP",
        "TTAEOHRCUAPIQ",
        "SEWROYCRXNUTE",
        "JNATLSHETCMUA",
        "TRLSFIDXBEROH",
        "YSNFVELEOTARD",
        "VCURLSRQWZWMQ"
      ],
      words: [
        "BALANCE", "BOW", "COMPETE", "CONTEMPORARY", "CURLS", "DANCE",
        "EXERCISES", "FLOORDRILL", "LEOTARD", "MARCH", "PHYSIE", "POINT",
        "POISE", "POSTURE", "RELAXED", "ROUTINE", "SPLITS", "STRETCH",
        "TEACHER", "TEAM", "TURN", "WARMUP"
      ]
    },
    medium: {
      id: "medium",
      label: "Medium 10×10",
      size: 10,
      storageKey: "sapphire-physie-find-a-word-medium-v1",
      lede: "Find the 12 hidden Physie words. Look across, backwards, up, down and diagonally.",
      celebrate: "You found all 12 words!",
      grid: [
        "SPLITSFHGL",
        "PELERNCXLE",
        "EGXBOTIIPN",
        "CIIEETRORI",
        "NYSRRDAEPT",
        "AETYRCHRAU",
        "LSIOHCIODO",
        "AOOMAPXSPR",
        "BLHEDANCER",
        "FDTWARMUPS"
      ],
      words: [
        "BALANCE", "DANCE", "EXERCISES", "FLOORDRILL", "LEOTARD", "PHYSIE",
        "POINT", "ROUTINE", "SPLITS", "STRETCH", "TEACHER", "WARMUP"
      ]
    },
    small: {
      id: "small",
      label: "Small 7×7",
      size: 7,
      storageKey: "sapphire-physie-find-a-word-small-v1",
      lede: "Find the 6 hidden Physie words. Look across, backwards, up, down and diagonally.",
      celebrate: "You found all 6 words!",
      grid: [
        "FZGMDUR",
        "MBHAAEK",
        "AGMENIP",
        "RBWTCSO",
        "CCROEYI",
        "HDOVBHN",
        "IYOOAPT"
      ],
      words: ["BOW", "DANCE", "MARCH", "PHYSIE", "POINT", "TEAM"]
    }
  };

  var gridEl = document.getElementById("grid");
  var listEl = document.getElementById("word-list");
  var scoreEl = document.getElementById("score");
  var resetEl = document.getElementById("reset");
  var celebrateEl = document.getElementById("celebrate");
  var celebrateMsg = document.getElementById("celebrate-msg");
  var ledeEl = document.getElementById("lede");

  var puzzle = PUZZLES.large;
  var size = 13;
  var words = [];
  var wordColor = {};
  var cells = [];
  var found = new Set();
  var foundPaths = {};
  var alreadyCelebrated = false;

  var cursor = { r: 0, c: 0 };
  var selecting = false;
  var dragged = false;
  var pendingTap = null;
  var startCell = null;
  var currentPath = [];
  var activePointer = null;
  var startPoint = null;

  function letterAt(r, c) {
    return puzzle.grid[r][c];
  }

  function cellId(r, c) {
    return "cell-" + r + "-" + c;
  }

  function fx() {
    return window.PhysieFX || null;
  }

  function snapPath(sr, sc, er, ec) {
    var path = [[sr, sc]];
    var dr = er - sr;
    var dc = ec - sc;
    if (dr === 0 && dc === 0) return path;
    var len = Math.hypot(dr, dc) || 1;
    var ux = dc / len;
    var uy = dr / len;
    var best = DIRS[0];
    var bestDot = -Infinity;
    for (var i = 0; i < DIRS.length; i++) {
      var r = DIRS[i][0], c = DIRS[i][1];
      var dlen = Math.hypot(r, c);
      var dot = ux * (c / dlen) + uy * (r / dlen);
      if (dot > bestDot) {
        bestDot = dot;
        best = DIRS[i];
      }
    }
    var stepR = best[0], stepC = best[1];
    var n;
    if (stepR !== 0 && stepC !== 0) n = Math.round(((dr / stepR) + (dc / stepC)) / 2);
    else if (stepR !== 0) n = Math.round(dr / stepR);
    else n = Math.round(dc / stepC);
    n = Math.max(0, n);
    for (var j = 1; j <= n; j++) {
      var rr = sr + stepR * j;
      var cc = sc + stepC * j;
      if (rr < 0 || rr >= size || cc < 0 || cc >= size) break;
      path.push([rr, cc]);
    }
    return path;
  }

  function pathWord(path) {
    return path.map(function (p) { return letterAt(p[0], p[1]); }).join("");
  }

  function matchWord(path) {
    if (path.length < 2) return null;
    var forward = pathWord(path);
    var backward = forward.split("").reverse().join("");
    if (words.indexOf(forward) !== -1 && !found.has(forward)) return forward;
    if (words.indexOf(backward) !== -1 && !found.has(backward)) return backward;
    return null;
  }

  function cellFromPoint(x, y) {
    var rect = gridEl.getBoundingClientRect();
    var pad = 6;
    var innerW = rect.width - pad * 2;
    var innerH = rect.height - pad * 2;
    var c = Math.floor(((x - rect.left - pad) / innerW) * size);
    var r = Math.floor(((y - rect.top - pad) / innerH) * size);
    if (r < 0 || r >= size || c < 0 || c >= size) return null;
    return { r: r, c: c };
  }

  function clearSelecting() {
    for (var i = 0; i < cells.length; i++) cells[i].classList.remove("is-selecting", "is-start");
  }

  function paintSelecting(path, start) {
    clearSelecting();
    for (var i = 0; i < path.length; i++) {
      cells[path[i][0] * size + path[i][1]].classList.add("is-selecting");
    }
    if (start) cells[start.r * size + start.c].classList.add("is-start");
  }

  function paintFound() {
    for (var i = 0; i < cells.length; i++) {
      var mark = cells[i].querySelector(".mark");
      mark.style.background = "";
      mark.style.boxShadow = "";
    }
    var layers = [];
    var r, c;
    for (r = 0; r < size; r++) {
      layers[r] = [];
      for (c = 0; c < size; c++) layers[r][c] = [];
    }
    for (var w = 0; w < words.length; w++) {
      var word = words[w];
      var path = foundPaths[word];
      if (!path) continue;
      var color = wordColor[word];
      for (var p = 0; p < path.length; p++) layers[path[p][0]][path[p][1]].push(color);
    }
    for (r = 0; r < size; r++) {
      for (c = 0; c < size; c++) {
        var colors = layers[r][c];
        if (!colors.length) continue;
        var m = cells[r * size + c].querySelector(".mark");
        m.style.background = colors[0];
        if (colors.length > 1) {
          m.style.boxShadow = colors.slice(1, 3).map(function (col, idx) {
            return "0 0 0 " + ((idx + 1) * 3) + "px " + col;
          }).join(", ");
        }
      }
    }
  }

  function updateList() {
    for (var i = 0; i < words.length; i++) {
      var word = words[i];
      var btn = document.getElementById("word-" + word);
      if (!btn) continue;
      var isFound = found.has(word);
      btn.classList.toggle("is-found", isFound);
      btn.setAttribute("aria-pressed", isFound ? "true" : "false");
      btn.setAttribute("aria-label", (isFound ? "Found: " : "To find: ") + word);
    }
  }

  function updateScore() {
    var n = found.size;
    var total = words.length;
    scoreEl.textContent = "Found " + n + "/" + total;
    var done = n === total && total > 0;
    celebrateEl.hidden = !done;
    if (done && !alreadyCelebrated) {
      alreadyCelebrated = true;
      if (fx()) fx().celebrate();
    }
  }

  function save() {
    try {
      localStorage.setItem(puzzle.storageKey, JSON.stringify({ found: words.filter(function (w) { return found.has(w); }) }));
    } catch (err) { /* private mode */ }
  }

  function locateWord(word) {
    var n = word.length;
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        for (var d = 0; d < DIRS.length; d++) {
          var dr = DIRS[d][0], dc = DIRS[d][1];
          var er = r + dr * (n - 1);
          var ec = c + dc * (n - 1);
          if (er < 0 || er >= size || ec < 0 || ec >= size) continue;
          var ok = true;
          var path = [];
          for (var i = 0; i < n; i++) {
            var rr = r + dr * i;
            var cc = c + dc * i;
            if (letterAt(rr, cc) !== word[i]) { ok = false; break; }
            path.push([rr, cc]);
          }
          if (ok) return path;
        }
      }
    }
    return null;
  }

  function load() {
    found.clear();
    foundPaths = {};
    alreadyCelebrated = false;
    try {
      var raw = localStorage.getItem(puzzle.storageKey);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (!data || !Array.isArray(data.found)) return;
      for (var i = 0; i < data.found.length; i++) {
        var word = data.found[i];
        if (words.indexOf(word) === -1) continue;
        var path = locateWord(word);
        if (path) {
          found.add(word);
          foundPaths[word] = path;
        }
      }
      if (found.size === words.length) alreadyCelebrated = true;
    } catch (err) { /* ignore */ }
  }

  function markFound(word, path) {
    if (found.has(word)) return;
    found.add(word);
    foundPaths[word] = path.slice();
    updateList();
    paintFound();
    updateScore();
    save();
    var els = path.map(function (p) { return cells[p[0] * size + p[1]]; });
    var listBtn = document.getElementById("word-" + word);
    if (fx()) {
      if (found.size < words.length) fx().onCorrectWord();
      fx().popCells(els);
      if (listBtn) fx().popEl(listBtn);
    }
  }

  function completePath(path) {
    var word = matchWord(path);
    clearSelecting();
    currentPath = [];
    startCell = null;
    pendingTap = null;
    selecting = false;
    dragged = false;
    if (word) markFound(word, path);
  }

  function cancelSelection() {
    clearSelecting();
    currentPath = [];
    startCell = null;
    pendingTap = null;
    selecting = false;
    dragged = false;
    activePointer = null;
    startPoint = null;
  }

  function beginSelection(r, c) {
    startCell = { r: r, c: c };
    currentPath = [[r, c]];
    selecting = true;
    dragged = false;
    pendingTap = { r: r, c: c };
    paintSelecting(currentPath, startCell);
  }

  function extendSelection(r, c) {
    if (!startCell) return;
    currentPath = snapPath(startCell.r, startCell.c, r, c);
    paintSelecting(currentPath, startCell);
  }

  function setCursor(r, c) {
    if (cells[cursor.r * size + cursor.c]) cells[cursor.r * size + cursor.c].classList.remove("is-cursor");
    cursor = { r: r, c: c };
    if (cells[r * size + c]) cells[r * size + c].classList.add("is-cursor");
    gridEl.setAttribute("aria-activedescendant", cellId(r, c));
  }

  function buildGrid() {
    gridEl.innerHTML = "";
    cells = [];
    gridEl.style.gridTemplateColumns = "repeat(" + size + ", 1fr)";
    gridEl.setAttribute("aria-label", "Find-a-word letter grid, " + size + " by " + size + ". Drag or swipe in a straight line, or tap a start letter and then an end letter.");
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        var el = document.createElement("div");
        el.className = "cell";
        el.id = cellId(r, c);
        el.setAttribute("role", "gridcell");
        el.setAttribute("aria-label", letterAt(r, c) + ", row " + (r + 1) + ", column " + (c + 1));
        el.dataset.r = String(r);
        el.dataset.c = String(c);
        var mark = document.createElement("span");
        mark.className = "mark";
        mark.setAttribute("aria-hidden", "true");
        el.appendChild(mark);
        el.appendChild(document.createTextNode(letterAt(r, c)));
        gridEl.appendChild(el);
        cells.push(el);
      }
    }
    cursor = { r: 0, c: 0 };
    if (cells[0]) cells[0].classList.add("is-cursor");
    gridEl.setAttribute("aria-activedescendant", cellId(0, 0));
  }

  function buildList() {
    listEl.innerHTML = "";
    words.forEach(function (word) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "word-btn";
      btn.id = "word-" + word;
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", "To find: " + word);
      var tick = document.createElement("span");
      tick.className = "tick";
      tick.setAttribute("aria-hidden", "true");
      var text = document.createElement("span");
      text.className = "word-text";
      text.textContent = word;
      btn.appendChild(tick);
      btn.appendChild(text);
      btn.addEventListener("click", function () {
        if (!found.has(word)) return;
        var path = foundPaths[word];
        if (!path || !path.length) return;
        paintSelecting(path, { r: path[0][0], c: path[0][1] });
        window.setTimeout(function () {
          clearSelecting();
          paintFound();
        }, 700);
        setCursor(path[0][0], path[0][1]);
        gridEl.focus({ preventScroll: true });
      });
      li.appendChild(btn);
      listEl.appendChild(li);
    });
  }

  function onPointerDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    var cell = cellFromPoint(e.clientX, e.clientY);
    if (!cell) return;
    e.preventDefault();
    gridEl.setPointerCapture(e.pointerId);
    activePointer = e.pointerId;
    startPoint = { x: e.clientX, y: e.clientY };
    setCursor(cell.r, cell.c);

    if (pendingTap && !selecting && (pendingTap.r !== cell.r || pendingTap.c !== cell.c)) {
      var path = snapPath(pendingTap.r, pendingTap.c, cell.r, cell.c);
      completePath(path);
      activePointer = null;
      return;
    }

    beginSelection(cell.r, cell.c);
  }

  function onPointerMove(e) {
    if (activePointer !== e.pointerId || !selecting) return;
    var dx = e.clientX - startPoint.x;
    var dy = e.clientY - startPoint.y;
    if (!dragged && (dx * dx + dy * dy) < 64) return;
    dragged = true;
    pendingTap = null;
    var cell = cellFromPoint(e.clientX, e.clientY);
    if (!cell) return;
    extendSelection(cell.r, cell.c);
  }

  function onPointerUp(e) {
    if (activePointer !== e.pointerId) return;
    try { gridEl.releasePointerCapture(e.pointerId); } catch (err) { /* already released */ }
    activePointer = null;
    if (!selecting) return;
    if (dragged) {
      completePath(currentPath);
    } else {
      pendingTap = startCell ? { r: startCell.r, c: startCell.c } : null;
      selecting = false;
    }
    startPoint = null;
  }

  function onPointerCancel() {
    if (dragged) cancelSelection();
    else {
      selecting = false;
      activePointer = null;
    }
  }

  function onKeyDown(e) {
    var keys = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    if (keys[e.key]) {
      e.preventDefault();
      var d = keys[e.key];
      var r = Math.max(0, Math.min(size - 1, cursor.r + d[0]));
      var c = Math.max(0, Math.min(size - 1, cursor.c + d[1]));
      setCursor(r, c);
      if (selecting || (e.shiftKey && startCell)) {
        if (!startCell) beginSelection(cursor.r, cursor.c);
        selecting = true;
        pendingTap = null;
        extendSelection(r, c);
      }
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (pendingTap && (pendingTap.r !== cursor.r || pendingTap.c !== cursor.c)) {
        completePath(snapPath(pendingTap.r, pendingTap.c, cursor.r, cursor.c));
      } else if (selecting && startCell && (startCell.r !== cursor.r || startCell.c !== cursor.c)) {
        completePath(currentPath.length ? currentPath : snapPath(startCell.r, startCell.c, cursor.r, cursor.c));
      } else {
        beginSelection(cursor.r, cursor.c);
      }
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      cancelSelection();
    }
  }

  function reset() {
    found.clear();
    foundPaths = {};
    alreadyCelebrated = false;
    try { localStorage.removeItem(puzzle.storageKey); } catch (err) { /* ignore */ }
    cancelSelection();
    updateList();
    paintFound();
    updateScore();
  }

  function preventScrollOnDrag(e) {
    if (selecting || activePointer !== null) e.preventDefault();
  }

  function setLevel(id, persist) {
    var next = PUZZLES[id] || PUZZLES.large;
    puzzle = next;
    size = puzzle.size;
    words = puzzle.words.slice();
    wordColor = {};
    for (var i = 0; i < words.length; i++) wordColor[words[i]] = PASTELS[i % PASTELS.length];
    if (ledeEl) ledeEl.textContent = puzzle.lede;
    if (celebrateMsg) celebrateMsg.textContent = puzzle.celebrate;
    document.querySelectorAll(".level-tab").forEach(function (tab) {
      var on = tab.getAttribute("data-level") === puzzle.id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    cancelSelection();
    buildGrid();
    buildList();
    load();
    updateList();
    paintFound();
    updateScore();
    if (persist !== false) {
      try { localStorage.setItem(LEVEL_KEY, puzzle.id); } catch (err) { /* ignore */ }
    }
  }

  function initialLevel() {
    try {
      var saved = localStorage.getItem(LEVEL_KEY);
      if (saved && PUZZLES[saved]) return saved;
    } catch (err) { /* ignore */ }
    return "large";
  }

  setLevel(initialLevel(), false);

  gridEl.addEventListener("pointerdown", onPointerDown);
  gridEl.addEventListener("pointermove", onPointerMove);
  gridEl.addEventListener("pointerup", onPointerUp);
  gridEl.addEventListener("pointercancel", onPointerCancel);
  gridEl.addEventListener("lostpointercapture", function () {
    if (activePointer !== null && dragged) completePath(currentPath);
  });
  gridEl.addEventListener("keydown", onKeyDown);
  gridEl.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  gridEl.addEventListener("touchmove", preventScrollOnDrag, { passive: false });
  resetEl.addEventListener("click", reset);
  document.querySelectorAll(".level-tab").forEach(function (tab) {
    tab.addEventListener("click", function () { setLevel(tab.getAttribute("data-level")); });
  });
})();
