(function () {
  "use strict";

  var video = document.getElementById("sophie-intro");
  var playBtn = document.getElementById("tap-play");
  if (video && playBtn) {
    function syncOverlay() {
      playBtn.hidden = !video.paused;
    }

    playBtn.addEventListener("click", function () {
      var playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {
          syncOverlay();
        });
      }
    });

    video.addEventListener("play", syncOverlay);
    video.addEventListener("pause", syncOverlay);
    video.addEventListener("ended", function () {
      playBtn.hidden = false;
    });

    syncOverlay();
  }

  var QUESTIONS = [
    {
      q: "What’s your favourite colour?",
      a: "Purple. Or pink. Or purple. Or pink... I can’t decide!"
    },
    {
      q: "What’s your favourite food?",
      a: "Definitely not fish. Yuck! I love spaghetti bolognese, and this yummy cheesy pasta dish that Mum makes."
    },
    {
      q: "What do you like most about Physie?",
      a: "Being with my new friends, and performing at competitions! I never thought I would enjoy that, but I do!"
    },
    {
      q: "Are you going to keep doing Physie?",
      a: "Yes, of course!"
    },
    {
      q: "How often do you stretch at home?",
      a: "I try to do it 2 or 3 times every week, but sometimes I forget. :-("
    },
    {
      q: "Do you play any other sports?",
      a: "Yes, I love swimming and crocheting. Well, crocheting isn’t a sport, but I love it!"
    },
    {
      q: "What do you like to do at the weekend?",
      a: "Bake cookies and play with my cats, Peeka and Boo. Peeka... Boo... get it?"
    },
    {
      q: "What’s your favourite ice cream flavour?",
      a: "Cookies and cream!"
    }
  ];

  var list = document.getElementById("ask-questions");
  var reply = document.getElementById("ask-reply");
  var answerEl = document.getElementById("ask-answer");
  var bubble = document.getElementById("ask-bubble");
  if (!list || !reply || !answerEl) return;

  QUESTIONS.forEach(function (item, i) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ask-chip";
    btn.setAttribute("data-ask", String(i));
    btn.setAttribute("aria-pressed", "false");
    btn.textContent = item.q;
    list.appendChild(btn);
  });

  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var typeTimer = 0;
  var typeToken = 0;

  function stopType() {
    if (typeTimer) {
      window.clearTimeout(typeTimer);
      typeTimer = 0;
    }
  }

  function typeText(text, token) {
    if (reduceMotion) {
      answerEl.textContent = text;
      return;
    }
    answerEl.textContent = "";
    var i = 0;
    function step() {
      if (token !== typeToken) return;
      i += 1;
      answerEl.textContent = text.slice(0, i);
      if (i < text.length) {
        var ch = text.charAt(i - 1);
        var delay = ch === "." || ch === "!" || ch === "?" ? 70 : 22;
        typeTimer = window.setTimeout(step, delay);
      }
    }
    step();
  }

  function showAnswer(index) {
    var item = QUESTIONS[index];
    if (!item) return;
    Array.prototype.forEach.call(list.querySelectorAll(".ask-chip"), function (btn, i) {
      btn.setAttribute("aria-pressed", i === index ? "true" : "false");
    });
    reply.hidden = false;
    stopType();
    typeToken += 1;
    if (item.video) {
      /* Reserved for a later clip; ship the speech-bubble answers for now. */
    }
    var live = document.getElementById("ask-answer-live");
    if (live) live.textContent = item.a;
    if (bubble && !reduceMotion) {
      bubble.classList.remove("is-pop");
      void bubble.offsetWidth;
      bubble.classList.add("is-pop");
    }
    typeText(item.a, typeToken);
  }

  list.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-ask]") : null;
    if (!btn) return;
    showAnswer(parseInt(btn.getAttribute("data-ask"), 10));
  });
})();
