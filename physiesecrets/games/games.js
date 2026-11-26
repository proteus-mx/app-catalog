(function () {
  "use strict";

  const SIZE = 13;
  const STORAGE_KEY = "sapphire-physie-find-a-word-v1";
  const GRID = [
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
  ];
  const WORDS = [
    "BALANCE", "BOW", "COMPETE", "CONTEMPORARY", "CURLS", "DANCE",
    "EXERCISES", "FLOORDRILL", "LEOTARD", "MARCH", "PHYSIE", "POINT",
    "POISE", "POSTURE", "RELAXED", "ROUTINE", "SPLITS", "STRETCH",
    "TEACHER", "TEAM", "TURN", "WARMUP"
  ];
  const PASTELS = [
    "#ffb3c8", "#ffe27a", "#9ee6d8", "#c9b4ff",
    "#ffc59a", "#9fd4ff", "#c8f09a", "#ffb4e4",
    "#f5c6a0", "#b8e0ff", "#e6b0ff", "#b8f0c8",
    "#ffd6a5", "#a0e7e5", "#ffc2d1", "#d4f0a8",
    "#c5c0ff", "#fde68a", "#89d4c4", "#f9a8d4",
    "#bfdbfe", "#fde2a0"
  ];
  const DIRS = [
    [0, 1], [0, -1], [1, 0], [-1, 0],
    [1, 1], [1, -1], [-1, 1], [-1, -1]
  ];

  const gridEl = document.getElementById("grid");
  const listEl = document.getElementById("word-list");
  const scoreEl = document.getElementById("score");
  const resetEl = document.getElementById("reset");
  const celebrateEl = document.getElementById("celebrate");

  const wordColor = Object.fromEntries(WORDS.map((w, i) => [w, PASTELS[i % PASTELS.length]]));
  const cells = [];
  const found = new Set();
  const foundPaths = {};

  let cursor = { r: 0, c: 0 };
  let selecting = false;
  let dragged = false;
  let pendingTap = null;
  let startCell = null;
  let currentPath = [];
  let activePointer = null;
  let startPoint = null;

  function letterAt(r, c) {
    return GRID[r][c];
  }

  function cellId(r, c) {
    return "cell-" + r + "-" + c;
  }

  function snapPath(sr, sc, er, ec) {
    const path = [[sr, sc]];
    const dr = er - sr;
    const dc = ec - sc;
    if (dr === 0 && dc === 0) return path;
    const len = Math.hypot(dr, dc) || 1;
    const ux = dc / len;
    const uy = dr / len;
    let best = DIRS[0];
    let bestDot = -Infinity;
    for (const [r, c] of DIRS) {
      const dlen = Math.hypot(r, c);
      const dot = ux * (c / dlen) + uy * (r / dlen);
      if (dot > bestDot) {
        bestDot = dot;
        best = [r, c];
      }
    }
    const [stepR, stepC] = best;
    let n;
    if (stepR !== 0 && stepC !== 0) n = Math.round(((dr / stepR) + (dc / stepC)) / 2);
    else if (stepR !== 0) n = Math.round(dr / stepR);
    else n = Math.round(dc / stepC);
    n = Math.max(0, n);
    for (let i = 1; i <= n; i++) {
      const r = sr + stepR * i;
      const c = sc + stepC * i;
      if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) break;
      path.push([r, c]);
    }
    return path;
  }

  function pathWord(path) {
    return path.map(([r, c]) => letterAt(r, c)).join("");
  }

  function matchWord(path) {
    if (path.length < 2) return null;
    const forward = pathWord(path);
    const backward = forward.split("").reverse().join("");
    if (WORDS.includes(forward) && !found.has(forward)) return forward;
    if (WORDS.includes(backward) && !found.has(backward)) return backward;
    return null;
  }

  function cellFromPoint(x, y) {
    const rect = gridEl.getBoundingClientRect();
    const pad = 6;
    const innerW = rect.width - pad * 2;
    const innerH = rect.height - pad * 2;
    const c = Math.floor(((x - rect.left - pad) / innerW) * SIZE);
    const r = Math.floor(((y - rect.top - pad) / innerH) * SIZE);
    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) return null;
    return { r, c };
  }

  function clearSelecting() {
    for (const el of cells) el.classList.remove("is-selecting", "is-start");
  }

  function paintSelecting(path, start) {
    clearSelecting();
    for (const [r, c] of path) cells[r * SIZE + c].classList.add("is-selecting");
    if (start) cells[start.r * SIZE + start.c].classList.add("is-start");
  }

  function paintFound() {
    for (const el of cells) {
      const mark = el.querySelector(".mark");
      mark.style.background = "";
      mark.style.boxShadow = "";
    }
    const layers = Array.from({ length: SIZE }, () => Array.from({ length: SIZE }, () => []));
    for (const word of WORDS) {
      const path = foundPaths[word];
      if (!path) continue;
      const color = wordColor[word];
      for (const [r, c] of path) layers[r][c].push(color);
    }
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const colors = layers[r][c];
        if (!colors.length) continue;
        const mark = cells[r * SIZE + c].querySelector(".mark");
        mark.style.background = colors[0];
        if (colors.length > 1) {
          mark.style.boxShadow = colors.slice(1, 3).map((col, i) =>
            "0 0 0 " + ((i + 1) * 3) + "px " + col
          ).join(", ");
        }
      }
    }
  }

  function updateList() {
    for (const word of WORDS) {
      const btn = document.getElementById("word-" + word);
      const isFound = found.has(word);
      btn.classList.toggle("is-found", isFound);
      btn.setAttribute("aria-pressed", isFound ? "true" : "false");
      btn.setAttribute("aria-label", (isFound ? "Found: " : "To find: ") + word);
    }
  }

  function updateScore() {
    const n = found.size;
    scoreEl.textContent = "Found " + n + "/22";
    const done = n === WORDS.length;
    celebrateEl.hidden = !done;
    gridEl.setAttribute("aria-description", done ? "Every word has been found." : "");
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ found: WORDS.filter((w) => found.has(w)) }));
    } catch (err) { /* private mode */ }
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (!data || !Array.isArray(data.found)) return;
      for (const word of data.found) {
        if (!WORDS.includes(word)) continue;
        const path = locateWord(word);
        if (path) {
          found.add(word);
          foundPaths[word] = path;
        }
      }
    } catch (err) { /* ignore bad data */ }
  }

  function locateWord(word) {
    const n = word.length;
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        for (const [dr, dc] of DIRS) {
          const er = r + dr * (n - 1);
          const ec = c + dc * (n - 1);
          if (er < 0 || er >= SIZE || ec < 0 || ec >= SIZE) continue;
          let ok = true;
          const path = [];
          for (let i = 0; i < n; i++) {
            const rr = r + dr * i;
            const cc = c + dc * i;
            if (letterAt(rr, cc) !== word[i]) { ok = false; break; }
            path.push([rr, cc]);
          }
          if (ok) return path;
        }
      }
    }
    return null;
  }

  function markFound(word, path) {
    if (found.has(word)) return;
    found.add(word);
    foundPaths[word] = path.slice();
    updateList();
    paintFound();
    updateScore();
    save();
  }

  function completePath(path) {
    const word = matchWord(path);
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
    startCell = { r, c };
    currentPath = [[r, c]];
    selecting = true;
    dragged = false;
    pendingTap = { r, c };
    paintSelecting(currentPath, startCell);
  }

  function extendSelection(r, c) {
    if (!startCell) return;
    currentPath = snapPath(startCell.r, startCell.c, r, c);
    paintSelecting(currentPath, startCell);
  }

  function setCursor(r, c) {
    cells[cursor.r * SIZE + cursor.c].classList.remove("is-cursor");
    cursor = { r, c };
    cells[r * SIZE + c].classList.add("is-cursor");
    gridEl.setAttribute("aria-activedescendant", cellId(r, c));
  }

  function buildGrid() {
    gridEl.innerHTML = "";
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const el = document.createElement("div");
        el.className = "cell";
        el.id = cellId(r, c);
        el.setAttribute("role", "gridcell");
        el.setAttribute("aria-label", letterAt(r, c) + ", row " + (r + 1) + ", column " + (c + 1));
        el.dataset.r = String(r);
        el.dataset.c = String(c);
        const mark = document.createElement("span");
        mark.className = "mark";
        mark.setAttribute("aria-hidden", "true");
        el.appendChild(mark);
        el.appendChild(document.createTextNode(letterAt(r, c)));
        gridEl.appendChild(el);
        cells.push(el);
      }
    }
    cells[0].classList.add("is-cursor");
  }

  function buildList() {
    listEl.innerHTML = "";
    for (const word of WORDS) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "word-btn";
      btn.id = "word-" + word;
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", "To find: " + word);
      const tick = document.createElement("span");
      tick.className = "tick";
      tick.setAttribute("aria-hidden", "true");
      const text = document.createElement("span");
      text.className = "word-text";
      text.textContent = word;
      btn.appendChild(tick);
      btn.appendChild(text);
      btn.addEventListener("click", function () {
        if (!found.has(word)) return;
        const path = foundPaths[word];
        if (!path || !path.length) return;
        paintSelecting(path, { r: path[0][0], c: path[0][1] });
        window.setTimeout(function () {
          clearSelecting();
          paintFound();
        }, 700);
        const first = path[0];
        setCursor(first[0], first[1]);
        gridEl.focus({ preventScroll: true });
      });
      li.appendChild(btn);
      listEl.appendChild(li);
    }
  }

  function onPointerDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const cell = cellFromPoint(e.clientX, e.clientY);
    if (!cell) return;
    e.preventDefault();
    gridEl.setPointerCapture(e.pointerId);
    activePointer = e.pointerId;
    startPoint = { x: e.clientX, y: e.clientY };
    setCursor(cell.r, cell.c);

    if (pendingTap && !selecting && (pendingTap.r !== cell.r || pendingTap.c !== cell.c)) {
      const path = snapPath(pendingTap.r, pendingTap.c, cell.r, cell.c);
      completePath(path);
      activePointer = null;
      return;
    }

    beginSelection(cell.r, cell.c);
  }

  function onPointerMove(e) {
    if (activePointer !== e.pointerId || !selecting) return;
    const dx = e.clientX - startPoint.x;
    const dy = e.clientY - startPoint.y;
    if (!dragged && (dx * dx + dy * dy) < 64) return;
    dragged = true;
    pendingTap = null;
    const cell = cellFromPoint(e.clientX, e.clientY);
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
    const keys = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1]
    };
    if (keys[e.key]) {
      e.preventDefault();
      const [dr, dc] = keys[e.key];
      const r = Math.max(0, Math.min(SIZE - 1, cursor.r + dr));
      const c = Math.max(0, Math.min(SIZE - 1, cursor.c + dc));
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
    for (const word of WORDS) delete foundPaths[word];
    try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
    cancelSelection();
    updateList();
    paintFound();
    updateScore();
  }

  function preventScrollOnDrag(e) {
    if (selecting || activePointer !== null) e.preventDefault();
  }

  buildGrid();
  buildList();
  load();
  updateList();
  paintFound();
  updateScore();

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
})();
