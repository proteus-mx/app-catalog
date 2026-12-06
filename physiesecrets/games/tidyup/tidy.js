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
      intro: "Help me tidy my desk so I can write in my diary! Can you charge my iPad, water my plant and put my shoes together too?",
      containers: [
        { id: "shelf", name: "the wall shelf", x: 0.52, y: 0.03, w: 0.35, h: 0.2 },
        { id: "squish", name: "the squishies box", art: "squishyBox", x: 0.25, y: 0.055, w: 0.2 },
        { id: "case", name: "the pencil case", art: "pencilCase", x: 0.2, y: 0.435, w: 0.2 },
        { id: "cup", name: "the pen cup", art: "penCup", x: 0.47, y: 0.395, w: 0.075 },
        { id: "stickers", name: "the sticker box", art: "stickerBox", x: 0.625, y: 0.4, w: 0.145 },
        { id: "charger", name: "the iPad charger", art: "charger", x: 0.765, y: 0.448, w: 0.13 },
        { id: "plant", name: "the thirsty plant", art: "plantDroopy", x: 0.075, y: 0.222, w: 0.1 },
        { id: "hook", name: "the wall hook", art: "wallHook", x: 0.9, y: 0.22, w: 0.06 },
        { id: "shoe", name: "Sophie’s other shoe", art: "shoe", x: 0.5, y: 0.872, w: 0.08 },
        { id: "bin", name: "the bin", art: "bin", x: 0.72, y: 0.775, w: 0.1 }
      ],
      items: [
        { id: "pencil-red", name: "red pencil", art: "pencilRed", cx: 0.33, cy: 0.665, w: 0.026, r: 72, to: "case" },
        { id: "pencil-blue", name: "blue pencil", art: "pencilBlue", cx: 0.74, cy: 0.585, w: 0.026, r: -70, to: "case" },
        { id: "texta-pink", name: "pink texta", art: "textaPink", cx: 0.68, cy: 0.67, w: 0.03, r: 104, to: "case" },
        { id: "texta-green", name: "green texta", art: "textaGreen", cx: 0.17, cy: 0.665, w: 0.03, r: 75, to: "case" },
        { id: "eraser", name: "eraser", art: "eraser", cx: 0.57, cy: 0.67, w: 0.06, r: 14, to: "case" },
        { id: "glue", name: "glue stick", art: "glue", cx: 0.355, cy: 0.925, w: 0.028, r: 70, to: "case" },
        { id: "pom-pen", name: "pink pom-pom pen", art: "pomPen", cx: 0.62, cy: 0.585, w: 0.055, r: -24, to: "cup", home: { cx: 0.493, cy: 0.37, r: -10, z: 1 } },
        { id: "gel-pen", name: "glitter gel pen", art: "gelPen", cx: 0.46, cy: 0.575, w: 0.026, r: 80, to: "cup", home: { cx: 0.515, cy: 0.38, r: 6, z: 1 } },
        { id: "ruler", name: "ruler", art: "ruler", cx: 0.86, cy: 0.955, w: 0.034, r: 84, to: "cup", home: { cx: 0.53, cy: 0.375, r: 14, z: 1 } },
        { id: "scissors", name: "scissors", art: "scissors", cx: 0.455, cy: 0.93, w: 0.045, r: 24, to: "cup", home: { cx: 0.5, cy: 0.385, w: 0.035, r: -16, z: 1 } },
        { id: "paper", name: "scrunched-up paper", art: "paper", cx: 0.46, cy: 0.67, w: 0.07, r: 0, to: "bin" },
        { id: "apple", name: "apple core", art: "apple", cx: 0.66, cy: 0.935, w: 0.05, r: -70, to: "bin" },
        { id: "stickers", name: "sheet of stickers", art: "stickers", cx: 0.13, cy: 0.57, w: 0.07, r: -14, to: "stickers" },
        { id: "star-stickers", name: "star stickers", art: "starStickers", cx: 0.055, cy: 0.775, w: 0.07, r: 10, to: "stickers" },
        { id: "heart-sticker", name: "heart sticker", art: "heartSticker", cx: 0.055, cy: 0.66, w: 0.045, r: -10, to: "stickers" },
        { id: "sq-butter", name: "butter squishy", art: "sqButter", cx: 0.585, cy: 0.8, w: 0.075, r: 6, to: "squish" },
        { id: "sq-blob", name: "smiley blob squishy", art: "sqBlob", cx: 0.265, cy: 0.8, w: 0.065, r: -6, to: "squish" },
        { id: "sq-berry", name: "strawberry squishy", art: "sqBerry", cx: 0.335, cy: 0.75, w: 0.062, r: 8, to: "squish" },
        { id: "sq-bun", name: "bun squishy", art: "sqBun", cx: 0.665, cy: 0.755, w: 0.068, r: -4, to: "squish" },
        { id: "book-blue", name: "blue book", art: "bookBlue", cx: 0.29, cy: 0.575, w: 0.085, r: -76, to: "shelf", home: { cx: 0.63, cy: 0.128, w: 0.07, r: 0 } },
        { id: "book-pink", name: "pink book", art: "bookPink", cx: 0.09, cy: 0.905, w: 0.085, r: 24, to: "shelf", home: { cx: 0.7, cy: 0.128, w: 0.07, r: 0 } },
        { id: "ipad", name: "iPad (it needs charging!)", art: "ipad", cx: 0.86, cy: 0.655, w: 0.07, r: -78, to: "charger", home: { cx: 0.83, cy: 0.425, w: 0.06, r: 4, z: 3 }, done: "The iPad is charging. Thanks!" },
        { id: "can", name: "watering can", art: "wateringCan", cx: 0.235, cy: 0.925, w: 0.1, r: 0, to: "plant", swap: "plantHappy", done: "My plant had a big drink. Look, it’s smiling!" },
        { id: "headphones", name: "headphones", art: "headphones", cx: 0.425, cy: 0.8, w: 0.085, r: -12, to: "hook", home: { cx: 0.93, cy: 0.285, w: 0.085, r: 0 } },
        { id: "shoe-left", name: "lost shoe", art: "shoeL", cx: 0.95, cy: 0.79, w: 0.064, r: -14, to: "shoe", home: { cx: 0.455, cy: 0.8945, w: 0.08, r: 0 }, done: "Yay, my shoes are a pair again!" }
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
      intro: "Help me tidy my bedroom so there’s space for all my Physie things! Straighten my Physie photo, pop my lamp on the bedside table, then help me make my bed.",
      containers: [
        { id: "wardrobe", name: "the wardrobe", x: 0.09, y: 0.12, w: 0.22, h: 0.36 },
        { id: "shoes", name: "the bottom of the wardrobe", x: 0.1, y: 0.49, w: 0.2, h: 0.075 },
        { id: "shelf", name: "the wall shelf", x: 0.4, y: 0.03, w: 0.29, h: 0.14 },
        { id: "hooks", name: "the wall hooks", x: 0.4, y: 0.17, w: 0.29, h: 0.13 },
        { id: "rail", name: "the towel rail", art: "towelRail", x: 0.44, y: 0.315, w: 0.2, h: 0.13, artTop: true },
        { id: "hairbox", name: "the hair box", art: "hairBox", x: 0.135, y: 0.405, w: 0.13 },
        { id: "table", name: "the bedside table", art: "bedside", x: 0.595, y: 0.49, w: 0.1 },
        { id: "footbed", name: "the end of the bed", x: 0.7, y: 0.6, w: 0.19, h: 0.17 },
        { id: "toys", name: "the toy box", art: "toyBox", x: 0.385, y: 0.835, w: 0.165 },
        { id: "laundry", name: "the laundry basket", art: "laundry", x: 0.87, y: 0.8, w: 0.12 }
      ],
      overlay: { art: "messyBed", x: 0.685, y: 0.395, w: 0.34, name: "messy bed" },
      items: [
        { id: "leo-purple", name: "purple leotard", art: "leoPurple", cx: 0.66, cy: 0.745, w: 0.085, r: -64, to: "wardrobe", home: { cx: 0.14, cy: 0.272, w: 0.075, r: 0 } },
        { id: "top-leggings", name: "top and leggings", art: "topLeggings", cx: 0.76, cy: 0.52, w: 0.08, r: 20, to: "wardrobe", home: { cx: 0.2, cy: 0.278, w: 0.07, r: 0 } },
        { id: "jacket", name: "team jacket", art: "jacket", cx: 0.12, cy: 0.755, w: 0.11, r: 14, to: "wardrobe", home: { cx: 0.262, cy: 0.268, w: 0.085, r: 0 } },
        { id: "dance-bag", name: "Physie bag", art: "bookBag", cx: 0.23, cy: 0.89, w: 0.14, r: -6, to: "footbed", home: { cx: 0.785, cy: 0.73, w: 0.15, r: 0 }, done: "My Physie bag is resting at the end of my bed. It’s too heavy for a hook!" },
        { id: "rosette", name: "first-place ribbon", art: "rosette", cx: 0.27, cy: 0.71, w: 0.06, r: 60, to: "hooks", home: { cx: 0.5, cy: 0.27, w: 0.05, r: 0 } },
        { id: "medal", name: "medal", art: "medal", cx: 0.94, cy: 0.665, w: 0.05, r: -20, to: "hooks", home: { cx: 0.575, cy: 0.27, w: 0.045, r: 0 } },
        { id: "bottle", name: "drink bottle", art: "bottle", cx: 0.78, cy: 0.67, w: 0.04, r: 80, to: "shelf", home: { cx: 0.43, cy: 0.12, w: 0.034, r: 0 } },
        { id: "book-1", name: "blue book", art: "bookBlue", cx: 0.48, cy: 0.75, w: 0.075, r: -20, to: "shelf", home: { cx: 0.49, cy: 0.132, w: 0.045, r: 0 } },
        { id: "book-2", name: "pink book", art: "bookPink", cx: 0.08, cy: 0.875, w: 0.075, r: 20, to: "shelf", home: { cx: 0.54, cy: 0.132, w: 0.045, r: 0 } },
        { id: "book-3", name: "green book", art: "bookGreen", cx: 0.835, cy: 0.44, w: 0.075, r: -30, to: "shelf", home: { cx: 0.59, cy: 0.132, w: 0.045, r: 0 } },
        { id: "book-4", name: "purple book", art: "bookPurple", cx: 0.855, cy: 0.575, w: 0.075, r: 16, to: "shelf", home: { cx: 0.64, cy: 0.132, w: 0.045, r: 0 } },
        { id: "bow-purple", name: "purple bow", art: "bowPurple", cx: 0.445, cy: 0.63, w: 0.08, r: -14, to: "hairbox" },
        { id: "bow-pink", name: "pink bow", art: "bowPink", cx: 0.79, cy: 0.81, w: 0.08, r: 18, to: "hairbox" },
        { id: "scrunchie", name: "blue scrunchie", art: "scrunchieBlue", cx: 0.22, cy: 0.6, w: 0.06, r: 0, to: "hairbox" },
        { id: "hair-ties", name: "hair ties", art: "hairTies", cx: 0.59, cy: 0.845, w: 0.07, r: 12, to: "hairbox" },
        { id: "socks", name: "socks", art: "socks", cx: 0.665, cy: 0.94, w: 0.075, r: -18, to: "laundry" },
        { id: "towel", name: "towel on the floor", art: "towelTerry", cx: 0.075, cy: 0.62, w: 0.095, r: 6, to: "rail", home: { cx: 0.54, cy: 0.405, w: 0.085, r: 0 }, homeArt: "towelHung2", done: "Towel hung up nice and neat!" },
        { id: "shoe-r", name: "shoe", art: "shoe", cx: 0.33, cy: 0.6, w: 0.065, r: -8, to: "shoes", home: { cx: 0.235, cy: 0.538, w: 0.065, r: 0 } },
        { id: "shoe-l", name: "other shoe", art: "shoeL", cx: 0.94, cy: 0.95, w: 0.065, r: 0, to: "shoes", home: { cx: 0.165, cy: 0.538, w: 0.065, r: 0 } },
        { id: "dino", name: "dinosaur toy", art: "dino", cx: 0.76, cy: 0.9, w: 0.085, r: -6, to: "toys" },
        { id: "doll", name: "doll", art: "doll", cx: 0.37, cy: 0.745, w: 0.055, r: -10, to: "toys" },
        { id: "teddy", name: "teddy bear", art: "teddyBear", cx: 0.944, cy: 0.5, w: 0.07, r: 8, to: "toys" },
        { id: "picture", name: "crooked Physie photo", art: "physiePhoto", cx: 0.84, cy: 0.25, w: 0.1, r: 17, tap: true, home: { cx: 0.84, cy: 0.25, r: 0 }, tapHint: "Tap the crooked Physie photo above my bed to make it straight!", done: "Straight as a Physie line-up!" },
        { id: "lamp", name: "knocked-over lamp", art: "lamp", cx: 0.6, cy: 0.615, w: 0.065, r: 84, to: "table", home: { cx: 0.645, cy: 0.424, w: 0.065, r: 0 }, done: "My lamp is standing up on my bedside table again!" }
      ],
      finish: [
        {
          type: "scrub", overlay: true,
          tool: "hand", toolName: "hand", toolW: 0.08, rest: { cx: 0.62, cy: 0.5 },
          prompt: "Now make my bed! Smooth out the wrinkly sheets.",
          meter: "Bed made",
          smudges: [
            { art: "wrinkle", cx: 0.78, cy: 0.52, w: 0.09, name: "wrinkle" },
            { art: "wrinkle", cx: 0.9, cy: 0.56, w: 0.09, name: "wrinkle" },
            { art: "wrinkle", cx: 0.8, cy: 0.62, w: 0.09, name: "wrinkle" },
            { art: "wrinkle", cx: 0.92, cy: 0.66, w: 0.08, name: "wrinkle" },
            { art: "wrinkle", cx: 0.9, cy: 0.46, w: 0.08, name: "squished pillow" }
          ]
        },
        {
          type: "scrub",
          tool: "broom", toolName: "broom", toolW: 0.08, rest: { cx: 0.7, cy: 0.78 },
          prompt: "Lovely bed! Last job: sweep up the dust bunnies with the broom.",
          meter: "Swept",
          smudges: [
            { art: "dust", cx: 0.2, cy: 0.66, w: 0.1, name: "dust bunny" },
            { art: "bits", cx: 0.4, cy: 0.88, w: 0.1, name: "paper bits" },
            { art: "dust", cx: 0.56, cy: 0.74, w: 0.09, name: "dust bunny" },
            { art: "glitter", cx: 0.7, cy: 0.88, w: 0.1, name: "glitter" },
            { art: "dust", cx: 0.12, cy: 0.88, w: 0.09, name: "dust bunny" },
            { art: "bits", cx: 0.36, cy: 0.64, w: 0.08, name: "paper bits" }
          ]
        }
      ],
      reward: { art: "trophy", cx: 0.5, cy: 0.69, w: 0.11, r: 0, name: "Sophie’s Physie trophy" },
      done: "My room is so tidy! Now there’s space for all my Physie things."
    },
    {
      id: "bag",
      tab: "Physie bag",
      title: "Pack the Physie bag",
      bg: "bg-hall",
      bgAlt: "A hallway with a wooden bench, a round mirror and the front door.",
      intro: "Help me pack my Physie bag for class! Toys stay home in the toy box.",
      containers: [
        { id: "bag", name: "Sophie’s Physie bag", art: "bookBagOpen", x: 0.06, y: 0.32, w: 0.4 },
        { id: "toys", name: "the toy box", art: "toyBox", x: 0.75, y: 0.69, w: 0.2 }
      ],
      items: [
        { id: "leo", name: "purple leotard", art: "leoPurple", cx: 0.64, cy: 0.45, w: 0.085, r: 18, to: "bag" },
        { id: "bow", name: "purple bow", art: "bowPurple", cx: 0.74, cy: 0.535, w: 0.08, r: -12, to: "bag" },
        { id: "leggings", name: "leggings", art: "leggings", cx: 0.25, cy: 0.86, w: 0.06, r: -20, to: "bag" },
        { id: "jacket", name: "team jacket", art: "jacket", cx: 0.55, cy: 0.86, w: 0.1, r: 10, to: "bag" },
        { id: "hairspray", name: "hairspray", art: "hairspray", cx: 0.27, cy: 0.72, w: 0.035, r: 70, to: "bag" },
        { id: "scrunchie", name: "pink scrunchie", art: "scrunchiePink", cx: 0.12, cy: 0.72, w: 0.06, r: 0, to: "bag" },
        { id: "brush", name: "hairbrush", art: "hairbrush", cx: 0.1, cy: 0.85, w: 0.045, r: 64, to: "bag" },
        { id: "bottle", name: "drink bottle", art: "bottle", cx: 0.4, cy: 0.86, w: 0.04, r: -76, to: "bag" },
        { id: "snack", name: "snack box", art: "snackBox", cx: 0.56, cy: 0.74, w: 0.085, r: 8, to: "bag" },
        { id: "towel", name: "towel", art: "towelTerry", cx: 0.46, cy: 0.95, w: 0.09, r: -6, to: "bag" },
        { id: "hair-ties", name: "hair ties", art: "hairTies", cx: 0.67, cy: 0.87, w: 0.07, r: 10, to: "bag" },
        { id: "teddy", name: "teddy bear", art: "teddy", cx: 0.52, cy: 0.5, w: 0.075, r: -6, to: "toys" },
        { id: "slime", name: "slime jar", art: "slime", cx: 0.3, cy: 0.95, w: 0.05, r: 16, to: "toys" },
        { id: "ball", name: "ball", art: "ball", cx: 0.86, cy: 0.6, w: 0.06, r: 0, to: "toys" },
        { id: "squishy", name: "smiley squishy", art: "sqBlob", cx: 0.42, cy: 0.7, w: 0.065, r: 12, to: "toys" }
      ],
      finish: {
        type: "zip",
        prompt: "All packed! Now zip up my bag.",
        track: { x1: 0.15, x2: 0.37, y: 0.42 }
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
  var smudges = [], tool = null, zip = null, finishBusy = false, stepIndex = 0, overlayEl = null;
  var nudgeEl = null, nudgeT = 0, nudgeHideT = 0, NUDGE_IDLE = 3500, NUDGE_SHOW = 2600;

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
    stopNudge(); nudgeEl = null;
    phase = "tidy"; tidied = 0; selected = null; smudges = []; tool = null; zip = null; finishBusy = false; stepIndex = 0;
    resetTimer();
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
      if (c.art) el.innerHTML = ART.svg(ART.sprites[c.art], "", c.artTop ? "xMidYMin meet" : "");
      el.addEventListener("click", function () { if (Date.now() - suppressBoxClick > 700) onBoxActivate(c.id); });
      layer.appendChild(el);
      containers[c.id] = { def: c, el: el, x: c.x, y: c.y, w: c.w, h: h };
    });

    overlayEl = null;
    if (level.overlay) {
      var ov = level.overlay;
      overlayEl = document.createElement("div");
      overlayEl.className = "tidy-overlay";
      overlayEl.setAttribute("role", "img");
      overlayEl.setAttribute("aria-label", ov.name);
      overlayEl.innerHTML = ART.svg(ART.sprites[ov.art]);
      overlayEl.style.left = pct(ov.x); overlayEl.style.top = pct(ov.y); overlayEl.style.width = pct(ov.w); overlayEl.style.height = pct(ov.w * ratio(ov.art));
      layer.appendChild(overlayEl);
    }

    items = level.items.map(function (d, i) {
      var el = document.createElement("button");
      el.type = "button";
      el.className = "tidy-item";
      el.setAttribute("data-item", d.id);
      el.setAttribute("data-to", d.tap ? "tap" : d.to);
      if (d.tap) el.classList.add("is-tap");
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
      if (isKeyClick(e) && !it.done && phase === "tidy") { startTimer(); if (it.def.tap) fixUp(it); else toggleSelect(it); } // keyboard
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
    if (hit.item || hit.box) startTimer();
    if (hit.item && hit.item.def.tap) { e.preventDefault(); drag = { tapItem: hit.item, id: e.pointerId, sx: e.clientX, sy: e.clientY }; return; }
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
    if (d.tapItem) { if (!cancelled) { suppressBoxClick = Date.now(); fixUp(d.tapItem); } return; }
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
    startTimer();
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
    if (d.homeArt) { el.innerHTML = ART.svg(ART.sprites[d.homeArt]); it.ratio = ratio(d.homeArt); }
    if (d.swap) { c.el.innerHTML = ART.svg(ART.sprites[d.swap]); }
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
    afterTidy(left, d.done || null, c ? "Into " + c.def.name + "! " : "");
  }

  /* things you tap to fix (a crooked picture, a knocked-over lamp) */
  function fixUp(it) {
    if (it.done) return;
    clearSelected();
    it.done = true;
    tidied++;
    var el = it.el, d = it.def;
    el.classList.add("is-done", "is-fixed");
    el.setAttribute("tabindex", "-1");
    el.setAttribute("aria-label", d.name + " (fixed)");
    sfx.pop();
    it.z = 8; el.style.zIndex = "8";
    setItemPos(it, d.home.cx, d.home.cy, null, d.home.r);
    if (FX) FX.sparkle(el);
    updateCount();
    var left = items.length - tidied;
    announce(d.name + " fixed. " + (left ? left + " to go." : "All tidied!"));
    afterTidy(left, d.done, "");
  }

  function afterTidy(left, doneText, intoText) {
    if (!left) { window.setTimeout(startFinish, rm() ? 50 : 450); }
    else if (doneText) say(doneText + " " + left + " to go.");
    else if (left === 1) say("Just one more thing to tidy!");
    else if (tidied % 3 === 0 || left <= 3) say(CHEERS[(tidied / 3 | 0) % CHEERS.length] + " " + left + " to go.");
    else say(intoText + left + " to go.");
  }

  /* ---------- hint ---------- */
  hintBtn.addEventListener("click", function () {
    if (phase === "tidy") {
      var it = selected || items.filter(function (i) { return !i.done; })[0];
      if (!it) return;
      if (it.def.tap) { flash(it.el); say(it.def.tapHint); return; }
      var c = containers[it.def.to];
      flash(it.el); flash(c.el);
      say("The " + it.def.name.replace(/ \(.*\)$/, "") + " goes in " + c.def.name + ".");
    } else if (phase === "scrub") {
      var s = smudges.filter(function (m) { return m.dirt > 0.02; })[0];
      if (s) flash(s.el);
      say(curStep().prompt);
    } else if (phase === "zip" && zip) {
      flash(zip.tab);
      say(curStep().prompt);
    }
  });
  function flash(el) {
    el.classList.remove("is-hint"); void el.offsetWidth; el.classList.add("is-hint");
    window.setTimeout(function () { el.classList.remove("is-hint"); }, 1800);
  }

  /* ---------- finish step ---------- */
  function steps() { return Array.isArray(level.finish) ? level.finish : [level.finish]; }
  function curStep() { return steps()[stepIndex] || steps()[0]; }
  function startFinish() {
    var f = curStep();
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
    setMeter(clean, curStep().meter);
    if (curStep().overlay && overlayEl) overlayEl.style.opacity = String(Math.max(0, 1 - clean * 1.05));
    if (clean >= 0.999 && !finishBusy) { finishBusy = true; window.setTimeout(nextStep, rm() ? 50 : 350); }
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
    if (phase === "zip") armNudge();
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
    tab.addEventListener("keydown", armNudge);
    nudgeEl = document.createElement("div");
    nudgeEl.className = "tidy-nudge";
    nudgeEl.setAttribute("aria-hidden", "true");
    nudgeEl.innerHTML = '<span class="tidy-nudge-who">Sophie</span>' + (f.nudge || "Don’t forget to zip my bag!");
    layer.appendChild(nudgeEl);
    armNudge();
  }

  /* friendly "zip it!" reminder while packed but idle */
  function stopNudge() {
    window.clearTimeout(nudgeT); window.clearTimeout(nudgeHideT);
    if (nudgeEl) nudgeEl.classList.remove("is-on");
  }
  function armNudge() {
    stopNudge();
    if (phase !== "zip" || finishBusy || !nudgeEl) return;
    nudgeT = window.setTimeout(showNudge, NUDGE_IDLE);
  }
  function showNudge() {
    if (phase !== "zip" || finishBusy || !nudgeEl) return;
    nudgeEl.classList.add("is-on");
    if (FX && !rm()) FX.popEl(nudgeEl);
    say("Sophie says: " + nudgeEl.textContent.replace(/^Sophie/, ""));
    flash(zip.tab);
    nudgeHideT = window.setTimeout(function () {
      if (nudgeEl) nudgeEl.classList.remove("is-on");
      nudgeT = window.setTimeout(showNudge, NUDGE_IDLE);
    }, NUDGE_SHOW);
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
    if (p > 0) armNudge();
    if (p >= 0.97 && !finishBusy) {
      finishBusy = true;
      stopNudge(); if (nudgeEl) { nudgeEl.remove(); nudgeEl = null; }
      zip.tab.remove(); zip.trackEl.remove();
      var bag = containers.bag;
      bag.el.innerHTML = ART.svg(ART.sprites.bookBag);
      if (FX) { FX.popEl(bag.el); FX.sparkle(bag.el); }
      window.setTimeout(finishLevel, rm() ? 50 : 300);
    }
  }

  function nextStep() {
    if (curStep().overlay && overlayEl) { overlayEl.remove(); overlayEl = null; }
    if (stepIndex < steps().length - 1) {
      smudges.forEach(function (m) { m.el.remove(); });
      smudges = [];
      if (tool) { tool.el.remove(); tool = null; }
      stage.classList.remove("is-scrub");
      stepIndex++;
      finishBusy = false;
      if (FX) FX.onCorrectWord();
      startFinish();
      return;
    }
    finishLevel();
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
    var secs = stopTimer();
    var best = loadBest()[level.id];
    var isBest = best == null || secs < best;
    if (isBest) saveBest(level.id, secs);
    showBest();
    var timeLine = isBest
      ? (best == null ? "You did it in " + fmt(secs) + "! That’s your best time — can you beat it?" : "Wow, " + fmt(secs) + "! That’s a new best time!")
      : "You took " + fmt(secs) + ". Your best is " + fmt(best) + " — can you beat it?";
    say(level.done);
    doneMsg.innerHTML = "";
    var m1 = document.createElement("span"); m1.className = "tidy-done-main"; m1.textContent = level.done;
    var m2 = document.createElement("span"); m2.className = "tidy-done-time" + (isBest ? " is-best" : ""); m2.id = "tidy-done-time"; m2.textContent = timeLine;
    doneMsg.appendChild(m1); doneMsg.appendChild(m2);
    againBtn.textContent = "Play again – beat your time";
    var idx = LEVELS.indexOf(level);
    var next = LEVELS[idx + 1];
    var done = loadDone();
    var nextUndone = LEVELS.filter(function (l) { return !done[l.id]; })[0];
    var target = next || nextUndone;
    if (target) { nextBtn.hidden = false; nextBtn.textContent = "Next: " + target.title; nextBtn.setAttribute("data-next", target.id); }
    else { nextBtn.hidden = true; }
    doneEl.hidden = false;
    announce(level.done + " " + timeLine);
  }

  /* ---------- timer + best time ---------- */
  var BEST = "sapphire-physie-tidy-best";
  var timerStart = 0, timerElapsed = 0, timerId = 0;
  var timerEl = document.getElementById("tidy-timer");
  var bestEl = document.getElementById("tidy-best");
  function loadBest() { try { return JSON.parse(localStorage.getItem(BEST) || "{}") || {}; } catch (e) { return {}; } }
  function saveBest(id, secs) { var b = loadBest(); b[id] = secs; try { localStorage.setItem(BEST, JSON.stringify(b)); } catch (e) {} }
  function fmt(secs) { secs = Math.max(0, Math.round(secs)); var m = Math.floor(secs / 60), s = secs % 60; return m + ":" + (s < 10 ? "0" : "") + s; }
  function nowSecs() { return timerStart ? (Date.now() - timerStart) / 1000 : timerElapsed; }
  function paintTimer() {
    timerEl.querySelector("span").textContent = fmt(nowSecs());
  }
  function showBest() {
    var b = level ? loadBest()[level.id] : null;
    bestEl.querySelector("span").textContent = b == null ? "–" : fmt(b);
    bestEl.classList.toggle("has-best", b != null);
  }
  function resetTimer() {
    window.clearInterval(timerId); timerId = 0; timerStart = 0; timerElapsed = 0;
    timerEl.classList.remove("is-running", "is-stopped");
    paintTimer(); showBest();
  }
  function startTimer() {
    if (timerStart || phase === "done") return;
    timerStart = Date.now() - timerElapsed * 1000;
    timerEl.classList.add("is-running");
    timerId = window.setInterval(paintTimer, 250);
  }
  function stopTimer() {
    var secs = Math.round(nowSecs());
    window.clearInterval(timerId); timerId = 0; timerStart = 0; timerElapsed = secs;
    timerEl.classList.remove("is-running"); timerEl.classList.add("is-stopped");
    paintTimer();
    return secs;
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
