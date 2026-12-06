/* Tidy Up with Sophie: hand-drawn SVG sprites. Each entry: [viewBoxW, viewBoxH, markup]. */
(function (global) {
  "use strict";
  var O = "#4a2c5e"; // outline
  function g(inner) {
    return '<g fill="none" stroke="' + O + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' + inner + "</g>";
  }
  function pencil(c, c2) {
    return [24, 120, g(
      '<rect x="4" y="3" width="16" height="12" rx="4" fill="#ff9fb8"/>' +
      '<rect x="4" y="14" width="16" height="7" fill="#d9d4e6"/>' +
      '<rect x="4" y="21" width="16" height="78" fill="' + c + '"/>' +
      '<line x1="12" y1="24" x2="12" y2="96" stroke="' + c2 + '" stroke-width="3"/>' +
      '<path d="M4 99 L20 99 L12 117 Z" fill="#f6dca9"/>' +
      '<path d="M9.3 111 L14.7 111 L12 117 Z" fill="' + O + '"/>')];
  }
  function texta(c) {
    return [28, 120, g(
      '<rect x="5" y="40" width="18" height="66" rx="6" fill="#ffffff"/>' +
      '<rect x="5" y="58" width="18" height="16" fill="' + c + '"/>' +
      '<rect x="3" y="4" width="22" height="40" rx="8" fill="' + c + '"/>' +
      '<line x1="22" y1="10" x2="22" y2="36" stroke="#ffffff" stroke-opacity=".6"/>' +
      '<path d="M9 106 L19 106 L16 116 L12 116 Z" fill="' + c + '"/>')];
  }
  function book(c, band, title) {
    return [70, 90, g(
      '<rect x="8" y="4" width="58" height="82" rx="6" fill="#fff8ee"/>' +
      '<rect x="4" y="4" width="56" height="82" rx="6" fill="' + c + '"/>' +
      '<line x1="14" y1="6" x2="14" y2="84" stroke-opacity=".45"/>' +
      '<rect x="20" y="20" width="32" height="18" rx="4" fill="' + band + '"/>' +
      (title || '<path d="M28 58 l4 -6 l4 6 l4 -6 l4 6" />'))];
  }
  function leotard(c, extra) {
    return [76, 108, g(
      '<g class="hanger"><path d="M38 14 v-6 a5 5 0 1 1 5 -5" /><path d="M8 26 L38 12 L68 26 Z" fill="#e8dcc6"/></g>' +
      '<path d="M22 22 Q38 34 54 22 L58 30 Q58 50 60 60 Q56 80 46 96 L30 96 Q20 80 16 60 Q18 50 18 30 Z" fill="' + c + '"/>' +
      '<path d="M30 96 Q38 86 46 96" />' + (extra || ""))];
  }
  function bow(c, c2) {
    return [84, 48, g(
      '<path d="M42 24 L8 6 Q2 24 8 42 Z" fill="' + c + '"/>' +
      '<path d="M42 24 L76 6 Q82 24 76 42 Z" fill="' + c + '"/>' +
      '<path d="M18 16 Q14 24 18 32" stroke="' + c2 + '"/><path d="M66 16 Q70 24 66 32" stroke="' + c2 + '"/>' +
      '<rect x="34" y="14" width="16" height="20" rx="6" fill="' + c2 + '"/>')];
  }
  function scrunchie(c, c2) {
    var bumps = "";
    for (var i = 0; i < 10; i++) {
      var a = i / 10 * Math.PI * 2;
      bumps += '<circle cx="' + (32 + Math.cos(a) * 20).toFixed(1) + '" cy="' + (32 + Math.sin(a) * 20).toFixed(1) + '" r="9" fill="' + (i % 2 ? c : c2) + '"/>';
    }
    return [64, 64, g(bumps + '<circle cx="32" cy="32" r="9" fill="#fff6f8"/>')];
  }


  function face(cx, cy, k) {
    k = k || 1;
    return '<circle cx="' + (cx - 8 * k) + '" cy="' + cy + '" r="' + (2.8 * k) + '" fill="' + O + '" stroke="none"/>' +
      '<circle cx="' + (cx + 8 * k) + '" cy="' + cy + '" r="' + (2.8 * k) + '" fill="' + O + '" stroke="none"/>' +
      '<circle cx="' + (cx - 7.2 * k) + '" cy="' + (cy - 1) + '" r="' + (0.9 * k) + '" fill="#fff" stroke="none"/><circle cx="' + (cx + 8.8 * k) + '" cy="' + (cy - 1) + '" r="' + (0.9 * k) + '" fill="#fff" stroke="none"/>' +
      '<path d="M' + (cx - 3 * k) + ' ' + (cy + 4 * k) + ' q' + (3 * k) + ' ' + (3 * k) + ' ' + (6 * k) + ' 0" stroke-width="2"/>' +
      '<ellipse cx="' + (cx - 14 * k) + '" cy="' + (cy + 5 * k) + '" rx="' + (4 * k) + '" ry="' + (2.4 * k) + '" fill="#ff8fb8" fill-opacity=".8" stroke="none"/>' +
      '<ellipse cx="' + (cx + 14 * k) + '" cy="' + (cy + 5 * k) + '" rx="' + (4 * k) + '" ry="' + (2.4 * k) + '" fill="#ff8fb8" fill-opacity=".8" stroke="none"/>';
  }
  function gloss(x, y, rx, ry) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#ffffff" fill-opacity=".75" stroke="none" transform="rotate(-25 ' + x + " " + y + ')"/>'; }
  function radial(id, c1, c2) { return '<radialGradient id="' + id + '" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>'; }
  function squishy(inner, vb, defs) {
    return [vb[0], vb[1], '<defs>' + defs + '</defs><ellipse cx="' + vb[0] / 2 + '" cy="' + (vb[1] - 4) + '" rx="' + vb[0] * 0.36 + '" ry="4" fill="#4a2c5e" fill-opacity=".15"/>' +
      '<g fill="none" stroke="#8a5a7a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' + inner + "</g>"];
  }
  function girl(x, suit, hair) {
    return '<g stroke-width="1.6"><circle cx="' + x + '" cy="34" r="6" fill="#fbe0c8"/><path d="M' + (x - 6) + ' 32 q6 -10 12 0" fill="' + hair + '"/>' +
      '<path d="M' + (x - 6) + ' 42 h12 l1 16 h-14 z" fill="' + suit + '"/><path d="M' + (x - 4) + ' 58 l-3 14 M' + (x + 4) + ' 58 l3 14" stroke="' + suit + '" stroke-width="4"/>' +
      '<path d="M' + (x - 6) + ' 44 l-8 -10 M' + (x + 6) + ' 44 l8 -10" stroke="#fbe0c8" stroke-width="3"/></g>';
  }
  function bag(open) {
    var top = open
      ? '<path d="M52 62 Q120 46 188 62 Q120 78 52 62 Z" fill="#3a1578"/><path d="M66 63 Q120 54 174 63" stroke="#c9a0ff" stroke-width="2"/>'
      : '<path d="M52 62 Q120 54 188 62" stroke-width="3"/><path d="M60 64 l3 -5 M74 62 l3 -5 M88 61 l3 -5 M102 60 l3 -5 M138 60 l3 -5 M152 61 l3 -5 M166 62 l3 -5 M178 64 l3 -5" stroke-width="1.6"/>' +
        '<rect x="110" y="55" width="9" height="15" rx="3" fill="#b07cf0"/><rect x="121" y="55" width="9" height="15" rx="3" fill="#b07cf0"/>';
    var pom = "";
    for (var i = 0; i < 10; i++) { var an = i / 10 * Math.PI * 2; pom += '<circle cx="' + (212 + Math.cos(an) * 8).toFixed(1) + '" cy="' + (104 + Math.sin(an) * 8).toFixed(1) + '" r="4.6" fill="#ff8fc0" stroke-width="1.5"/>'; }
    return [240, 150, g(
      '<path d="M92 62 Q92 14 120 14 Q148 14 148 62" stroke-width="13"/><path d="M92 62 Q92 14 120 14 Q148 14 148 62" stroke="#ffffff" stroke-width="7"/>' +
      '<path d="M44 58 L196 58 A26 42 0 0 1 196 142 L44 142 A26 42 0 0 1 44 58 Z" fill="#a77ee8"/>' +
      '<path d="M44 58 A26 42 0 0 0 44 142 L58 142 A26 42 0 0 1 58 58 Z" fill="#7b4fc9"/>' +
      '<path d="M196 58 A26 42 0 0 1 196 142 L182 142 A26 42 0 0 0 182 58 Z" fill="#7b4fc9"/>' +
      '<path d="M78 58 Q70 100 78 142 M88 58 Q80 100 88 142 M152 58 Q160 100 152 142 M162 58 Q170 100 162 142" stroke="#ffffff" stroke-width="4.5"/>' + top +
      '<path d="M108 76 l4 9 8 -11 8 11 4 -9 -3 16 h-18 z" fill="#ffd36b" stroke-width="2.2"/><circle cx="108" cy="75" r="2.4" fill="#ffd36b" stroke-width="1.5"/><circle cx="120" cy="72" r="2.4" fill="#ffd36b" stroke-width="1.5"/><circle cx="132" cy="75" r="2.4" fill="#ffd36b" stroke-width="1.5"/>' +
      '<text x="120" y="113" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="20" fill="#ffffff" stroke="' + O + '" stroke-width="1.2" paint-order="stroke">SOPHIE</text>' +
      '<path d="M120 122 c-5 -6 -12 -2 -10 4 c1 4 5 6 10 10 c5 -4 9 -6 10 -10 c2 -6 -5 -10 -10 -4 z" fill="#ff7fb3" stroke-width="2"/>' +
      '<path d="M196 64 Q208 78 211 94" stroke-width="2" stroke-dasharray="3 3"/>' + pom + '<circle cx="212" cy="104" r="6" fill="#ffb3d1" stroke="none"/>')];
  }


  var A = {
    /* ---------- desk items ---------- */
    pencilRed: pencil("#ff5d7a", "#ff8fa3"),
    pencilBlue: pencil("#5aa9ff", "#8ec5ff"),
    textaPink: texta("#ff4fa3"),
    textaGreen: texta("#3fcf8e"),
    eraser: [64, 38, g('<rect x="4" y="6" width="56" height="26" rx="6" fill="#ffb3c8"/><path d="M30 6 h24 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-24 z" fill="#7cc4ff"/><circle cx="16" cy="19" r="3" fill="#ffffff" stroke="none"/>')],
    pomPen: [56, 136, g(
      '<rect x="22" y="44" width="12" height="78" rx="5" fill="#c9b4ff"/>' +
      '<path d="M22 70 h12 M22 90 h12" stroke-opacity=".5"/>' +
      '<path d="M22 122 L34 122 L28 134 Z" fill="#ffd36b"/>' +
      '<circle cx="28" cy="26" r="20" fill="#ff7fb3"/>' +
      '<path d="M12 18 l-6 -4 M14 36 l-7 4 M44 18 l6 -4 M42 36 l7 4 M28 6 v-4 M20 8 l-3 -5 M36 8 l3 -5" />' +
      '<circle cx="21" cy="20" r="4" fill="#ffd0e4" stroke="none"/>')],
    gelPen: [24, 120, g(
      '<rect x="5" y="4" width="14" height="30" rx="5" fill="#8a5cf6"/>' +
      '<rect x="6" y="32" width="12" height="74" rx="4" fill="#d9c8ff"/>' +
      '<path d="M6 106 L18 106 L12 118 Z" fill="#8a5cf6"/>' +
      '<g stroke="none" fill="#ffffff"><circle cx="10" cy="48" r="1.6"/><circle cx="14" cy="60" r="1.6"/><circle cx="10" cy="74" r="1.6"/><circle cx="14" cy="88" r="1.6"/><circle cx="11" cy="14" r="1.6"/></g>')],
    ruler: [32, 132, g('<rect x="4" y="4" width="24" height="124" rx="4" fill="#ffe27a"/>' +
      '<path d="M4 16 h9 M4 28 h6 M4 40 h9 M4 52 h6 M4 64 h9 M4 76 h6 M4 88 h9 M4 100 h6 M4 112 h9" stroke-width="2.4"/>')],
    paper: [64, 58, g('<path d="M8 18 L20 6 L34 12 L48 4 L60 18 L54 30 L60 44 L44 54 L30 48 L16 56 L4 42 L12 30 Z" fill="#ffffff"/>' +
      '<path d="M20 6 L26 28 L12 30 M34 12 L30 30 L44 54 M48 4 L42 26 L54 30 M26 28 L42 26 M30 48 L28 30" stroke-width="2" stroke-opacity=".55"/>')],
    apple: [46, 72, g('<path d="M23 10 q2 -6 6 -8" /><path d="M24 8 q8 -6 14 0 q-8 4 -14 0" fill="#7ed37a"/>' +
      '<path d="M10 12 Q23 6 36 12 Q30 22 30 38 Q30 54 36 62 Q23 68 10 62 Q16 54 16 38 Q16 22 10 12 Z" fill="#fff5d6"/>' +
      '<path d="M10 12 Q4 14 6 22 M36 12 Q42 14 40 22 M10 62 Q4 60 6 52 M36 62 Q42 60 40 52" stroke="#ff5d7a" stroke-width="5"/>' +
      '<path d="M21 34 q2 4 0 8 M25 34 q2 4 0 8" stroke-width="2.5"/>')],
    stickers: [62, 72, g('<rect x="4" y="4" width="54" height="64" rx="8" fill="#ffffff"/>' +
      '<path d="M18 12 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 z" fill="#ffd36b" stroke-width="2"/>' +
      '<path d="M44 34 c-6 -6 -14 -2 -12 4 c1 4 7 8 12 12 c5 -4 11 -8 12 -12 c2 -6 -6 -10 -12 -4 z" fill="#ff7fb3" stroke-width="2" transform="translate(-4 -18)"/>' +
      '<path d="M12 58 a12 12 0 0 1 24 0" stroke="#ff5d7a" stroke-width="4"/><path d="M16 58 a8 8 0 0 1 16 0" stroke="#ffd36b" stroke-width="4"/><path d="M20 58 a4 4 0 0 1 8 0" stroke="#5aa9ff" stroke-width="4"/>' +
      '<circle cx="46" cy="52" r="7" fill="#9ee6d8" stroke-width="2"/>')],
    squishyBerry: [62, 66, g('<path d="M31 18 C10 14 2 30 8 44 C14 58 26 64 31 64 C36 64 48 58 54 44 C60 30 52 14 31 18 Z" fill="#ff6b8a"/>' +
      '<path d="M18 16 L24 6 L31 14 L38 6 L44 16 Q31 24 18 16 Z" fill="#7ed37a"/>' +
      '<g stroke="none" fill="#ffe27a"><ellipse cx="18" cy="34" rx="1.8" ry="2.6"/><ellipse cx="44" cy="34" rx="1.8" ry="2.6"/><ellipse cx="22" cy="50" rx="1.8" ry="2.6"/><ellipse cx="40" cy="50" rx="1.8" ry="2.6"/></g>' +
      '<circle cx="25" cy="38" r="2.4" fill="' + O + '" stroke="none"/><circle cx="37" cy="38" r="2.4" fill="' + O + '" stroke="none"/><path d="M28 44 q3 3 6 0" stroke-width="2.2"/>')],
    squishyCat: [66, 60, g('<path d="M10 22 L8 4 L24 14 Q33 11 42 14 L58 4 L56 22 Q62 32 58 44 Q50 58 33 58 Q16 58 8 44 Q4 32 10 22 Z" fill="#f9b8e0"/>' +
      '<path d="M12 10 L14 18 M54 10 L52 18" stroke="#ff7fb3"/>' +
      '<circle cx="23" cy="34" r="3" fill="' + O + '" stroke="none"/><circle cx="43" cy="34" r="3" fill="' + O + '" stroke="none"/>' +
      '<path d="M29 41 q4 4 8 0" stroke-width="2.2"/><ellipse cx="16" cy="42" rx="4" ry="2.4" fill="#ff8fb8" stroke="none"/><ellipse cx="50" cy="42" rx="4" ry="2.4" fill="#ff8fb8" stroke="none"/>')],
    bookBlue: book("#5aa9ff", "#fff6c8"),
    bookGreen: book("#7ed37a", "#ffffff"),
    bookPurple: book("#b07cf0", "#ffe27a"),
    bookPink: book("#ff7fb3", "#ffffff", '<path d="M36 64 c-6 -6 -14 -2 -12 4 c1 4 7 8 12 12 c5 -4 11 -8 12 -12 c2 -6 -6 -10 -12 -4 z" fill="#fff6c8" stroke-width="2.4" transform="translate(-4 -12)"/>'),

    /* ---------- desk containers ---------- */
    pencilCase: [150, 66, g('<path d="M10 22 Q10 8 26 8 L124 8 Q140 8 140 22 L140 46 Q140 60 124 60 L26 60 Q10 60 10 46 Z" fill="#b48cff"/>' +
      '<path d="M14 18 Q75 30 136 18" stroke-width="2.5"/><path d="M20 22 l4 -6 M30 24 l4 -6 M40 25 l4 -6 M50 26 l4 -6 M60 27 l4 -6 M70 27 l4 -6 M80 27 l4 -6 M90 26 l4 -6 M100 25 l4 -6 M110 24 l4 -6 M120 22 l4 -6" stroke-width="1.8"/>' +
      '<rect x="128" y="12" width="12" height="20" rx="4" fill="#ffd36b"/>' +
      '<path d="M60 44 c-4 -4 -10 -1 -8 3 c1 3 5 5 8 8 c3 -3 7 -5 8 -8 c2 -4 -4 -7 -8 -3 z" fill="#ff7fb3" stroke-width="2"/>' +
      '<path d="M88 40 l2 5 5 1 -4 3 1 5 -4 -2 -4 2 1 -5 -4 -3 5 -1 z" fill="#ffe27a" stroke-width="2"/>')],
    penCup: [64, 86, g('<path d="M8 10 L56 10 L52 80 Q32 86 12 80 Z" fill="#6fd6cf"/>' +
      '<ellipse cx="32" cy="10" rx="24" ry="6" fill="#3fb5ad"/>' +
      '<path d="M22 40 l2 5 5 1 -4 3 1 5 -4 -2 -4 2 1 -5 -4 -3 5 -1 z M42 56 l2 5 5 1 -4 3 1 5 -4 -2 -4 2 1 -5 -4 -3 5 -1 z" fill="#ffffff" stroke-width="2"/>')],
    stickerTin: [88, 54, g('<rect x="6" y="16" width="76" height="32" rx="10" fill="#ffd36b"/>' +
      '<rect x="4" y="8" width="80" height="16" rx="8" fill="#ffb84d"/>' +
      '<path d="M44 26 l3 6 7 1 -5 4 1 7 -6 -3 -6 3 1 -7 -5 -4 7 -1 z" fill="#ffffff" stroke-width="2"/>')],
    basket: [124, 84, g('<path d="M30 30 Q62 -10 94 30" stroke-width="5"/>' +
      '<path d="M6 30 L118 30 L104 78 L20 78 Z" fill="#e7b77a"/>' +
      '<path d="M12 44 h100 M16 58 h92 M40 30 l4 48 M62 30 v48 M84 30 l-4 48" stroke-width="2" stroke-opacity=".6"/>' +
      '<rect x="4" y="26" width="116" height="10" rx="5" fill="#ff9fb8"/>')],
    bin: [84, 104, g('<path d="M10 16 L74 16 L66 98 L18 98 Z" fill="#ff9fb8"/>' +
      '<rect x="4" y="8" width="76" height="12" rx="6" fill="#ff7fa8"/>' +
      '<path d="M28 30 L30 86 M42 30 L42 86 M56 30 L54 86" stroke-width="2.2" stroke-opacity=".5"/>')],
    diary: [96, 116, g('<rect x="12" y="6" width="78" height="104" rx="10" fill="#fff8ee"/>' +
      '<rect x="6" y="6" width="78" height="104" rx="10" fill="#9b6bff"/>' +
      '<line x1="18" y1="8" x2="18" y2="108" stroke-opacity=".5"/>' +
      '<path d="M50 50 c-10 -10 -24 -3 -20 6 c2 6 12 12 20 18 c8 -6 18 -12 20 -18 c4 -9 -10 -16 -20 -6 z" fill="#ff7fb3"/>' +
      '<rect x="78" y="48" width="14" height="22" rx="4" fill="#ffd36b"/>' +
      '<g stroke="none" fill="#ffe27a"><circle cx="30" cy="22" r="2.4"/><circle cx="70" cy="90" r="2.4"/><circle cx="34" cy="92" r="2"/><circle cx="68" cy="24" r="2"/></g>' +
      '<text x="45" y="98" text-anchor="middle" font-family="Caveat Brush, Fredoka, sans-serif" font-size="15" fill="#ffffff" stroke="none">My Diary</text>')],
    cloth: [80, 60, g('<path d="M8 14 Q30 4 50 10 Q70 4 74 18 Q78 34 72 48 Q50 58 28 52 Q8 56 6 40 Q2 26 8 14 Z" fill="#7fe0d9"/>' +
      '<path d="M18 22 h40 M16 32 h48 M20 42 h38" stroke-width="2" stroke-opacity=".4"/>')],

    /* ---------- bedroom items ---------- */
    leoPurple: leotard("#b07cf0"),
    leoSparkle: leotard("#7b4fd6", '<g stroke="none" fill="#ffe27a"><path d="M30 44 l2 4 4 1 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -1 z"/><path d="M46 60 l2 4 4 1 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -1 z"/><circle cx="34" cy="74" r="2"/><circle cx="48" cy="40" r="2"/><circle cx="26" cy="58" r="1.6"/></g>'),
    jacket: [96, 96, g('<path d="M30 10 Q48 22 66 10 L84 20 L94 64 L80 68 L74 44 L74 90 L22 90 L22 44 L16 68 L2 64 L12 20 Z" fill="#c9b4ff"/>' +
      '<path d="M48 22 V90" /><path d="M36 12 Q48 30 60 12" fill="#9b6bff"/><circle cx="54" cy="36" r="2.4" fill="' + O + '" stroke="none"/>' +
      '<path d="M28 58 h12 M56 58 h12" stroke-width="2.4"/>')],
    danceBag: [116, 92, g('<path d="M34 34 Q58 -6 82 34" stroke-width="6"/>' +
      '<path d="M12 40 Q12 30 24 30 L92 30 Q104 30 104 40 L108 80 Q108 88 98 88 L18 88 Q8 88 8 80 Z" fill="#9b6bff"/>' +
      '<path d="M14 46 Q58 54 102 46" stroke-width="2.5"/>' +
      '<path d="M58 70 c-6 -6 -14 -2 -12 4 c1 3 6 6 12 10 c6 -4 11 -7 12 -10 c2 -6 -6 -10 -12 -4 z" fill="#ff7fb3" stroke-width="2"/>')],
    rosette: [62, 104, g('<path d="M22 50 L12 100 L24 92 L30 102 L34 52 Z" fill="#5aa9ff"/><path d="M40 50 L50 100 L38 92 L32 102 L28 52 Z" fill="#7cc4ff"/>' +
      (function () { var s = ""; for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; s += '<circle cx="' + (31 + Math.cos(a) * 19).toFixed(1) + '" cy="' + (30 + Math.sin(a) * 19).toFixed(1) + '" r="8" fill="#5aa9ff"/>'; } return s; })() +
      '<circle cx="31" cy="30" r="15" fill="#ffe27a"/><text x="31" y="36" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="16" fill="' + O + '" stroke="none">1</text>')],
    medal: [54, 104, g('<path d="M10 4 L26 60 L34 58 L22 4 Z" fill="#ff5d7a"/><path d="M44 4 L28 60 L20 58 L32 4 Z" fill="#c9b4ff"/>' +
      '<circle cx="27" cy="76" r="22" fill="#ffd36b"/><circle cx="27" cy="76" r="14" fill="#ffe9a8" stroke-width="2"/>' +
      '<path d="M27 68 l2.5 5 5.5 .8 -4 3.8 1 5.4 -5 -2.6 -5 2.6 1 -5.4 -4 -3.8 5.5 -.8 z" fill="#ffb84d" stroke-width="1.6"/>')],
    bottle: [38, 96, g('<rect x="12" y="4" width="14" height="12" rx="4" fill="#ff7fb3"/>' +
      '<path d="M8 22 Q8 14 16 14 L22 14 Q30 14 30 22 L32 86 Q32 92 26 92 L12 92 Q6 92 6 86 Z" fill="#d6efff"/>' +
      '<path d="M7 40 h24" stroke-opacity=".4"/>' +
      '<path d="M19 66 c-4 -4 -9 -1 -8 3 c1 3 4 5 8 8 c4 -3 7 -5 8 -8 c1 -4 -4 -7 -8 -3 z" fill="#ff7fb3" stroke-width="2"/>')],
    bowPurple: bow("#b07cf0", "#8a5cf6"),
    bowPink: bow("#ff8fc0", "#ff4fa3"),
    scrunchieBlue: scrunchie("#8ec5ff", "#5aa9ff"),
    scrunchiePink: scrunchie("#ffb3d1", "#ff7fb3"),
    hairTies: [70, 44, g('<ellipse cx="18" cy="22" rx="12" ry="14" stroke="#ff5d7a" stroke-width="5"/><ellipse cx="38" cy="22" rx="12" ry="14" stroke="#8a5cf6" stroke-width="5"/><ellipse cx="56" cy="22" rx="10" ry="12" stroke="#3fcf8e" stroke-width="5"/>')],
    socks: [76, 76, g('<path d="M14 6 L32 6 L32 44 Q32 60 18 66 Q6 70 4 60 Q2 52 14 46 Z" fill="#ffffff"/><path d="M14 6 h18 v10 h-18 z" fill="#ff7fb3"/>' +
      '<path d="M44 10 L62 10 L62 48 Q62 64 48 70 Q36 74 34 64 Q32 56 44 50 Z" fill="#ffffff"/><path d="M44 10 h18 v10 h-18 z" fill="#b07cf0"/>')],
    towel: [88, 56, g('<path d="M6 16 Q30 2 52 12 Q72 4 82 14 L84 44 Q62 54 42 46 Q22 54 4 44 Z" fill="#ffb3c8"/>' +
      '<path d="M6 36 Q24 44 42 38 Q62 44 84 36" stroke="#ffffff" stroke-width="4"/>')],
    trophy: [70, 92, g('<path d="M18 8 h34 v22 a17 17 0 0 1 -34 0 z" fill="#ffd36b"/>' +
      '<path d="M18 14 h-10 q0 18 14 20 M52 14 h10 q0 18 -14 20" />' +
      '<rect x="30" y="46" width="10" height="16" fill="#ffd36b"/><rect x="18" y="62" width="34" height="10" rx="3" fill="#ffb84d"/><rect x="14" y="72" width="42" height="14" rx="3" fill="#b07cf0"/>' +
      '<path d="M35 14 l2.5 5 5.5 .8 -4 3.8 1 5.4 -5 -2.6 -5 2.6 1 -5.4 -4 -3.8 5.5 -.8 z" fill="#ffffff" stroke-width="1.6"/>')],
    hairBox: [116, 74, g('<rect x="8" y="20" width="100" height="50" rx="8" fill="#ff9fc8"/>' +
      '<rect x="4" y="12" width="108" height="16" rx="6" fill="#ff7fb3"/>' +
      '<path d="M58 12 L42 2 Q38 12 42 22 Z M58 12 L74 2 Q78 12 74 22 Z" fill="#b07cf0" stroke-width="2.4"/>' +
      '<text x="58" y="56" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="16" fill="#ffffff" stroke="none">HAIR</text>')],
    laundry: [104, 104, g('<path d="M10 22 L94 22 L86 98 L18 98 Z" fill="#9ee6d8"/>' +
      '<path d="M16 38 h72 M18 54 h68 M20 70 h64 M22 86 h60" stroke-width="2" stroke-opacity=".45"/>' +
      '<rect x="4" y="14" width="96" height="14" rx="7" fill="#6fd6cf"/>')],
    broom: [60, 120, g('<rect x="27" y="2" width="6" height="70" rx="3" fill="#e7b77a"/>' +
      '<path d="M18 72 L42 72 L54 116 L6 116 Z" fill="#ffd36b"/><path d="M16 86 h28 M14 100 h32" stroke-width="2" stroke-opacity=".5"/>' +
      '<rect x="18" y="66" width="24" height="10" rx="3" fill="#ff7fb3"/>')],

    /* ---------- hall (pack the bag) ---------- */
    bagOpen: [230, 136, g('<path d="M70 44 Q115 -12 160 44" stroke-width="7"/>' +
      '<path d="M18 50 Q18 36 34 36 L196 36 Q212 36 212 50 L220 120 Q220 130 208 130 L22 130 Q10 130 10 120 Z" fill="#9b6bff"/>' +
      '<ellipse cx="115" cy="42" rx="92" ry="10" fill="#5b27b8"/>' +
      '<path d="M115 98 c-8 -8 -20 -3 -17 6 c2 5 9 9 17 14 c8 -5 15 -9 17 -14 c3 -9 -9 -14 -17 -6 z" fill="#ff7fb3" stroke-width="2.4"/>')],
    bagZipped: [230, 136, g('<path d="M70 44 Q115 -12 160 44" stroke-width="7"/>' +
      '<path d="M18 50 Q18 36 34 36 L196 36 Q212 36 212 50 L220 120 Q220 130 208 130 L22 130 Q10 130 10 120 Z" fill="#9b6bff"/>' +
      '<path d="M22 44 Q115 54 208 44" stroke-width="3"/><path d="M30 48 l3 -6 M44 49 l3 -6 M58 50 l3 -6 M72 50 l3 -6 M86 51 l3 -6 M100 51 l3 -6 M114 51 l3 -6 M128 51 l3 -6 M142 50 l3 -6 M156 50 l3 -6 M170 49 l3 -6 M184 48 l3 -6" stroke-width="1.8"/>' +
      '<rect x="196" y="40" width="14" height="22" rx="4" fill="#ffd36b"/>' +
      '<path d="M115 98 c-8 -8 -20 -3 -17 6 c2 5 9 9 17 14 c8 -5 15 -9 17 -14 c3 -9 -9 -14 -17 -6 z" fill="#ff7fb3" stroke-width="2.4"/>')],
    toyBox: [134, 104, g('<rect x="8" y="26" width="118" height="74" rx="8" fill="#7cc4ff"/>' +
      '<rect x="4" y="16" width="126" height="16" rx="6" fill="#5aa9ff"/>' +
      '<text x="67" y="74" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="22" fill="#ffffff" stroke="none">TOYS</text>' +
      '<circle cx="22" cy="88" r="4" fill="#ffe27a" stroke-width="2"/><circle cx="112" cy="88" r="4" fill="#ff7fb3" stroke-width="2"/>')],
    hairbrush: [44, 116, g('<rect x="17" y="54" width="10" height="58" rx="5" fill="#ff7fb3"/>' +
      '<ellipse cx="22" cy="30" rx="18" ry="26" fill="#c9b4ff"/><ellipse cx="22" cy="30" rx="11" ry="18" fill="#fff6f8" stroke-width="2"/>' +
      '<g stroke="none" fill="' + O + '"><circle cx="18" cy="22" r="1.5"/><circle cx="26" cy="22" r="1.5"/><circle cx="18" cy="32" r="1.5"/><circle cx="26" cy="32" r="1.5"/><circle cx="22" cy="27" r="1.5"/><circle cx="22" cy="38" r="1.5"/></g>')],
    snackBox: [84, 60, g('<rect x="6" y="18" width="72" height="38" rx="8" fill="#9ee6d8"/><rect x="4" y="10" width="76" height="14" rx="6" fill="#ff7fb3"/>' +
      '<rect x="32" y="4" width="20" height="10" rx="4" fill="#ffd36b"/><circle cx="28" cy="38" r="7" fill="#ff5d7a" stroke-width="2"/><path d="M48 32 q6 -4 12 2 q-2 8 -12 8 z" fill="#ffd36b" stroke-width="2"/>')],
    teddy: [72, 78, g('<circle cx="16" cy="14" r="10" fill="#d7a26b"/><circle cx="56" cy="14" r="10" fill="#d7a26b"/>' +
      '<ellipse cx="36" cy="56" rx="22" ry="18" fill="#d7a26b"/><circle cx="36" cy="30" r="20" fill="#e4b47c"/>' +
      '<ellipse cx="36" cy="38" rx="8" ry="6" fill="#f6dca9" stroke-width="2"/><circle cx="29" cy="26" r="2.4" fill="' + O + '" stroke="none"/><circle cx="43" cy="26" r="2.4" fill="' + O + '" stroke="none"/><circle cx="36" cy="36" r="2.4" fill="' + O + '" stroke="none"/>' +
      '<path d="M28 48 l8 4 8 -4" stroke="#ff7fb3" stroke-width="4"/>')],
    slime: [56, 70, g('<rect x="10" y="22" width="36" height="44" rx="8" fill="#b6f0a4"/><rect x="8" y="10" width="40" height="14" rx="5" fill="#ff7fb3"/>' +
      '<path d="M10 36 q8 8 18 0 q8 -8 18 0" stroke="#7ed37a" stroke-width="3"/><text x="28" y="56" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="11" fill="' + O + '" stroke="none">SLIME</text>')],
    ball: [62, 62, g('<circle cx="31" cy="31" r="26" fill="#ffe27a"/><path d="M5 31 Q31 18 57 31 M31 5 Q20 31 31 57" stroke="#ff5d7a" stroke-width="4"/>')],
    starBadge: [90, 90, g('<path d="M45 6 l11 23 25 3 -18 17 5 25 -23 -12 -23 12 5 -25 -18 -17 25 -3 z" fill="#ffd36b"/>' +
      '<circle cx="36" cy="40" r="2.6" fill="' + O + '" stroke="none"/><circle cx="54" cy="40" r="2.6" fill="' + O + '" stroke="none"/><path d="M38 50 q7 6 14 0" stroke-width="2.4"/>')],

    /* ---------- v2 desk additions ---------- */
    stickerBox: [120, 84, g('<rect x="8" y="24" width="104" height="56" rx="10" fill="#ffd36b"/>' +
      '<rect x="4" y="12" width="112" height="20" rx="8" fill="#ffb84d"/>' +
      '<rect x="18" y="40" width="84" height="26" rx="8" fill="#ffffff"/>' +
      '<text x="60" y="59" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="17" fill="#e2661c" stroke="none">STICKERS</text>' +
      '<path d="M20 20 l2 4 4 1 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -1 z M100 20 l2 4 4 1 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -1 z" fill="#ffffff" stroke-width="1.6"/>')],
    starStickers: [62, 72, g('<rect x="4" y="4" width="54" height="64" rx="8" fill="#e8f7ff"/>' +
      '<path d="M18 12 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 z" fill="#ff7fb3" stroke-width="2"/>' +
      '<path d="M44 12 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 z" fill="#ffd36b" stroke-width="2"/>' +
      '<path d="M18 40 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 z" fill="#9ee6d8" stroke-width="2"/>' +
      '<path d="M44 40 l3 7 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 z" fill="#c9b4ff" stroke-width="2"/>')],
    heartSticker: [52, 48, g('<path d="M26 14 c-8 -10 -22 -4 -20 6 c2 9 12 15 20 22 c8 -7 18 -13 20 -22 c2 -10 -12 -16 -20 -6 z" fill="#ff7fb3"/>' +
      '<path d="M14 16 q2 -4 6 -3" stroke="#ffffff" stroke-width="2.4"/>')],
    glue: [28, 96, g('<rect x="4" y="4" width="20" height="24" rx="6" fill="#ff5d7a"/><rect x="4" y="26" width="20" height="66" rx="5" fill="#ffffff"/>' +
      '<rect x="4" y="44" width="20" height="24" fill="#5aa9ff"/><text x="14" y="61" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="9" fill="#ffffff" stroke="none">GLUE</text>')],
    scissors: [56, 92, g('<path d="M24 46 L34 4 M32 46 L22 4" stroke-width="5"/><path d="M24 46 L34 4 M32 46 L22 4" stroke="#d9d4e6" stroke-width="2.4"/>' +
      '<ellipse cx="17" cy="68" rx="11" ry="16" fill="#fff" stroke="#8a5cf6" stroke-width="6"/><ellipse cx="39" cy="68" rx="11" ry="16" fill="#fff" stroke="#8a5cf6" stroke-width="6"/><circle cx="28" cy="46" r="3" fill="' + O + '" stroke="none"/>')],
    ipad: [76, 100, g('<rect x="4" y="4" width="68" height="92" rx="10" fill="#ffd0e4"/><rect x="11" y="12" width="54" height="74" rx="4" fill="#3a2c5e"/>' +
      '<g class="charge-off"><rect x="24" y="40" width="26" height="14" rx="3" stroke="#ffffff" stroke-width="2.4"/><rect x="50" y="44" width="3" height="6" fill="#ffffff" stroke="none"/><rect x="27" y="43" width="5" height="8" fill="#ff5d7a" stroke="none"/></g>' +
      '<g class="charge-on"><rect x="24" y="40" width="26" height="14" rx="3" stroke="#ffffff" stroke-width="2.4"/><rect x="50" y="44" width="3" height="6" fill="#ffffff" stroke="none"/><rect x="27" y="43" width="20" height="8" fill="#3fcf8e" stroke="none"/><path d="M39 30 l-6 10 h6 l-4 10" stroke="#ffe27a" stroke-width="2.6"/></g>' +
      '<circle cx="38" cy="91" r="2" fill="' + O + '" stroke="none"/>')],
    charger: [96, 56, g('<path d="M8 48 Q30 30 50 44 T92 36" stroke="#ffffff" stroke-width="5"/><path d="M8 48 Q30 30 50 44 T92 36" stroke-width="1.5"/>' +
      '<rect x="34" y="20" width="30" height="30" rx="7" fill="#ffffff"/><path d="M45 26 l-5 10 h7 l-4 9" stroke="#3fcf8e" stroke-width="3"/>' +
      '<rect x="84" y="28" width="10" height="16" rx="3" fill="#d9d4e6"/>')],
    plantDroopy: [80, 112, g('<path d="M40 64 Q38 46 30 40 Q20 36 12 46 M40 64 Q44 46 54 44 Q64 44 70 56 M40 64 Q40 48 42 36 Q44 30 50 30" stroke="#a3a35a" stroke-width="4"/>' +
      '<path d="M12 46 q-2 10 6 12 q2 -8 -6 -12 z M70 56 q4 10 -4 12 q-4 -6 4 -12 z M50 30 q8 2 6 10 q-8 -2 -6 -10 z" fill="#c9c27a"/>' +
      '<path d="M16 64 L64 64 L58 108 L22 108 Z" fill="#ff9f7a"/><rect x="12" y="60" width="56" height="12" rx="4" fill="#ff8a5c"/>' +
      '<path d="M30 88 q4 -3 8 0 M42 88 q4 -3 8 0" stroke-width="2.2"/><path d="M34 98 q6 -4 12 0" stroke-width="2.2"/>')],
    plantHappy: [80, 112, g('<path d="M40 64 V30 M40 52 Q26 44 18 30 M40 48 Q54 40 62 26" stroke="#3fae5f" stroke-width="4"/>' +
      '<path d="M18 30 q-10 -4 -8 -14 q10 2 8 14 z M62 26 q10 -6 14 2 q-8 8 -14 -2 z M30 44 q-12 2 -14 -8 q12 -2 14 8 z M50 40 q12 -2 14 8 q-12 2 -14 -8 z" fill="#7ed37a"/>' +
      '<circle cx="40" cy="20" r="9" fill="#ff7fb3"/><circle cx="40" cy="20" r="3.6" fill="#ffe27a"/><circle cx="18" cy="22" r="6" fill="#c9b4ff"/><circle cx="64" cy="18" r="6" fill="#ffd36b"/>' +
      '<path d="M16 64 L64 64 L58 108 L22 108 Z" fill="#ff9f7a"/><rect x="12" y="60" width="56" height="12" rx="4" fill="#ff8a5c"/>' +
      '<circle cx="32" cy="86" r="2.4" fill="' + O + '" stroke="none"/><circle cx="48" cy="86" r="2.4" fill="' + O + '" stroke="none"/><path d="M34 94 q6 6 12 0" stroke-width="2.2"/>')],
    wateringCan: [100, 70, g('<path d="M62 30 L94 10 L96 16 L68 42" fill="#7cc4ff"/><ellipse cx="95" cy="12" rx="5" ry="7" fill="#5aa9ff" transform="rotate(-30 95 12)"/>' +
      '<path d="M14 24 L66 24 L62 64 L18 64 Z" fill="#7cc4ff"/><path d="M14 30 Q0 34 4 46 Q8 56 18 52" stroke-width="5"/>' +
      '<path d="M22 24 Q40 4 58 24" stroke-width="4"/><path d="M30 44 c-4 -4 -9 -1 -8 3 c1 3 4 5 8 8 c4 -3 7 -5 8 -8 c1 -4 -4 -7 -8 -3 z" fill="#ff7fb3" stroke-width="2"/>')],
    headphones: [90, 80, g('<path d="M16 50 Q16 8 45 8 Q74 8 74 50" stroke-width="9"/><path d="M16 50 Q16 8 45 8 Q74 8 74 50" stroke="#c9b4ff" stroke-width="4.5"/>' +
      '<rect x="4" y="42" width="22" height="32" rx="9" fill="#9b6bff"/><rect x="64" y="42" width="22" height="32" rx="9" fill="#9b6bff"/>' +
      '<path d="M10 54 h10 M70 54 h10" stroke="#ff7fb3" stroke-width="3"/>')],
    wallHook: [40, 40, g('<rect x="6" y="6" width="28" height="12" rx="5" fill="#ffffff"/><path d="M20 18 V28 Q20 36 28 34" stroke-width="5"/><path d="M20 18 V28 Q20 36 28 34" stroke="#ffd36b" stroke-width="2"/>')],

    /* ---------- v2 bedroom additions ---------- */
    towelRail: [150, 30, g('<rect x="8" y="10" width="134" height="9" rx="4.5" fill="#ffffff"/><rect x="2" y="4" width="12" height="22" rx="4" fill="#d9d4e6"/><rect x="136" y="4" width="12" height="22" rx="4" fill="#d9d4e6"/>')],
    towelHung: [88, 96, g('<path d="M8 6 L80 6 L78 88 Q44 94 10 88 Z" fill="#ffb3c8"/><path d="M8 6 L80 6 L80 18 L8 18 Z" fill="#ff9fb8"/>' +
      '<path d="M12 70 Q44 76 76 70" stroke="#ffffff" stroke-width="4"/><path d="M12 78 Q44 84 76 78" stroke="#ffffff" stroke-width="3"/>')],
    picture: [92, 76, g('<path d="M30 12 L46 2 L62 12" stroke-width="2.4"/><rect x="4" y="12" width="84" height="60" rx="5" fill="#ffd36b"/><rect x="12" y="20" width="68" height="44" rx="2" fill="#bfe8ff"/>' +
      '<path d="M12 56 L32 38 L46 50 L58 40 L80 58 L80 64 L12 64 Z" fill="#7ed37a" stroke-width="2.4"/><circle cx="64" cy="30" r="6" fill="#ffe27a" stroke-width="2"/>')],
    lamp: [64, 110, g('<path d="M12 46 L22 6 L42 6 L52 46 Z" fill="#c9b4ff"/><path d="M14 38 h36" stroke="#ffffff" stroke-width="3"/>' +
      '<rect x="28" y="46" width="8" height="46" rx="3" fill="#ffd36b"/><ellipse cx="32" cy="98" rx="22" ry="8" fill="#ff9fc8"/>')],
    messyBed: [300, 220, g('<path d="M30 80 Q60 54 110 70 Q150 50 200 76 Q250 58 292 92 L296 200 Q240 214 180 200 Q120 216 60 202 Q24 206 8 186 Q2 130 30 80 Z" fill="#a77ee8"/>' +
      '<path d="M60 96 Q90 120 70 150 M120 86 Q150 116 130 160 M190 92 Q210 130 240 120 M100 176 Q150 160 210 182 M240 150 Q262 170 280 160" stroke-opacity=".55" stroke-width="3"/>' +
      '<path d="M8 186 Q-4 210 20 216 Q40 220 60 202" fill="#9566de"/>' +
      '<path d="M168 20 Q200 6 238 22 Q262 34 252 54 Q220 66 186 56 Q160 46 168 20 Z" fill="#ffffff" transform="rotate(-14 210 38)"/>' +
      '<path d="M190 34 q20 4 40 0" stroke-opacity=".4" stroke-width="2.4" transform="rotate(-14 210 38)"/>')],
    hand: [64, 72, g('<path d="M18 40 V14 a5 5 0 0 1 10 0 V34 V8 a5 5 0 0 1 10 0 V34 V12 a5 5 0 0 1 10 0 V36 V22 a5 5 0 0 1 10 0 V48 Q58 68 36 68 Q20 68 12 56 L4 42 a5 5 0 0 1 9 -5 Z" fill="#f6d2b8"/>')],

    /* ---------- round 3 ---------- */
    bookBag: bag(false), bookBagOpen: bag(true),
    squishyBox: [150, 84, g('<rect x="6" y="20" width="138" height="60" rx="10" fill="#ffd0e4"/>' +
      '<rect x="2" y="10" width="146" height="18" rx="8" fill="#ff9fc8"/>' +
      '<rect x="16" y="36" width="118" height="30" rx="10" fill="#ffffff"/>' +
      '<text x="75" y="58" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="18" fill="#e00858" stroke="none">SQUISHIES</text>' +
      '<circle cx="14" cy="50" r="4" fill="#ffe27a" stroke-width="1.6"/><circle cx="136" cy="50" r="4" fill="#9ee6d8" stroke-width="1.6"/>')],
    sqButter: squishy('<path d="M10 30 L30 14 L86 14 L66 30 Z" fill="url(#gid-t)"/><path d="M66 30 L86 14 L86 56 L66 72 Z" fill="#f2c23a"/><rect x="10" y="30" width="56" height="42" rx="4" fill="url(#gid-b)"/>' +
      '<rect x="15" y="34" width="46" height="13" rx="3" fill="#ffffff" stroke-width="1.6"/><text x="38" y="44.5" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="9.5" fill="#3a6ad6" stroke="none">BUTTER</text>' +
      face(38, 60, 1) + '<path d="M14 66 v-12" stroke="#ffffff" stroke-opacity=".75" stroke-width="2.4"/>',
      [96, 80], '<linearGradient id="gid-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2a8"/><stop offset="1" stop-color="#ffd84d"/></linearGradient><linearGradient id="gid-t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff9d6"/><stop offset="1" stop-color="#ffe680"/></linearGradient>'),
    sqBlob: squishy('<path d="M10 60 Q6 20 40 12 Q74 20 70 60 Q68 70 40 70 Q12 70 10 60 Z" fill="url(#gid-r)"/>' + face(40, 46, 1.15) + gloss(26, 26, 9, 6),
      [80, 76], radial("gid-r", "#f1d6ff", "#b98cf2")),
    sqBerry: squishy('<path d="M40 22 C14 16 4 34 10 50 C16 64 32 72 40 72 C48 72 64 64 70 50 C76 34 66 16 40 22 Z" fill="url(#gid-r)"/>' +
      '<path d="M24 20 L32 8 L40 16 L48 8 L56 20 Q40 28 24 20 Z" fill="#7ed37a"/>' +
      '<g stroke="none" fill="#fff3a8"><ellipse cx="22" cy="40" rx="1.8" ry="2.6"/><ellipse cx="58" cy="40" rx="1.8" ry="2.6"/><ellipse cx="26" cy="58" rx="1.8" ry="2.6"/><ellipse cx="54" cy="58" rx="1.8" ry="2.6"/><ellipse cx="40" cy="64" rx="1.8" ry="2.6"/></g>' +
      face(40, 46, 1) + gloss(26, 32, 7, 5), [80, 76], radial("gid-r", "#ffb3bf", "#ff4d6d")),
    sqBun: squishy('<path d="M8 56 Q8 26 40 22 Q72 26 72 56 Q72 68 40 68 Q8 68 8 56 Z" fill="url(#gid-r)"/>' +
      '<path d="M40 22 q-6 8 -14 10 M40 22 q6 8 14 10 M40 22 v10" stroke-width="2" stroke-opacity=".5"/>' + face(40, 50, 1) + gloss(24, 36, 7, 5),
      [80, 72], radial("gid-r", "#fffaf0", "#f3d9b8")),
    shoe: [92, 52, g('<path d="M6 40 Q4 18 22 14 Q34 12 40 22 Q52 28 74 30 Q88 32 88 42 L88 46 L6 46 Z" fill="#ffffff"/>' +
      '<path d="M6 40 h82 v6 h-82 z" fill="#ff9fc8"/><path d="M22 14 Q30 26 40 22" fill="#b07cf0"/><path d="M44 26 l4 -6 M52 28 l4 -6 M60 29 l4 -6" stroke="#b07cf0" stroke-width="2.6"/>' +
      '<path d="M66 34 q8 0 14 4" stroke="#ff7fb3" stroke-width="2.4"/>')],
    hairspray: [36, 104, g('<rect x="10" y="4" width="16" height="16" rx="4" fill="#ff7fb3"/><rect x="14" y="0" width="8" height="6" rx="2" fill="#d9d4e6"/>' +
      '<rect x="5" y="18" width="26" height="82" rx="8" fill="#c9b4ff"/><rect x="5" y="40" width="26" height="38" fill="#ffffff"/>' +
      '<text x="18" y="56" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="8" fill="#5b27b8" stroke="none">HAIR</text><text x="18" y="68" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="7" fill="#5b27b8" stroke="none">SPRAY</text>')],
    leggings: [70, 104, g('<path d="M10 6 H60 L64 98 H44 L36 34 L28 98 H8 Z" fill="#9b6bff"/><path d="M10 6 H60 V16 H10 Z" fill="#7b4fd6"/><path d="M20 40 l4 50 M50 40 l-4 50" stroke-opacity=".3" stroke-width="2"/>')],
    topLeggings: [76, 112, g('<g class="hanger"><path d="M38 12 v-5 a5 5 0 1 1 5 -5" /><path d="M10 22 L38 10 L66 22 Z" fill="#e8dcc6"/></g>' +
      '<path d="M22 18 Q38 28 54 18 L58 26 Q58 40 56 46 L20 46 Q18 40 18 26 Z" fill="#c9a0ff"/>' +
      '<path d="M20 52 H56 L60 108 H44 L38 70 L32 108 H16 Z" fill="#9b6bff"/><path d="M20 52 H56 V58 H20 Z" fill="#7b4fd6"/>')],
    bedside: [104, 92, g('<rect x="6" y="8" width="92" height="12" rx="4" fill="#fff8ee"/><rect x="12" y="20" width="80" height="54" rx="4" fill="#f4e6d8"/>' +
      '<rect x="20" y="28" width="64" height="20" rx="3" fill="#fff8ee"/><circle cx="52" cy="38" r="3" fill="#ffd36b"/>' +
      '<path d="M18 74 v14 M86 74 v14" stroke-width="5"/>')],
    physiePhoto: [112, 88, g('<path d="M40 12 L56 2 L72 12" stroke-width="2.4"/><rect x="4" y="12" width="104" height="72" rx="6" fill="#ff9fc8"/><rect x="12" y="20" width="88" height="56" rx="3" fill="#fff0f6"/>' +
      girl(30, "#5aa9ff", "#f2d06b") + girl(56, "#9b6bff", "#a0522d") + girl(82, "#ff7fb3", "#7a4a2a") +
      '<path d="M14 72 h84" stroke="#e8c7d8" stroke-width="2"/>')],
    towelTerry: [96, 64, g('<path d="M6 16 Q26 4 48 12 Q70 2 90 12 L90 50 Q70 60 48 52 Q26 62 6 52 Z" fill="#7fd6e0"/>' +
      '<path d="M6 16 Q26 4 48 12 Q70 2 90 12 L90 20 Q70 10 48 20 Q26 12 6 24 Z" fill="#ffffff"/>' +
      '<path d="M6 44 Q26 54 48 46 Q70 54 90 42 L90 50 Q70 60 48 52 Q26 62 6 52 Z" fill="#ffffff"/>' +
      '<path d="M6 30 Q26 38 48 30 Q70 36 90 28" stroke="#ff7fb3" stroke-width="3.5"/>' +
      '<g stroke="#4fb3c0" stroke-width="1.6" stroke-opacity=".9"><path d="M16 34 q2 -3 4 0 M28 36 q2 -3 4 0 M40 34 q2 -3 4 0 M56 34 q2 -3 4 0 M68 32 q2 -3 4 0 M80 31 q2 -3 4 0 M20 42 q2 -3 4 0 M34 42 q2 -3 4 0 M50 41 q2 -3 4 0 M64 40 q2 -3 4 0 M76 39 q2 -3 4 0"/></g>')],
    towelHung2: [88, 96, g('<path d="M8 6 L80 6 L78 88 Q44 94 10 88 Z" fill="#7fd6e0"/><path d="M8 6 L80 6 L80 18 L8 18 Z" fill="#5fc6d2"/>' +
      '<path d="M10 64 Q44 70 78 64 L78 76 Q44 82 10 76 Z" fill="#ffffff"/><path d="M10 50 Q44 56 78 50" stroke="#ff7fb3" stroke-width="3.5"/>' +
      '<g stroke="#4fb3c0" stroke-width="1.6"><path d="M18 30 q2 -3 4 0 M34 32 q2 -3 4 0 M50 30 q2 -3 4 0 M64 32 q2 -3 4 0 M24 42 q2 -3 4 0 M42 42 q2 -3 4 0 M58 42 q2 -3 4 0"/></g>')],
    dino: [92, 76, g('<path d="M14 58 Q8 34 30 30 Q38 10 56 12 Q72 14 72 30 Q86 32 86 46 Q90 66 70 68 L22 68 Q12 66 14 58 Z" fill="#8edb7a"/>' +
      '<path d="M16 40 l2 -10 6 6 3 -10 6 6 4 -10 5 9" fill="#ffd36b" stroke-width="2.2"/>' +
      '<path d="M86 50 q8 4 4 12" fill="#8edb7a"/><ellipse cx="44" cy="54" rx="14" ry="9" fill="#d9f5c9" stroke-width="2"/>' +
      '<circle cx="62" cy="26" r="3" fill="' + O + '" stroke="none"/><path d="M58 34 q4 3 8 0" stroke-width="2.2"/><ellipse cx="68" cy="32" rx="3.4" ry="2" fill="#ff9fb8" stroke="none"/>' +
      '<path d="M26 68 v6 M44 68 v6 M62 68 v6" stroke-width="5"/>')],
    doll: [60, 104, g('<path d="M10 40 Q6 8 30 6 Q54 8 50 40 Q52 58 44 62 L16 62 Q8 58 10 40 Z" fill="#f2b04e"/>' +
      '<circle cx="30" cy="30" r="15" fill="#fbe0c8"/><circle cx="25" cy="29" r="2.2" fill="' + O + '" stroke="none"/><circle cx="35" cy="29" r="2.2" fill="' + O + '" stroke="none"/><path d="M26 36 q4 3 8 0" stroke-width="2"/>' +
      '<path d="M16 18 Q30 10 44 18" fill="#f2b04e"/><path d="M18 48 L42 48 L52 92 L8 92 Z" fill="#ff7fb3"/><path d="M14 72 h32" stroke="#ffffff" stroke-width="3"/>' +
      '<path d="M18 92 v8 M42 92 v8" stroke-width="5"/><path d="M18 50 L8 70 M42 50 L52 70" stroke="#fbe0c8" stroke-width="5"/>')],
    teddyBear: [74, 82, g('<circle cx="16" cy="16" r="10" fill="#c98a52"/><circle cx="58" cy="16" r="10" fill="#c98a52"/><circle cx="16" cy="16" r="5" fill="#f6dca9" stroke-width="2"/><circle cx="58" cy="16" r="5" fill="#f6dca9" stroke-width="2"/>' +
      '<ellipse cx="37" cy="60" rx="24" ry="20" fill="#c98a52"/><circle cx="37" cy="32" r="21" fill="#d79a62"/><ellipse cx="37" cy="64" rx="12" ry="10" fill="#f6dca9" stroke-width="2"/>' +
      '<ellipse cx="37" cy="40" rx="8" ry="6" fill="#f6dca9" stroke-width="2"/><circle cx="30" cy="28" r="2.6" fill="' + O + '" stroke="none"/><circle cx="44" cy="28" r="2.6" fill="' + O + '" stroke="none"/><circle cx="37" cy="38" r="2.4" fill="' + O + '" stroke="none"/>' +
      '<path d="M26 50 L37 56 L48 50 L46 58 L37 54 L28 58 Z" fill="#ff7fb3" stroke-width="2"/>')]
  };

  A.shoeL = [92, 52, '<g transform="translate(92 0) scale(-1 1)">' + A.shoe[2] + "</g>"];

  /* smudges (no outline): [w, h, markup] */
  var S = {
    crumbs: [60, 40, '<g fill="#c98a4b"><circle cx="10" cy="12" r="4"/><circle cx="22" cy="24" r="3"/><circle cx="34" cy="10" r="3.5"/><circle cx="46" cy="28" r="4"/><circle cx="30" cy="32" r="2.6"/><circle cx="52" cy="12" r="2.4"/><circle cx="14" cy="32" r="2.6"/></g>'],
    ring: [60, 50, '<ellipse cx="30" cy="25" rx="22" ry="17" fill="none" stroke="#c0703f" stroke-opacity=".55" stroke-width="7"/>'],
    scribble: [70, 44, '<path d="M6 30 q8 -22 16 0 t16 0 t16 0 t12 -6" fill="none" stroke="#ff4fa3" stroke-width="5" stroke-linecap="round"/><path d="M10 14 q10 -10 22 2 t22 -2" fill="none" stroke="#5aa9ff" stroke-width="4" stroke-linecap="round"/>'],
    glitter: [60, 44, '<g fill="#b07cf0"><path d="M10 10 l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1 z"/><circle cx="34" cy="14" r="3"/><circle cx="48" cy="30" r="3.4" fill="#ff7fb3"/><circle cx="24" cy="34" r="2.6" fill="#ffd36b"/><circle cx="52" cy="10" r="2.4"/><circle cx="38" cy="36" r="2.2" fill="#5aa9ff"/></g>'],
    sticky: [56, 44, '<path d="M8 22 Q10 6 28 8 Q48 4 50 20 Q56 36 36 38 Q14 44 8 22 Z" fill="#ff8a5c" fill-opacity=".45"/>'],
    dust: [64, 46, '<g fill="#b9adc6" fill-opacity=".9"><circle cx="20" cy="26" r="13"/><circle cx="36" cy="20" r="14"/><circle cx="46" cy="30" r="11"/><circle cx="28" cy="34" r="10"/></g><g stroke="#8f84a0" stroke-width="2" stroke-linecap="round"><path d="M8 22 l-5 -3 M12 36 l-6 3 M56 24 l6 -3 M52 38 l6 4 M34 6 v-4"/></g><circle cx="30" cy="24" r="2" fill="#5d4f6e"/><circle cx="40" cy="24" r="2" fill="#5d4f6e"/>'],
    wrinkle: [70, 40, '<path d="M6 24 q10 -14 20 0 t20 0 t20 0" fill="none" stroke="#5b27b8" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/><path d="M14 34 q10 -8 20 0 t20 0" fill="none" stroke="#5b27b8" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>'],
    bits: [60, 40, '<g fill="#ffffff" stroke="#c9b4ff" stroke-width="2"><rect x="6" y="8" width="12" height="10" transform="rotate(18 12 13)"/><rect x="30" y="20" width="10" height="9" transform="rotate(-24 35 24)"/><rect x="44" y="6" width="10" height="8" transform="rotate(30 49 10)"/></g><circle cx="20" cy="32" r="3" fill="#ff7fb3"/><circle cx="52" cy="30" r="2.6" fill="#ffd36b"/>']
  };

  var uid = 0;
  function svg(entry, cls, par) {
    var body = entry[2];
    if (body.indexOf("gid-") !== -1) { uid++; body = body.replace(/gid-/g, "g" + uid + "-"); }
    entry = [entry[0], entry[1], body];
    return '<svg class="' + (cls || "") + '" viewBox="0 0 ' + entry[0] + " " + entry[1] + '" aria-hidden="true" focusable="false" preserveAspectRatio="' + (par || "xMidYMid meet") + '">' + entry[2] + "</svg>";
  }

  global.TidyArt = { sprites: A, smudges: S, svg: svg };
})(window);
