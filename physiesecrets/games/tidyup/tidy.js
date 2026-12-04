/* Tidy Up with Sophie — drag (or tap) each thing to where it belongs, then clean up. */
(function () {
  "use strict";

  var ART = window.TidyArt;
  var FX = window.PhysieFX || null;
  var STORE = "sapphire-physie-tidy";

  /* Coordinates are fractions of the square scene. Items: cx/cy centre, w width, r rotation (deg).
     Containers: x/y top-left, w width (h from art, or given for hotspots). */
  var LEVELS = [
    {
      id: "desk",
      tab: "Desk",
      title: "Sophie’s desk",
      bg: "bg-desk",
      bgAlt: "Sophie’s study desk under a wall shelf, next to a window with pink curtains.",
      intro: "Help me tidy my desk so I can write in my diary!",
      containers: [
        { id: "shelf", name: "the wall shelf", x: 0.2, y: 0.03, w: 0.67, h: 0.2 },
        { id: "case", name: "the pencil case", art: "pencilCase", x: 0.2, y: 0.435, w: 0.2 },
        { id: "cup", name: "the pen cup", art: "penCup", x: 0.47, y: 0.395, w: 0.075 },
        { id: "tin", name: "the sticker tin", art: "stickerTin", x: 0.7, y: 0.44, w: 0.11 },
        { id: "basket", name: "the squishy basket", art: "basket", x: 0.22, y: 0.8, w: 0.17 },
        { id: "bin", name: "the bin", art: "bin", x: 0.72, y: 0.775, w: 0.1 }
      ],
      items: [
        { id: "pencil-red", name: "red pencil", art: "pencilRed", cx: 0.33, cy: 0.665, w: 0.026, r: 72, to: "case" },
        { id: "pencil-blue", name: "blue pencil", art: "pencilBlue", cx: 0.76, cy: 0.575, w: 0.026, r: -70, to: "case" },
        { id: "texta-pink", name: "pink texta", art: "textaPink", cx: 0.7, cy: 0.665, w: 0.03, r: 104, to: "case" },
        { id: "texta-green", name: "green texta", art: "textaGreen", cx: 0.17, cy: 0.665, w: 0.03, r: 75, to: "case" },
        { id: "eraser", name: "eraser", art: "eraser", cx: 0.58, cy: 0.67, w: 0.06, r: 14, to: "case" },
        { id: "pom-pen", name: "pink pom-pom pen", art: "pomPen", cx: 0.62, cy: 0.585, w: 0.055, r: -24, to: "cup", home: { cx: 0.493, cy: 0.37, r: -10, z: 1 } },
        { id: "gel-pen", name: "glitter gel pen", art: "gelPen", cx: 0.46, cy: 0.575, w: 0.026, r: 80, to: "cup", home: { cx: 0.515, cy: 0.38, r: 6, z: 1 } },
        { id: "ruler", name: "ruler", art: "ruler", cx: 0.62, cy: 0.475, w: 0.034, r: 80, to: "cup", home: { cx: 0.53, cy: 0.375, r: 14, z: 1 } },
        { id: "paper", name: "scrunched-up paper", art: "paper", cx: 0.47, cy: 0.665, w: 0.07, r: 0, to: "bin" },
        { id: "apple", name: "apple core", art: "apple", cx: 0.6, cy: 0.88, w: 0.05, r: -70, to: "bin" },
        { id: "stickers", name: "sheet of stickers", art: "stickers", cx: 0.13, cy: 0.57, w: 0.07, r: -14, to: "tin" },
        { id: "squishy-berry", name: "strawberry squishy", art: "squishyBerry", cx: 0.5, cy: 0.88, w: 0.075, r: 10, to: "basket" },
        { id: "squishy-cat", name: "kitty squishy", art: "squishyCat", cx: 0.845, cy: 0.5, w: 0.075, r: -8, to: "basket" },
        { id: "book-blue", name: "blue book", art: "bookBlue", cx: 0.29, cy: 0.575, w: 0.085, r: -76, to: "shelf", home: { cx: 0.63, cy: 0.128, w: 0.07, r: 0 } },
        { id: "book-pink", name: "pink book", art: "bookPink", cx: 0.1, cy: 0.88, w: 0.085, r: 24, to: "shelf", home: { cx: 0.7, cy: 0.128, w: 0.07, r: 0 } }
      ],
      finish: {
        type: "scrub",
        tool: "cloth", toolName: "cloth", toolW: 0.12, rest: { cx: 0.88, cy: 0.9 },
        prompt: "Everything’s put away! Now wipe my desk clean with the cloth.",
        meter: "Clean",
        smudges: [
          { art: "crumbs", cx: 0.3, cy: 0.56, w: 0.1, name: "crumbs" },
          { art: "ring", cx: 0.58, cy: 0.6, w: 0.09, name: "juice ring" },
          { art: "scribble", cx: 0.76, cy: 0.62, w: 0.11, name: "texta marks" },
          { art: "glitter", cx: 0.43, cy: 0.5, w: 0.09, name: "glitter" },
          { art: "crumbs", cx: 0.17, cy: 0.66, w: 0.09, name: "more crumbs" },
          { art: "sticky", cx: 0.66, cy: 0.5, w: 0.08, name: "sticky spot" }
        ]
      },
      reward: { art: "diary", cx: 0.5, cy: 0.565, w: 0.15, r: -6, name: "Sophie’s diary" },
      done: "Sparkly clean! Now I can write in my diary. Thank you!"
    },
    {
      id: "bedroom",
      tab: "Bedroom",
      title: "Sophie’s bedroom",
      bg: "bg-bedroom",
      bgAlt: "Sophie’s bedroom with an open wardrobe, wall hooks and a bed with a purple quilt.",
      intro: "Help me tidy my bedroom so there’s space for all my Physie things!",
      containers: [
        { id: "wardrobe", name: "the wardrobe", x: 0.09, y: 0.12, w: 0.22, h: 0.36 },
        { id: "shelf", name: "the wall shelf", x: 0.4, y: 0.03, w: 0.29, h: 0.14 },
        { id: "hooks", name: "the wall hooks", x: 0.4, y: 0.17, w: 0.29, h: 0.18 },
        { id: "hairbox", name: "the hair box", art: "hairBox", x: 0.135, y: 0.405, w: 0.13 },
        { id: "laundry", name: "the laundry basket", art: "laundry", x: 0.83, y: 0.76, w: 0.14 }
      ],
      items: [
        { id: "leo-purple", name: "purple leotard", art: "leoPurple", cx: 0.46, cy: 0.8, w: 0.085, r: -64, to: "wardrobe", home: { cx: 0.14, cy: 0.272, w: 0.075, r: 0 } },
        { id: "leo-sparkle", name: "sparkly competition leotard", art: "leoSparkle", cx: 0.8, cy: 0.56, w: 0.085, r: 24, to: "wardrobe", home: { cx: 0.2, cy: 0.272, w: 0.075, r: 0 } },
        { id: "jacket", name: "warm-up jacket", art: "jacket", cx: 0.16, cy: 0.72, w: 0.11, r: 14, to: "wardrobe", home: { cx: 0.262, cy: 0.268, w: 0.085, r: 0 } },
        { id: "dance-bag", name: "Physie bag", art: "danceBag", cx: 0.32, cy: 0.88, w: 0.14, r: -8, to: "hooks", home: { cx: 0.467, cy: 0.262, w: 0.1, r: 0 } },
        { id: "rosette", name: "first-place ribbon", art: "rosette", cx: 0.62, cy: 0.62, w: 0.06, r: 60, to: "hooks", home: { cx: 0.54, cy: 0.27, w: 0.05, r: 0 } },
        { id: "medal", name: "medal", art: "medal", cx: 0.93, cy: 0.66, w: 0.05, r: -40, to: "hooks", home: { cx: 0.614, cy: 0.27, w: 0.045, r: 0 } },
        { id: "bottle", name: "drink bottle", art: "bottle", cx: 0.7, cy: 0.9, w: 0.04, r: 80, to: "shelf", home: { cx: 0.445, cy: 0.12, w: 0.034, r: 0 } },
        { id: "book-1", name: "blue book", art: "bookBlue", cx: 0.66, cy: 0.74, w: 0.075, r: -20, to: "shelf", home: { cx: 0.6, cy: 0.128, w: 0.058, r: 0 } },
        { id: "book-2", name: "pink book", art: "bookPink", cx: 0.08, cy: 0.9, w: 0.075, r: 30, to: "shelf", home: { cx: 0.648, cy: 0.128, w: 0.058, r: 0 } },
        { id: "bow-purple", name: "purple bow", art: "bowPurple", cx: 0.38, cy: 0.68, w: 0.08, r: -14, to: "hairbox" },
        { id: "bow-pink", name: "pink bow", art: "bowPink", cx: 0.62, cy: 0.95, w: 0.08, r: 18, to: "hairbox" },
        { id: "scrunchie", name: "blue scrunchie", art: "scrunchieBlue", cx: 0.24, cy: 0.62, w: 0.06, r: 0, to: "hairbox" },
        { id: "hair-ties", name: "hair ties", art: "hairTies", cx: 0.6, cy: 0.82, w: 0.07, r: 12, to: "hairbox" },
        { id: "socks", name: "socks", art: "socks", cx: 0.47, cy: 0.94, w: 0.075, r: -18, to: "laundry" },
        { id: "towel", name: "towel", art: "towel", cx: 0.31, cy: 0.75, w: 0.09, r: 6, to: "laundry" }
      ],
      finish: {
        type: "scrub",
        tool: "broom", toolName: "broom", toolW: 0.08, rest: { cx: 0.7, cy: 0.72 },
        prompt: "Now sweep up the dust bunnies with the broom!",
        meter: "Swept",
        smudges: [
          { art: "dust", cx: 0.2, cy: 0.66, w: 0.1, name: "dust bunny" },
          { art: "bits", cx: 0.4, cy: 0.88, w: 0.1, name: "paper bits" },
          { art: "dust", cx: 0.56, cy: 0.74, w: 0.09, name: "dust bunny" },
          { art: "glitter", cx: 0.7, cy: 0.88, w: 0.1, name: "glitter" },
          { art: "dust", cx: 0.12, cy: 0.88, w: 0.09, name: "dust bunny" },
          { art: "bits", cx: 0.66, cy: 0.62, w: 0.08, name: "paper bits" }
        ]
      },
      reward: { art: "trophy", cx: 0.5, cy: 0.69, w: 0.11, r: 0, name: "Sophie’s Physie trophy" },
      done: "My room is so tidy! Now there’s space for all my Physie things."
    },
    {
      id: "bag",
      tab: "Physie bag",
      title: "Pack the Physie bag",
      bg: "bg-hall",
      bgAlt: "A hallway with a wooden bench, a round mirror and the front door.",
      intro: "Help me pack my Physie bag! Toys stay home in the toy box.",
      containers: [
        { id: "bag", name: "the Physie bag", art: "bagOpen", x: 0.08, y: 0.37, w: 0.36 },
        { id: "toys", name: "the toy box", art: "toyBox", x: 0.75, y: 0.69, w: 0.2 }
      ],
      items: [
        { id: "leo", name: "purple leotard", art: "leoPurple", cx: 0.58, cy: 0.46, w: 0.085, r: 18, to: "bag" },
        { id: "bow", name: "purple bow", art: "bowPurple", cx: 0.68, cy: 0.535, w: 0.08, r: -12, to: "bag" },
        { id: "scrunchie", name: "pink scrunchie", art: "scrunchiePink", cx: 0.2, cy: 0.76, w: 0.06, r: 0, to: "bag" },
        { id: "brush", name: "hairbrush", art: "hairbrush", cx: 0.36, cy: 0.8, w: 0.045, r: 64, to: "bag" },
        { id: "bottle", name: "drink bottle", art: "bottle", cx: 0.5, cy: 0.86, w: 0.04, r: -76, to: "bag" },
        { id: "snack", name: "snack box", art: "snackBox", cx: 0.62, cy: 0.76, w: 0.085, r: 8, to: "bag" },
        { id: "towel", name: "towel", art: "towel", cx: 0.08, cy: 0.9, w: 0.09, r: -10, to: "bag" },
        { id: "hair-ties", name: "hair ties", art: "hairTies", cx: 0.66, cy: 0.92, w: 0.07, r: 10, to: "bag" },
        { id: "teddy", name: "teddy bear", art: "teddy", cx: 0.47, cy: 0.5, w: 0.075, r: -6, to: "toys" },
        { id: "slime", name: "slime jar", art: "slime", cx: 0.26, cy: 0.9, w: 0.05, r: 16, to: "toys" },
        { id: "ball", name: "ball", art: "ball", cx: 0.8, cy: 0.6, w: 0.06, r: 0, to: "toys" },
        { id: "squishy", name: "kitty squishy", art: "squishyCat", cx: 0.4, cy: 0.66, w: 0.07, r: 12, to: "toys" }
      ],
      finish: {
        type: "zip",
        prompt: "All packed! Now zip up my bag.",
        track: { x1: 0.12, x2: 0.4, y: 0.4 }
      },
      reward: { art: "starBadge", cx: 0.6, cy: 0.3, w: 0.13, r: 0, name: "Ready star" },
      done: "My Physie bag is packed and ready to go. Thank you!"
    }
  ];

  var SCALE = 1.25; /* loose things are drawn a bit bigger so small fingers can grab them */
  var CHEERS = ["Great job!", "Yay, thank you!", "So much tidier!", "You’re a tidy superstar!", "Wow, nice one!", "Keep going!"];

  /* ---------- elements ---------- */
  var stage = document.getElementById("tidy-stage");
  var layer = document.getElementById("tidy-layer");
  var bgPic = document.getElementById("tidy-bg");
  var bubble = document.getElementById("tidy-bubble");
  var countEl = document.getElementById("tidy-count");
  var meterWrap = document.getElementById("tidy-meter");
  var meterBar = document.getElementById("tidy-meter-bar");
  var meterLabel = document.getElementById("tidy-meter-label");
  var tabsEl = document.getElementById("tidy-levels");
  var hintBtn = document.getElementById("tidy-hint");
  var restartBtn = document.getElementById("tidy-restart");
  var doneEl = document.getElementById("tidy-done");
  var doneMsg = document.getElementById("tidy-done-msg");
  var nextBtn = document.getElementById("tidy-next");
  var againBtn = document.getElementById("tidy-again");
  var liveEl = document.getElementById("tidy-live");

  var level = null, items = [], containers = {}, phase = "tidy", tidied = 0, selected = null;
  var smudges = [], tool = null, zip = null, finishBusy = false;

  function rm() { return FX ? FX.reducedMotion() : !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }

  /* ---------- sound (soft local blips, respects the shared toggle) ---------- */
  var actx = null;
  function soundOn() { return FX ? FX.isEnabled() : true; }
  function ac() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!actx) { try { actx = new AC(); } catch (e) { return null; } }
    if (actx.state === "suspended") actx.resume().catch(function () {});
    return actx;
  }
  function blip(f1, f2, dur, type, vol, delay) {
    if (!soundOn()) return;
    var c = ac(); if (!c) return;
    var t = c.currentTime + (delay || 0);
    var o = c.createOscillator(), gn = c.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    gn.gain.setValueAtTime(0.0001, t);
    gn.gain.linearRampToValueAtTime(vol || 0.08, t + 0.012);
    gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(gn); gn.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.03);
  }
  var sfx = {
    pick: function () { blip(520, 700, 0.09, "sine", 0.05); },
    pop: function () { blip(380, 980, 0.12, "sine", 0.09); blip(1200, 1500, 0.08, "triangle", 0.04, 0.07); },
    miss: function () { if (FX) FX.onMiss(); else blip(330, 250, 0.2, "sine", 0.05); },
    swish: function () { blip(900 + Math.random() * 300, 500, 0.07, "triangle", 0.018); },
    sparkle: function () { [1318, 1568, 2093].forEach(function (f, i) { blip(f, f * 1.01, 0.18, "triangle", 0.04, i * 0.06); }); },
    zip: function () { blip(220 + Math.random() * 60, 320, 0.04, "square", 0.015); }
  };

  /* ---------- storage ---------- */
  function loadDone() { try { return JSON.parse(localStorage.getItem(STORE) || "{}") || {}; } catch (e) { return {}; } }
  function saveDone(id) { var d = loadDone(); d[id] = 1; try { localStorage.setItem(STORE, JSON.stringify(d)); } catch (e) {} }

  /* ---------- helpers ---------- */
  function pct(v) { return (v * 100).toFixed(3) + "%"; }
  function ratio(art) { var a = ART.sprites[art]; return a[1] / a[0]; }
  function say(text) {
    bubble.textContent = text;
    if (!rm()) { bubble.classList.remove("is-new"); void bubble.offsetWidth; bubble.classList.add("is-new"); }
  }
  function announce(text) { liveEl.textContent = ""; window.setTimeout(function () { liveEl.textContent = text; }, 30); }
  function stageRect() { return stage.getBoundingClientRect(); }
  function setItemPos(it, cx, cy, w, r) {
    it.cx = cx; it.cy = cy; if (w != null) it.w = w; if (r != null) it.r = r;
    var el = it.el;
    el.style.left = pct(it.cx); el.style.top = pct(it.cy);
    el.style.width = pct(it.w); el.style.height = pct(it.w * it.ratio);
    el.style.transform = "translate(-50%, -50%) rotate(" + it.r + "deg)";
  }
  function updateCount() {
    countEl.textContent = tidied + "/" + items.length;
    countEl.setAttribute("aria-label", tidied + " of " + items.length + " things tidied");
  }

  /* ---------- tabs ---------- */
  function renderTabs() {
    var done = loadDone();
    tabsEl.innerHTML = "";
    LEVELS.forEach(function (lv, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tidy-tab" + (level && level.id === lv.id ? " is-active" : "") + (done[lv.id] ? " is-done" : "");
      b.setAttribute("data-level", lv.id);
      if (level && level.id === lv.id) b.setAttribute("aria-current", "true");
      b.innerHTML = '<span class="tidy-tab-num" aria-hidden="true">' + (done[lv.id] ? "✓" : (i + 1)) + "</span><span>" + lv.tab + "</span>" +
        (done[lv.id] ? '<span class="sr-only"> (done)</span>' : "");
      b.addEventListener("click", function () { startLevel(lv.id); });
      tabsEl.appendChild(b);
    });
  }

  /* ---------- build a level ---------- */
  function startLevel(id) {
    level = LEVELS.filter(function (l) { return l.id === id; })[0] || LEVELS[0];
    phase = "tidy"; tidied = 0; selected = null; smudges = []; tool = null; zip = null; finishBusy = false;
    layer.innerHTML = "";
    containers = {};
    stage.className = "tidy-stage level-" + level.id;
    doneEl.hidden = true;
    meterWrap.hidden = true;
    hintBtn.hidden = false;
    bgPic.querySelector("source").srcset = level.bg + ".webp?v=1";
    var img = bgPic.querySelector("img");
    img.src = level.bg + ".jpg?v=1";
    img.alt = level.bgAlt;
    document.getElementById("tidy-room").textContent = level.title;

    level.containers.forEach(function (c) {
      var el = document.createElement("button");
      el.type = "button";
      el.className = "tidy-box" + (c.art ? " has-art" : " is-hotspot");
      el.setAttribute("data-box", c.id);
      el.setAttribute("aria-label", "Put it in " + c.name);
      var h = c.h != null ? c.h : c.w * ratio(c.art);
      el.style.left = pct(c.x); el.style.top = pct(c.y); el.style.width = pct(c.w); el.style.height = pct(h);
      if (c.art) el.innerHTML = ART.svg(ART.sprites[c.art]);
      el.addEventListener("click", function () { if (Date.now() - suppressBoxClick > 700) onBoxActivate(c.id); });
      layer.appendChild(el);
      containers[c.id] = { def: c, el: el, x: c.x, y: c.y, w: c.w, h: h };
    });

    items = level.items.map(function (d, i) {
      var el = document.createElement("button");
      el.type = "button";
      el.className = "tidy-item";
      el.setAttribute("data-item", d.id);
      el.setAttribute("data-to", d.to);
      el.setAttribute("aria-label", d.name);
      el.innerHTML = ART.svg(ART.sprites[d.art]);
      el.style.zIndex = String(10 + i);
      layer.appendChild(el);
      var it = { def: d, el: el, ratio: ratio(d.art), done: false, z: 10 + i };
      if (d.w * SCALE < 0.045) el.classList.add("is-thin");
      setItemPos(it, d.cx, d.cy, d.w * SCALE, d.r);
      bindItem(it);
      return it;
    });

    updateCount();
    renderTabs();
    say(level.intro);
  }

  /* ---------- dragging + tapping ---------- */
  var drag = null;
  function bindItem(it) {
    it.el._tidy = it;
    it.el.addEventListener("click", function (e) {
      if (isKeyClick(e) && !it.done && phase === "tidy") toggleSelect(it); // keyboard
    });
  }
  /* Work out what is really under the finger. Phones "snap" touches to nearby buttons, which picks the
     wrong thing when toys overlap, so we look at the exact point ourselves. */
  function whatsAt(x, y) {
    var list = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [document.elementFromPoint(x, y)];
    var item = null, box = null;
    for (var i = 0; i < list.length; i++) {
      var n = list[i];
      if (!n || !n.classList) continue;
      if (!item && n.classList.contains("tidy-item") && n._tidy && !n._tidy.done) item = n._tidy;
      if (!box && n.classList.contains("tidy-box")) box = n.getAttribute("data-box");
    }
    return { item: item, box: box };
  }
  function tidyDown(e) {
    if (phase !== "tidy" || drag) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    var hit = whatsAt(e.clientX, e.clientY);
    var sr = stageRect();
    if (!hit.item) {
      if (hit.box) { e.preventDefault(); drag = { box: hit.box, id: e.pointerId, sx: e.clientX, sy: e.clientY, sr: sr }; }
      return;
    }
    e.preventDefault();
    var it = hit.item, el = it.el;
    drag = { it: it, id: e.pointerId, sx: e.clientX, sy: e.clientY, moved: false, sr: sr, ox: it.cx, oy: it.cy };
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    el.classList.add("is-lifted");
    el.style.zIndex = "60";
    el.style.transition = "none";
  }
  function tidyMove(e) {
    if (!drag || !drag.it || e.pointerId !== drag.id) return;
    var it = drag.it, el = it.el;
    var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 6) {
      drag.moved = true;
      clearSelected();
      el.classList.add("is-dragging");
      stage.classList.add("is-dragging");
      sfx.pick();
    }
    if (drag.moved) {
      el.style.transform = "translate(" + dx + "px," + dy + "px) translate(-50%, -50%) rotate(" + (it.r * 0.4) + "deg) scale(1.15)";
      highlightOver(toFrac(e.clientX, e.clientY, drag.sr));
    }
  }
  function tidyUp(e, cancelled) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null;
    if (d.box) { // tapped a place to put things
      if (!cancelled && Math.abs(e.clientX - d.sx) + Math.abs(e.clientY - d.sy) < 12) { suppressBoxClick = Date.now(); onBoxActivate(d.box); }
      return;
    }
    var it = d.it, el = it.el;
    el.classList.remove("is-lifted", "is-dragging");
    stage.classList.remove("is-dragging");
    highlightOver(null);
    el.style.transition = "";
    if (!d.moved && !cancelled && Math.abs(e.clientX - d.sx) + Math.abs(e.clientY - d.sy) > 10) d.moved = true; // no move events arrived
    if (!d.moved) {
      el.style.zIndex = String(it.z);
      setItemPos(it, it.cx, it.cy);
      if (!cancelled) {
        suppressBoxClick = Date.now();
        // Something else is picked up and this tap landed on its home: treat it as tapping the home.
        if (selected && selected !== it) {
          var tp = toFrac(e.clientX, e.clientY, d.sr);
          var under = boxAt(tp.x, tp.y, selected.def.to);
          if (under && under === selected.def.to) { onBoxActivate(under); return; }
        }
        toggleSelect(it);
      }
      return;
    }
    var dx = e.clientX - d.sx, dy = e.clientY - d.sy;
    var ncx = clamp(d.ox + dx / d.sr.width, 0.03, 0.97), ncy = clamp(d.oy + dy / d.sr.height, 0.03, 0.97);
    el.style.transition = "none";
    setItemPos(it, ncx, ncy);
    void el.offsetWidth;
    el.style.transition = "";
    var box = cancelled ? null : boxAt(ncx, ncy, it.def.to);
    if (box && box === it.def.to) { putAway(it); }
    else if (box) { bounce(it, d.ox, d.oy, box); }
    else { it.z = 40 + tidied; el.style.zIndex = String(it.z); }
  }
  var suppressBoxClick = 0;
  var lastPointer = 0;
  document.addEventListener("pointerup", function () { lastPointer = Date.now(); }, true);
  /* a click that came from a keyboard (Enter/Space), not from a finger or mouse we already handled */
  var lastKey = 0;
  document.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") lastKey = Date.now(); }, true);
  function isKeyClick(e) { return e.detail === 0 && (Date.now() - lastKey < 800 || Date.now() - lastPointer > 600); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function toFrac(x, y, r) { r = r || stageRect(); return { x: (x - r.left) / r.width, y: (y - r.top) / r.height }; }
  function boxAt(x, y, prefer) {
    var best = null, bestArea = 9;
    var pad = 0.025;
    Object.keys(containers).forEach(function (id) {
      var c = containers[id];
      var p = id === prefer ? pad + 0.03 : pad; // a little magnet for the right place
      if (x >= c.x - p && x <= c.x + c.w + p && y >= c.y - p && y <= c.y + c.h + p) {
        var area = c.w * c.h - (id === prefer ? 0.5 : 0);
        if (area < bestArea) { bestArea = area; best = id; }
      }
    });
    return best;
  }
  function highlightOver(p) {
    var id = p ? boxAt(p.x, p.y, drag && drag.it.def.to) : null;
    Object.keys(containers).forEach(function (k) { containers[k].el.classList.toggle("is-over", k === id); });
  }
  function toggleSelect(it) {
    if (selected === it) { clearSelected(); say("Pick something to tidy."); return; }
    clearSelected();
    selected = it;
    it.el.classList.add("is-selected");
    it.el.setAttribute("aria-pressed", "true");
    stage.classList.add("has-selection");
    sfx.pick();
    say("Where does the " + it.def.name + " go? Tap the right spot.");
  }
  function clearSelected() {
    if (!selected) return;
    selected.el.classList.remove("is-selected");
    selected.el.removeAttribute("aria-pressed");
    selected = null;
    stage.classList.remove("has-selection");
  }
  function onBoxActivate(id) {
    if (phase !== "tidy") return;
    if (!selected) {
      var c = containers[id];
      if (FX) FX.popEl(c.el);
      say("Pick up something first, then tap " + c.def.name + ".");
      return;
    }
    var it = selected;
    clearSelected();
    if (it.def.to === id) putAway(it);
    else bounce(it, it.cx, it.cy, id);
  }

  function bounce(it, ox, oy, boxId) {
    sfx.miss();
    var el = it.el;
    el.style.zIndex = String(it.z);
    setItemPos(it, ox, oy);
    if (!rm()) { el.classList.remove("is-wobble"); void el.offsetWidth; el.classList.add("is-wobble"); }
    var c = containers[boxId];
    say("Hmm, the " + it.def.name + " doesn’t go in " + c.def.name + ". Try somewhere else!");
    announce("Not there. Try somewhere else.");
  }

  function putAway(it) {
    it.done = true;
    tidied++;
    var el = it.el, d = it.def, c = containers[d.to];
    el.classList.add("is-done");
    el.setAttribute("tabindex", "-1");
    el.setAttribute("aria-label", d.name + " (tidied)");
    sfx.pop();
    if (d.home) {
      it.z = d.home.z != null ? d.home.z : 8;
      el.style.zIndex = String(it.z);
      setItemPos(it, d.home.cx, d.home.cy, d.home.w != null ? d.home.w : d.w, d.home.r);
      el.classList.add("is-home");
    } else {
      el.style.zIndex = "30";
      setItemPos(it, c.x + c.w / 2, c.y + c.h * 0.45, it.w * 0.6, 0);
      el.classList.add("is-gone");
    }
    if (FX) { FX.popEl(c.el); FX.sparkle(c.el); }
    updateCount();
    var left = items.length - tidied;
    announce(d.name + " put away. " + (left ? left + " to go." : "All tidied!"));
    if (!left) { window.setTimeout(startFinish, rm() ? 50 : 450); }
    else if (left === 1) say("Just one more thing to tidy!");
    else if (tidied % 3 === 0 || left <= 3) say(CHEERS[(tidied / 3 | 0) % CHEERS.length] + " " + left + " to go.");
    else say("Into " + c.def.name + "! " + left + " to go.");
  }

  /* ---------- hint ---------- */
  hintBtn.addEventListener("click", function () {
    if (phase === "tidy") {
      var it = selected || items.filter(function (i) { return !i.done; })[0];
      if (!it) return;
      var c = containers[it.def.to];
      flash(it.el); flash(c.el);
      say("The " + it.def.name + " goes in " + c.def.name + ".");
    } else if (phase === "scrub") {
      var s = smudges.filter(function (m) { return m.dirt > 0.02; })[0];
      if (s) flash(s.el);
      say(level.finish.prompt);
    } else if (phase === "zip" && zip) {
      flash(zip.tab);
      say(level.finish.prompt);
    }
  });
  function flash(el) {
    el.classList.remove("is-hint"); void el.offsetWidth; el.classList.add("is-hint");
    window.setTimeout(function () { el.classList.remove("is-hint"); }, 1800);
  }

  /* ---------- finish step ---------- */
  function startFinish() {
    var f = level.finish;
    say(f.prompt);
    announce(f.prompt);
    if (f.type === "scrub") startScrub(f); else startZip(f);
  }

  function setMeter(v, label) {
    var p = Math.round(v * 100);
    meterBar.style.width = p + "%";
    meterLabel.textContent = label + " " + p + "%";
    meterWrap.setAttribute("aria-valuenow", String(p));
  }

  function startScrub(f) {
    phase = "scrub";
    stage.classList.add("is-scrub");
    meterWrap.hidden = false;
    setMeter(0, f.meter);
    smudges = f.smudges.map(function (s, i) {
      var a = ART.smudges[s.art];
      var el = document.createElement("button");
      el.type = "button";
      el.className = "tidy-smudge";
      el.setAttribute("data-smudge", String(i));
      el.setAttribute("aria-label", "Clean the " + s.name);
      el.innerHTML = ART.svg(a);
      var h = s.w * a[1] / a[0];
      el.style.left = pct(s.cx - s.w / 2); el.style.top = pct(s.cy - h / 2); el.style.width = pct(s.w); el.style.height = pct(h);
      layer.appendChild(el);
      var m = { def: s, el: el, dirt: 1, rad: Math.max(s.w, h) / 2 };
      el.addEventListener("click", function (e) { if (isKeyClick(e)) scrubAmount(m, 0.34); });
      if (!rm()) { el.style.opacity = "0"; window.setTimeout(function () { el.style.opacity = ""; }, 60 + i * 70); }
      return m;
    });
    var t = document.createElement("div");
    t.className = "tidy-tool tool-" + f.tool + " is-resting";
    t.setAttribute("aria-hidden", "true");
    t.innerHTML = ART.svg(ART.sprites[f.tool]);
    var tr = ratio(f.tool);
    t.style.width = pct(f.toolW); t.style.height = pct(f.toolW * tr);
    t.style.left = pct(f.rest.cx); t.style.top = pct(f.rest.cy);
    layer.appendChild(t);
    tool = { el: t, f: f, active: false, last: null };
  }

  function scrubAmount(m, amt) {
    if (m.dirt <= 0) return;
    m.dirt = Math.max(0, m.dirt - amt);
    m.el.style.opacity = String(Math.max(0, m.dirt));
    if (m.dirt <= 0.02) {
      m.dirt = 0;
      m.el.style.opacity = "0";
      m.el.classList.add("is-clean");
      m.el.setAttribute("tabindex", "-1");
      if (FX) FX.sparkle(m.el);
      sfx.sparkle();
    }
    var total = smudges.reduce(function (s, x) { return s + x.dirt; }, 0);
    var clean = 1 - total / smudges.length;
    setMeter(clean, level.finish.meter);
    if (clean >= 0.999 && !finishBusy) { finishBusy = true; window.setTimeout(finishLevel, rm() ? 50 : 350); }
  }

  var swishT = 0;
  function scrubMove(p) {
    if (!tool) return;
    tool.el.style.left = pct(p.x); tool.el.style.top = pct(p.y);
    if (tool.last) {
      var dx = p.x - tool.last.x, dy = p.y - tool.last.y;
      var seg = Math.sqrt(dx * dx + dy * dy);
      if (seg > 0) {
        var reach = tool.f.toolW * 0.55;
        var hit = false;
        smudges.forEach(function (m) {
          if (m.dirt <= 0) return;
          var ddx = p.x - m.def.cx, ddy = p.y - m.def.cy;
          if (Math.sqrt(ddx * ddx + ddy * ddy) < m.rad + reach) { scrubAmount(m, seg / (m.rad * 5)); hit = true; }
        });
        var now = Date.now();
        if (hit && now - swishT > 90) { swishT = now; sfx.swish(); }
      }
    }
    tool.last = p;
  }

  stage.addEventListener("pointerdown", function (e) {
    if (phase === "tidy") { tidyDown(e); return; }
    if (phase === "scrub" && tool) {
      e.preventDefault();
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      tool.active = true; tool.pid = e.pointerId; tool.last = null;
      tool.el.classList.remove("is-resting"); tool.el.classList.add("is-active");
      scrubMove(toFrac(e.clientX, e.clientY));
    } else if (phase === "zip" && zip && (e.target === zip.tab || zip.tab.contains(e.target) || zip.trackEl.contains(e.target))) {
      e.preventDefault();
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      zip.active = true; zip.pid = e.pointerId;
      zipTo(toFrac(e.clientX, e.clientY).x);
    }
  });
  stage.addEventListener("pointermove", function (e) {
    if (phase === "tidy") { tidyMove(e); return; }
    if (phase === "scrub" && tool && tool.active && e.pointerId === tool.pid) scrubMove(toFrac(e.clientX, e.clientY));
    else if (phase === "zip" && zip && zip.active && e.pointerId === zip.pid) zipTo(toFrac(e.clientX, e.clientY).x);
  });
  function stageUp(e) {
    if (drag) { tidyUp(e, e.type === "pointercancel"); return; }
    if (tool && tool.active && e.pointerId === tool.pid) { tool.active = false; tool.el.classList.remove("is-active"); }
    if (zip && zip.active && e.pointerId === zip.pid) zip.active = false;
  }
  stage.addEventListener("pointerup", stageUp);
  stage.addEventListener("pointercancel", stageUp);

  function startZip(f) {
    phase = "zip";
    meterWrap.hidden = false;
    setMeter(0, "Zipped");
    var tr = f.track;
    var track = document.createElement("div");
    track.className = "tidy-zip-track";
    track.style.left = pct(tr.x1); track.style.top = pct(tr.y); track.style.width = pct(tr.x2 - tr.x1);
    var fill = document.createElement("div");
    fill.className = "tidy-zip-fill";
    track.appendChild(fill);
    var tab = document.createElement("button");
    tab.type = "button";
    tab.className = "tidy-zip-tab";
    tab.setAttribute("aria-label", "Zip up the bag");
    tab.style.left = pct(tr.x1); tab.style.top = pct(tr.y);
    layer.appendChild(track);
    layer.appendChild(tab);
    tab.addEventListener("click", function (e) { if (isKeyClick(e)) zipTo(zip.x + (tr.x2 - tr.x1) * 0.34); });
    zip = { tab: tab, trackEl: track, fill: fill, x: tr.x1, f: f, active: false };
  }
  function zipTo(x) {
    var tr = zip.f.track;
    x = clamp(x, tr.x1, tr.x2);
    if (x < zip.x) return; // zips only go one way
    if (x - zip.x > 0.01) sfx.zip();
    zip.x = x;
    zip.tab.style.left = pct(x);
    var p = (x - tr.x1) / (tr.x2 - tr.x1);
    zip.fill.style.width = (p * 100) + "%";
    setMeter(p, "Zipped");
    if (p >= 0.97 && !finishBusy) {
      finishBusy = true;
      zip.tab.remove(); zip.trackEl.remove();
      var bag = containers.bag;
      bag.el.innerHTML = ART.svg(ART.sprites.bagZipped);
      if (FX) { FX.popEl(bag.el); FX.sparkle(bag.el); }
      window.setTimeout(finishLevel, rm() ? 50 : 300);
    }
  }

  function finishLevel() {
    phase = "done";
    hintBtn.hidden = true;
    if (tool) { tool.el.remove(); tool = null; }
    stage.classList.remove("is-scrub");
    var r = level.reward;
    var el = document.createElement("div");
    el.className = "tidy-reward";
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", r.name);
    el.setAttribute("data-reward", level.id);
    el.innerHTML = ART.svg(ART.sprites[r.art]) + '<span class="tidy-glow" aria-hidden="true"></span>';
    var h = r.w * ratio(r.art);
    el.style.left = pct(r.cx); el.style.top = pct(r.cy); el.style.width = pct(r.w); el.style.height = pct(h);
    el.style.setProperty("--r", r.r + "deg");
    layer.appendChild(el);
    if (FX) { FX.sparkle(el); window.setTimeout(function () { FX.sparkle(el); }, 250); FX.celebrate(); }
    sfx.sparkle();
    saveDone(level.id);
    renderTabs();
    say(level.done);
    doneMsg.textContent = level.done;
    var idx = LEVELS.indexOf(level);
    var next = LEVELS[idx + 1];
    var done = loadDone();
    var nextUndone = LEVELS.filter(function (l) { return !done[l.id]; })[0];
    var target = next || nextUndone;
    if (target) { nextBtn.hidden = false; nextBtn.textContent = "Next: " + target.title; nextBtn.setAttribute("data-next", target.id); }
    else { nextBtn.hidden = true; }
    doneEl.hidden = false;
    announce(level.done);
  }

  nextBtn.addEventListener("click", function () { startLevel(nextBtn.getAttribute("data-next")); scrollToStage(); });
  againBtn.addEventListener("click", function () { startLevel(level.id); scrollToStage(); });
  restartBtn.addEventListener("click", function () { startLevel(level.id); });
  function scrollToStage() {
    var top = document.getElementById("tidy-top");
    if (top && top.scrollIntoView) top.scrollIntoView({ behavior: rm() ? "auto" : "smooth", block: "start" });
  }

  /* start on the first room not yet done (or ?room=) */
  var q = (location.search.match(/[?&]room=([a-z]+)/) || [])[1];
  var doneMap = loadDone();
  var first = LEVELS.filter(function (l) { return !doneMap[l.id]; })[0] || LEVELS[0];
  startLevel(q && LEVELS.some(function (l) { return l.id === q; }) ? q : first.id);
})();
