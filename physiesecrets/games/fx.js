(function (global) {
  "use strict";

  var STORAGE = "sapphire-physie-sound";
  var ctx = null;
  var enabled = true;
  var toggleBtn = null;

  try {
    enabled = localStorage.getItem(STORAGE) !== "off";
  } catch (err) {
    enabled = true;
  }

  function reducedMotion() {
    return !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function unlock() {
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return;
    if (!ctx) {
      try { ctx = new AC(); } catch (err) { ctx = null; return; }
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(function () { /* ignore */ });
    }
  }

  function setEnabled(on) {
    enabled = !!on;
    try { localStorage.setItem(STORAGE, enabled ? "on" : "off"); } catch (err) { /* ignore */ }
    syncToggle();
    if (enabled) unlock();
  }

  function syncToggle() {
    if (!toggleBtn) return;
    var on = !!enabled;
    toggleBtn.setAttribute("aria-pressed", on ? "true" : "false");
    toggleBtn.setAttribute("aria-label", on ? "Sound on" : "Sound off");
    toggleBtn.classList.toggle("is-off", !on);
  }

  function tone(freq, t0, dur, type, gain) {
    if (!enabled || !ctx) return;
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(gain || 0.1, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  function onCorrectWord() {
    unlock();
    if (!enabled || !ctx) return;
    var t = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
      tone(f, t + i * 0.07, 0.28, "triangle", 0.09);
    });
  }

  function onComplete() {
    unlock();
    if (!enabled || !ctx) return;
    var t = ctx.currentTime;
    var notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51];
    notes.forEach(function (f, i) {
      var last = i === notes.length - 1;
      tone(f, t + i * 0.11, last ? 0.7 : 0.35, last ? "triangle" : "square", last ? 0.13 : 0.07);
    });
  }

  function onMiss() {
    unlock();
    if (!enabled || !ctx) return;
    var t = ctx.currentTime;
    tone(392, t, 0.16, "sine", 0.05);
    tone(311, t + 0.09, 0.2, "sine", 0.04);
  }

  function popEl(el) {
    if (!el || reducedMotion()) return;
    el.classList.remove("fx-pop");
    void el.offsetWidth;
    el.classList.add("fx-pop");
    window.setTimeout(function () { el.classList.remove("fx-pop"); }, 500);
  }

  function sparkle(el) {
    if (!el || reducedMotion()) return;
    var host = el;
    if (global.getComputedStyle(host).position === "static") {
      /* sparkles are positioned absolute against the cell */
    }
    var colors = ["#ffe27a", "#ffb3c8", "#9ee6d8", "#ffffff"];
    for (var i = 0; i < 4; i++) {
      var d = document.createElement("span");
      d.className = "fx-sparkle";
      d.setAttribute("aria-hidden", "true");
      d.style.background = colors[i % colors.length];
      d.style.left = (30 + Math.random() * 40) + "%";
      d.style.top = (20 + Math.random() * 40) + "%";
      d.style.setProperty("--sx", (Math.random() * 24 - 12) + "px");
      d.style.setProperty("--sy", (-8 - Math.random() * 16) + "px");
      host.appendChild(d);
      window.setTimeout(function (node) { return function () { node.remove(); }; }(d), 650);
    }
  }

  function popCells(els) {
    (els || []).forEach(function (el) {
      popEl(el);
      sparkle(el);
    });
  }

  function confetti(root) {
    if (reducedMotion()) return;
    var layer = document.createElement("div");
    layer.className = "confetti-layer";
    layer.setAttribute("aria-hidden", "true");
    var colors = ["#ff1568", "#ffe27a", "#9ee6d8", "#c9b4ff", "#ffc59a", "#10b6b2", "#f9a8d4"];
    var n = 48;
    for (var i = 0; i < n; i++) {
      var p = document.createElement("span");
      p.className = "confetti-piece";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.5) + "s";
      p.style.animationDuration = (1.5 + Math.random() * 1.1) + "s";
      p.style.transform = "rotate(" + (Math.random() * 180) + "deg)";
      p.style.width = (6 + Math.random() * 6) + "px";
      p.style.height = (8 + Math.random() * 10) + "px";
      layer.appendChild(p);
    }
    (root || document.body).appendChild(layer);
    window.setTimeout(function () { layer.remove(); }, 2800);
  }

  function celebrate() {
    onComplete();
    confetti(document.body);
  }

  function bindUnlock() {
    var once = function () {
      unlock();
      document.removeEventListener("pointerdown", once, true);
      document.removeEventListener("keydown", once, true);
      document.removeEventListener("touchstart", once, true);
    };
    document.addEventListener("pointerdown", once, true);
    document.addEventListener("keydown", once, true);
    document.addEventListener("touchstart", once, true);
  }

  function bindToggle(btn) {
    toggleBtn = btn || document.getElementById("sound-toggle");
    if (!toggleBtn) return;
    syncToggle();
    toggleBtn.addEventListener("click", function () {
      setEnabled(!enabled);
    });
  }

  function init() {
    bindUnlock();
    bindToggle();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  global.PhysieFX = {
    unlock: unlock,
    setEnabled: setEnabled,
    isEnabled: function () { return enabled; },
    onCorrectWord: onCorrectWord,
    onComplete: onComplete,
    onMiss: onMiss,
    popEl: popEl,
    popCells: popCells,
    sparkle: sparkle,
    confetti: confetti,
    celebrate: celebrate,
    reducedMotion: reducedMotion
  };
})(window);
