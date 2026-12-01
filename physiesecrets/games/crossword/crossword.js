(function () {
  "use strict";

  var STORAGE = "sapphire-physie-crossword-v1";
  var H = 13, W = 13;
  var SOLUTION = [
    [null,"D",null,"P","O","I","S","E",null,null,"P",null,null],
    [null,"A",null,"O",null,null,null,null,null,null,"O",null,null],
    [null,"N",null,"I",null,"S","P","L","I","T","S",null,null],
    [null,"C",null,"N",null,"T",null,null,null,null,"T",null,null],
    ["L","E","O","T","A","R","D",null,null,"T","U","R","N"],
    [null,null,null,null,null,"E",null,"W",null,null,"R",null,null],
    [null,null,"T",null,null,"T","E","A","C","H","E","R",null],
    [null,null,"E",null,null,"C",null,"R",null,null,null,"O",null],
    [null,"M","A","R","C","H",null,"M",null,null,null,"U",null],
    [null,null,"M",null,null,null,null,"U",null,null,null,"T",null],
    [null,null,null,null,null,null,null,"P","H","Y","S","I","E"],
    [null,null,null,null,null,null,null,null,null,null,null,"N",null],
    [null,null,null,null,null,"B","A","L","A","N","C","E",null]
  ];
  var CLUES = {
    "2A": "The calm, graceful way you stand or hold yourself",
    "4A": "A stretch where your legs go out to both sides",
    "5A": "The tight, stretchy outfit you wear for dancing",
    "6A": "A spin you do on the spot",
    "9A": "The person who teaches the class and shows you the moves",
    "11A": "A strong stepping move, like walking tall in time with the music",
    "12A": "The short name for Physical Culture — a fun Australian dance sport",
    "13A": "Staying steady on your feet without wobbling",
    "1D": "Moving your body in time with the music",
    "2D": "Stretching your toes out into a straight, tidy line",
    "3D": "Standing up straight and tall",
    "4D": "Reaching and bending to make your body bendy and flexible",
    "7D": "Easy exercises that get your body ready to dance",
    "8D": "The group of friends you practise and play with",
    "10D": "The set of dance moves you learn and then do in the same order every time (7 letters)"
  };
  var ICONS = {
    "2A": "✨",
    "4A": "🤸",
    "5A": "🎽",
    "6A": "🔄",
    "9A": "👩‍🏫",
    "11A": "🥁",
    "12A": "⭐",
    "13A": "🦩",
    "1D": "💃",
    "2D": "👣",
    "3D": "🧍",
    "4D": "🙆",
    "7D": "🏃",
    "8D": "👯",
    "10D": "🎵"
  };
  var PLACES = [
    { word: "DANCE", r: 0, c: 1, dir: "D", num: 1 },
    { word: "POISE", r: 0, c: 3, dir: "A", num: 2 },
    { word: "POINT", r: 0, c: 3, dir: "D", num: 2 },
    { word: "POSTURE", r: 0, c: 10, dir: "D", num: 3 },
    { word: "SPLITS", r: 2, c: 5, dir: "A", num: 4 },
    { word: "STRETCH", r: 2, c: 5, dir: "D", num: 4 },
    { word: "LEOTARD", r: 4, c: 0, dir: "A", num: 5 },
    { word: "TURN", r: 4, c: 9, dir: "A", num: 6 },
    { word: "WARMUP", r: 5, c: 7, dir: "D", num: 7 },
    { word: "TEAM", r: 6, c: 2, dir: "D", num: 8 },
    { word: "TEACHER", r: 6, c: 5, dir: "A", num: 9 },
    { word: "ROUTINE", r: 6, c: 11, dir: "D", num: 10 },
    { word: "MARCH", r: 8, c: 1, dir: "A", num: 11 },
    { word: "PHYSIE", r: 10, c: 7, dir: "A", num: 12 },
    { word: "BALANCE", r: 12, c: 5, dir: "A", num: 13 }
  ];

  PLACES.forEach(function (p) {
    p.id = p.num + p.dir;
    p.clue = CLUES[p.id];
    p.icon = ICONS[p.id] || "";
    p.cells = [];
    var dr = p.dir === "A" ? 0 : 1;
    var dc = p.dir === "A" ? 1 : 0;
    for (var i = 0; i < p.word.length; i++) {
      p.cells.push({ r: p.r + dr * i, c: p.c + dc * i });
    }
  });

  var gridEl = document.getElementById("grid");
  var scoreEl = document.getElementById("score");
  var clueEl = document.getElementById("current-clue");
  var hintMsgEl = document.getElementById("hint-msg");
  var acrossList = document.getElementById("across-list");
  var downList = document.getElementById("down-list");
  var bankAcross = document.getElementById("bank-across");
  var bankDown = document.getElementById("bank-down");
  var inputEl = document.getElementById("hidden-input");
  var dirBtn = document.getElementById("dir-toggle");
  var celebrateEl = document.getElementById("celebrate");
  var showWordBtn = document.getElementById("show-word");

  var cellEls = {};
  var letters = {};
  var revealed = {};
  var solved = {};
  var hintsUsed = {};
  var current = null;
  var cursor = null;
  var dir = "A";
  var alreadyCelebrated = false;
  var skipInput = false;

  function key(r, c) { return r + "," + c; }
  function isOpen(r, c) { return !!(SOLUTION[r] && SOLUTION[r][c]); }
  function fx() { return window.PhysieFX || null; }

  function dirLabel(d) { return d === "A" ? "Across" : "Down"; }

  function orderedPlaces() {
    return PLACES.slice().sort(function (a, b) {
      if (a.dir !== b.dir) return a.dir === "A" ? -1 : 1;
      return a.num - b.num;
    });
  }

  function placesAt(r, c) {
    return PLACES.filter(function (p) {
      return p.cells.some(function (cell) { return cell.r === r && cell.c === c; });
    });
  }

  function numberAt(r, c) {
    for (var i = 0; i < PLACES.length; i++) {
      if (PLACES[i].r === r && PLACES[i].c === c) return PLACES[i].num;
    }
    return 0;
  }

  function currentIndex() {
    if (!current || !cursor) return 0;
    for (var i = 0; i < current.cells.length; i++) {
      if (current.cells[i].r === cursor.r && current.cells[i].c === cursor.c) return i;
    }
    return 0;
  }

  function wordFilled(place) {
    return place.cells.every(function (cell) { return !!letters[key(cell.r, cell.c)]; });
  }

  function wordCorrect(place) {
    return place.cells.every(function (cell, i) {
      return letters[key(cell.r, cell.c)] === place.word[i];
    });
  }

  function cellsForPlace(place) {
    return place.cells.map(function (cell) { return cellEls[key(cell.r, cell.c)]; }).filter(Boolean);
  }

  function markBank(place) {
    var btn = document.getElementById("bank-" + place.id);
    if (btn) {
      btn.classList.toggle("is-solved", !!solved[place.id]);
      btn.classList.toggle("is-current", !!(current && current.id === place.id));
      if (solved[place.id]) btn.setAttribute("aria-label", place.num + " " + dirLabel(place.dir) + ", " + place.word + ", crossed off");
      else btn.setAttribute("aria-label", place.num + " " + dirLabel(place.dir) + ": " + place.word);
    }
  }

  function markSolved(place, viaReveal) {
    if (solved[place.id]) return false;
    solved[place.id] = true;
    var els = cellsForPlace(place);
    els.forEach(function (el) { el.classList.add("is-correct"); el.classList.remove("is-wrong"); });
    var btn = document.getElementById("clue-" + place.id);
    if (btn) btn.classList.add("is-solved");
    markBank(place);
    var last = Object.keys(solved).length === PLACES.length;
    if (fx() && !viaReveal) {
      if (!last) fx().onCorrectWord();
      fx().popCells(els);
      if (btn) fx().popEl(btn);
    }
    return true;
  }

  function checkPlace(place, viaReveal) {
    if (!wordFilled(place)) return false;
    if (wordCorrect(place)) return markSolved(place, viaReveal);
    return false;
  }

  function checkAll(viaReveal) {
    var newly = 0;
    PLACES.forEach(function (p) {
      if (checkPlace(p, viaReveal)) newly++;
    });
    updateScore();
    updateHintUi();
    return newly;
  }

  function updateScore() {
    var n = Object.keys(solved).length;
    scoreEl.textContent = "Solved " + n + "/" + PLACES.length;
    var done = n === PLACES.length;
    celebrateEl.hidden = !done;
    if (done && !alreadyCelebrated) {
      alreadyCelebrated = true;
      if (fx()) fx().celebrate();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE, JSON.stringify({
        letters: letters,
        revealed: revealed,
        solved: Object.keys(solved)
      }));
    } catch (err) { /* ignore */ }
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (!data) return;
      if (data.letters && typeof data.letters === "object") letters = data.letters;
      if (data.revealed && typeof data.revealed === "object") revealed = data.revealed;
    } catch (err) { /* ignore */ }
  }

  function paintLetters() {
    for (var r = 0; r < H; r++) {
      for (var c = 0; c < W; c++) {
        if (!isOpen(r, c)) continue;
        var el = cellEls[key(r, c)];
        if (!el) continue;
        var ch = letters[key(r, c)] || "";
        var letter = el.querySelector(".cw-letter");
        letter.textContent = ch;
        el.classList.toggle("is-revealed", !!revealed[key(r, c)]);
      }
    }
  }

  function setHintMsg(text) {
    if (!hintMsgEl) return;
    hintMsgEl.textContent = text || "";
    hintMsgEl.hidden = !text;
  }

  function updateHintUi() {
    var place = current && !solved[current.id] ? current : null;
    var used = place ? (hintsUsed[place.id] || 0) : 0;
    if (showWordBtn) {
      var show = !!(place && used >= 2);
      showWordBtn.hidden = !show;
      showWordBtn.disabled = !show;
    }
  }

  function highlight() {
    Object.keys(cellEls).forEach(function (k) {
      cellEls[k].classList.remove("is-in-word", "is-active");
    });
    document.querySelectorAll(".clue-btn").forEach(function (b) { b.classList.remove("is-current"); });
    document.querySelectorAll(".bank-word").forEach(function (b) { b.classList.remove("is-current"); });
    if (current) {
      current.cells.forEach(function (cell) {
        var el = cellEls[key(cell.r, cell.c)];
        if (el) el.classList.add("is-in-word");
      });
      var btn = document.getElementById("clue-" + current.id);
      if (btn) btn.classList.add("is-current");
      markBank(current);
      var icon = current.icon ? '<span class="clue-icon" aria-hidden="true">' + current.icon + "</span> " : "";
      clueEl.innerHTML = icon + "<strong>" + current.num + " " + dirLabel(current.dir) + ".</strong> " + current.clue;
    } else {
      clueEl.textContent = "Select a clue or a word to begin.";
    }
    if (cursor) {
      var active = cellEls[key(cursor.r, cursor.c)];
      if (active) active.classList.add("is-active");
    }
    dirBtn.textContent = dir === "A" ? "Across" : "Down";
    dirBtn.setAttribute("aria-pressed", dir === "D" ? "true" : "false");
    dirBtn.setAttribute("aria-label", "Direction: " + (dir === "A" ? "across" : "down") + ". Switch to " + (dir === "A" ? "down" : "across") + ".");
    updateHintUi();
  }

  function selectPlace(place, at) {
    current = place;
    dir = place.dir;
    if (at) cursor = { r: at.r, c: at.c };
    else cursor = { r: place.r, c: place.c };
    highlight();
    focusInput();
  }

  function selectCell(r, c, toggleDir) {
    if (!isOpen(r, c)) return;
    var here = placesAt(r, c);
    if (!here.length) return;
    var preferred = here.filter(function (p) { return p.dir === dir; });
    var sameCell = cursor && cursor.r === r && cursor.c === c;
    if (toggleDir && sameCell && here.length > 1) {
      dir = dir === "A" ? "D" : "A";
      preferred = here.filter(function (p) { return p.dir === dir; });
    } else if (!preferred.length) {
      preferred = here;
      dir = preferred[0].dir;
    }
    selectPlace(preferred[0], { r: r, c: c });
  }

  function focusInput() {
    if (!inputEl) return;
    try {
      inputEl.focus({ preventScroll: true });
    } catch (err) {
      inputEl.focus();
    }
    inputEl.value = "";
  }

  function fillCurrent(ch) {
    if (!cursor || !isOpen(cursor.r, cursor.c)) return;
    var k = key(cursor.r, cursor.c);
    var locked = PLACES.some(function (p) {
      return solved[p.id] && p.cells.some(function (cell) { return cell.r === cursor.r && cell.c === cursor.c; });
    });
    if (!locked) {
      letters[k] = ch;
      delete revealed[k];
      var el = cellEls[k];
      if (el) {
        el.querySelector(".cw-letter").textContent = ch;
        el.classList.remove("is-wrong", "is-revealed");
      }
    }
    advance(1);
    checkAll(false);
    save();
  }

  function backspace() {
    if (!cursor || !current) return;
    var k = key(cursor.r, cursor.c);
    var locked = PLACES.some(function (p) {
      return solved[p.id] && p.cells.some(function (cell) { return cell.r === cursor.r && cell.c === cursor.c; });
    });
    if (letters[k] && !locked) {
      delete letters[k];
      delete revealed[k];
      var el = cellEls[k];
      if (el) {
        el.querySelector(".cw-letter").textContent = "";
        el.classList.remove("is-wrong", "is-revealed", "is-correct");
      }
      save();
      highlight();
      return;
    }
    advance(-1);
    var k2 = cursor ? key(cursor.r, cursor.c) : null;
    if (k2 && letters[k2]) {
      var locked2 = PLACES.some(function (p) {
        return solved[p.id] && p.cells.some(function (cell) { return cell.r === cursor.r && cell.c === cursor.c; });
      });
      if (!locked2) {
        delete letters[k2];
        delete revealed[k2];
        var el2 = cellEls[k2];
        if (el2) {
          el2.querySelector(".cw-letter").textContent = "";
          el2.classList.remove("is-wrong", "is-revealed", "is-correct");
        }
        save();
      }
    }
    highlight();
  }

  function advance(step) {
    if (!current || !cursor) return;
    var idx = currentIndex() + step;
    if (idx < 0 || idx >= current.cells.length) {
      highlight();
      return;
    }
    cursor = { r: current.cells[idx].r, c: current.cells[idx].c };
    highlight();
  }

  function moveCursor(dr, dc) {
    if (!cursor) { selectPlace(PLACES[0]); return; }
    var r = cursor.r + dr;
    var c = cursor.c + dc;
    while (r >= 0 && r < H && c >= 0 && c < W) {
      if (isOpen(r, c)) {
        if (dr === 0) dir = "A";
        else dir = "D";
        selectCell(r, c, false);
        return;
      }
      r += dr;
      c += dc;
    }
  }

  function doCheck() {
    Object.keys(cellEls).forEach(function (k) { cellEls[k].classList.remove("is-wrong"); });
    Object.keys(letters).forEach(function (k) {
      var parts = k.split(",");
      var r = +parts[0], c = +parts[1];
      if (letters[k] && SOLUTION[r][c] && letters[k] !== SOLUTION[r][c]) {
        cellEls[k].classList.add("is-wrong");
      }
    });
    checkAll(false);
    save();
  }

  function firstUnsolved() {
    var list = orderedPlaces();
    for (var i = 0; i < list.length; i++) {
      if (!solved[list[i].id]) return list[i];
    }
    return null;
  }

  function firstOpenIndex(place) {
    var prefer = -1;
    if (cursor) {
      for (var i = 0; i < place.cells.length; i++) {
        if (place.cells[i].r === cursor.r && place.cells[i].c === cursor.c) {
          var k0 = key(cursor.r, cursor.c);
          if (letters[k0] !== place.word[i]) prefer = i;
          break;
        }
      }
    }
    if (prefer >= 0) return prefer;
    for (var j = 0; j < place.cells.length; j++) {
      var k = key(place.cells[j].r, place.cells[j].c);
      if (letters[k] !== place.word[j]) return j;
    }
    return -1;
  }

  function revealCell(place, idx) {
    var cell = place.cells[idx];
    var k = key(cell.r, cell.c);
    letters[k] = place.word[idx];
    revealed[k] = true;
    var el = cellEls[k];
    if (el) {
      el.querySelector(".cw-letter").textContent = letters[k];
      el.classList.add("is-revealed");
      el.classList.remove("is-wrong");
    }
    cursor = { r: cell.r, c: cell.c };
  }

  function giveHint() {
    var place = (current && !solved[current.id]) ? current : firstUnsolved();
    if (!place) {
      setHintMsg("You’ve got all the words — well done!");
      return;
    }
    if (place !== current) selectPlace(place);
    var idx = firstOpenIndex(place);
    if (idx < 0) {
      setHintMsg("You’ve already got this one!");
      return;
    }
    revealCell(place, idx);
    hintsUsed[place.id] = (hintsUsed[place.id] || 0) + 1;
    checkAll(true);
    highlight();
    focusInput();
    if (solved[place.id]) {
      setHintMsg("Nice — that finished the word!");
    } else if (hintsUsed[place.id] >= 2) {
      setHintMsg("Here’s another letter. Still stuck? You can press “Show me this word”.");
    } else {
      setHintMsg("Here’s a letter to help you!");
    }
    save();
  }

  function showWord() {
    var place = (current && !solved[current.id]) ? current : firstUnsolved();
    if (!place) return;
    if (place !== current) selectPlace(place);
    place.cells.forEach(function (cell, i) { revealCell(place, i); });
    checkAll(true);
    highlight();
    focusInput();
    setHintMsg("Here is the whole word. You can keep going with the others!");
    save();
  }

  function reset() {
    letters = {};
    revealed = {};
    solved = {};
    hintsUsed = {};
    alreadyCelebrated = false;
    try { localStorage.removeItem(STORAGE); } catch (err) { /* ignore */ }
    Object.keys(cellEls).forEach(function (k) {
      var el = cellEls[k];
      var letter = el.querySelector(".cw-letter");
      if (letter) letter.textContent = "";
      el.classList.remove("is-correct", "is-wrong", "is-revealed");
    });
    document.querySelectorAll(".clue-btn").forEach(function (b) { b.classList.remove("is-solved"); });
    document.querySelectorAll(".bank-word").forEach(function (b) { b.classList.remove("is-solved", "is-current"); });
    setHintMsg("");
    updateScore();
    highlight();
  }

  function buildGrid() {
    gridEl.innerHTML = "";
    cellEls = {};
    for (var r = 0; r < H; r++) {
      for (var c = 0; c < W; c++) {
        var el = document.createElement("div");
        el.className = "cw-cell";
        el.setAttribute("role", "gridcell");
        if (!isOpen(r, c)) {
          el.classList.add("is-block");
          el.setAttribute("aria-hidden", "true");
        } else {
          var num = numberAt(r, c);
          if (num) {
            var n = document.createElement("span");
            n.className = "cw-num";
            n.textContent = String(num);
            el.appendChild(n);
          }
          var ch = document.createElement("span");
          ch.className = "cw-letter";
          el.appendChild(ch);
          el.dataset.r = String(r);
          el.dataset.c = String(c);
          el.setAttribute("aria-label", (num ? "Clue " + num + ", " : "") + "row " + (r + 1) + ", column " + (c + 1));
          el.addEventListener("pointerdown", (function (rr, cc) {
            return function (e) {
              e.preventDefault();
              selectCell(rr, cc, true);
            };
          })(r, c));
          cellEls[key(r, c)] = el;
        }
        gridEl.appendChild(el);
      }
    }
  }

  function iconHtml(place) {
    return place.icon ? '<span class="clue-icon" aria-hidden="true">' + place.icon + "</span>" : "";
  }

  function buildClues() {
    function add(place, list) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "clue-btn";
      btn.id = "clue-" + place.id;
      btn.innerHTML = iconHtml(place) + '<span class="clue-num">' + place.num + '.</span><span class="clue-text">' + place.clue + "</span>";
      btn.setAttribute("aria-label", place.num + " " + dirLabel(place.dir).toLowerCase() + ": " + place.clue);
      btn.addEventListener("click", function () {
        selectPlace(place);
        setHintMsg("");
      });
      li.appendChild(btn);
      list.appendChild(li);
    }
    acrossList.innerHTML = "";
    downList.innerHTML = "";
    PLACES.filter(function (p) { return p.dir === "A"; }).sort(function (a, b) { return a.num - b.num; }).forEach(function (p) { add(p, acrossList); });
    PLACES.filter(function (p) { return p.dir === "D"; }).sort(function (a, b) { return a.num - b.num; }).forEach(function (p) { add(p, downList); });
  }

  function buildWordBank() {
    function add(place, list) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bank-word";
      btn.id = "bank-" + place.id;
      btn.innerHTML = iconHtml(place) + '<span class="bank-num">' + place.num + dirLabel(place.dir).charAt(0) + "</span> " + place.word;
      btn.setAttribute("aria-label", place.num + " " + dirLabel(place.dir) + ": " + place.word);
      btn.addEventListener("click", function () {
        selectPlace(place);
        setHintMsg("");
      });
      li.appendChild(btn);
      list.appendChild(li);
    }
    bankAcross.innerHTML = "";
    bankDown.innerHTML = "";
    PLACES.filter(function (p) { return p.dir === "A"; }).sort(function (a, b) { return a.num - b.num; }).forEach(function (p) { add(p, bankAcross); });
    PLACES.filter(function (p) { return p.dir === "D"; }).sort(function (a, b) { return a.num - b.num; }).forEach(function (p) { add(p, bankDown); });
  }

  inputEl.addEventListener("input", function () {
    if (skipInput) { inputEl.value = ""; return; }
    var ch = (inputEl.value || "").replace(/[^a-zA-Z]/g, "").slice(-1).toUpperCase();
    inputEl.value = "";
    if (ch) fillCurrent(ch);
  });
  inputEl.addEventListener("keydown", function (e) {
    if (e.key === "Backspace") { e.preventDefault(); backspace(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); moveCursor(0, -1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); moveCursor(0, 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); moveCursor(-1, 0); }
    else if (e.key === "ArrowDown") { e.preventDefault(); moveCursor(1, 0); }
    else if (e.key === "Tab") {
      e.preventDefault();
      var list = orderedPlaces();
      var idx = current ? list.indexOf(current) : -1;
      var next = list[(idx + (e.shiftKey ? -1 : 1) + list.length) % list.length];
      selectPlace(next);
    } else if (e.key === " ") {
      e.preventDefault();
      dir = dir === "A" ? "D" : "A";
      if (cursor) selectCell(cursor.r, cursor.c, false);
    }
  });

  document.getElementById("dir-toggle").addEventListener("click", function () {
    dir = dir === "A" ? "D" : "A";
    if (cursor) selectCell(cursor.r, cursor.c, false);
    else highlight();
    focusInput();
  });
  document.getElementById("check").addEventListener("click", doCheck);
  document.getElementById("hint-btn").addEventListener("click", giveHint);
  if (showWordBtn) showWordBtn.addEventListener("click", showWord);
  document.getElementById("reset").addEventListener("click", reset);

  buildGrid();
  buildWordBank();
  buildClues();
  load();
  paintLetters();
  checkAll(true);
  if (Object.keys(solved).length === PLACES.length) alreadyCelebrated = true;
  updateScore();
  highlight();
})();
