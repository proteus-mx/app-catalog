(function () {
  "use strict";

  var STORAGE = "sapphire-physie-quiz-last";

var CHARACTERS = {
    sophie: {
      name: "Sophie",
      heading: "You’re most like Sophie!",
      paragraphs: [
        "You’re brave even when you feel a bit wobbly. New things can give you butterflies, but you show up anyway and you keep going — even if it takes a few tries.",
        "Like Sophie, you’re creative and you like to get your thoughts out (a diary, a drawing, a story). You’re a loyal friend, and once someone is on your team, you’re all in.",
        "You might not feel like the most confident person in the room, and that’s okay. Your courage is in trying, not in already being perfect."
      ],
      traits: [
        "Brave even when you’re nervous",
        "Determined — you keep going",
        "Creative and expressive",
        "Loyal to your friends",
        "Honest about your feelings",
        "Ready to try new things"
      ],
      superpowerName: "Courage to keep going",
      superpowerText: "You might get butterflies, but you still show up and give it your best. That kind of bravery inspires everyone around you."
    },
    lucy: {
      name: "Lucy",
      heading: "You’re most like Lucy!",
      paragraphs: [
        "You’re a little shy at first, and that’s part of your charm. Then, just when people think they have you figured out, you come out with something funny, random and completely you.",
        "Like Lucy, you’ve got a quirky sense of humour and a free, twirly kind of spirit. You don’t have to be the loudest — your unexpected jokes and ideas are what people remember.",
        "You’re happiest when you can be yourself, even if that self is a little bit different. That’s exactly what makes you fun to be around."
      ],
      traits: [
        "Quiet at first, then full of surprises",
        "A unique, quirky sense of humour",
        "Creative and free-spirited",
        "Kind in your own special way",
        "Fun to be around once you open up",
        "Happily a little bit different"
      ],
      superpowerName: "Unexpected joy",
      superpowerText: "You can turn an ordinary moment into a giggle with one random, wonderful idea. Never be afraid to be yourself — that’s your magic."
    },
    laura: {
      name: "Laura",
      heading: "You’re most like Laura!",
      paragraphs: [
        "You’re bubbly, chatty and full of warmth. You find it easy to start a conversation, and you have a knack for making people feel included — even someone who’s standing on their own.",
        "Like Laura, you’re bold in your own style and you aren’t afraid to stand out. You bring the energy, the laughs, and a “come and join us” kind of friendliness.",
        "You love being around people, and people love being around you. A room feels brighter when you walk in."
      ],
      traits: [
        "Bubbly and full of energy",
        "Friendly and easy to talk to",
        "Inclusive — you make room for everyone",
        "Bold and confident in your style",
        "Cheerful and upbeat",
        "A natural at making friends"
      ],
      superpowerName: "Instant friendship",
      superpowerText: "You can walk into a room and make people feel welcome. Your warmth helps everyone around you shine a little brighter."
    },
    victoria: {
      name: "Victoria",
      heading: "You’re most like Victoria!",
      paragraphs: [
        "You’re kind, calm and quietly helpful. You notice when someone is stuck, and you step in without making a big fuss — a little hint, a gentle “like this,” and they’re back on track.",
        "Like Victoria, you’re curious and you love a fun question. You’ve often been around this sort of thing a little longer, so friends look to you when they need to know how something works.",
        "You don’t need the spotlight to make a difference. Being a thoughtful, dependable friend is your kind of superpower already."
      ],
      traits: [
        "Kind and thoughtful",
        "Calm and dependable",
        "Quietly helpful",
        "Curious and full of fun questions",
        "Patient with others",
        "A supportive teammate"
      ],
      superpowerName: "Gentle guidance",
      superpowerText: "You notice when someone needs a hand, and you help without making a fuss. A quiet bit of kindness can change someone’s whole day."
    },
    kayla: {
      name: "Kayla",
      heading: "You’re most like Kayla!",
      paragraphs: [
        "You’re quiet, observant and dedicated. You work hard at the things you love and might be more talented than you give yourself credit for.",
        "Like Kayla, you might take a little while to warm up to new people, but underneath that quiet exterior, you’re a thoughtful, kind and caring friend. You tend to show how much you care through little gestures rather than lots of words.",
        "You might seem confident on the outside, even when you’re feeling nervous on the inside."
      ],
      traits: [
        "Quiet and observant",
        "Hardworking and dedicated",
        "Thoughtful and kind",
        "Modest about your abilities",
        "Supportive and loyal",
        "Sensitive and caring"
      ],
      superpowerName: "Quiet strength",
      superpowerText: "You don’t need to be the loudest person in the room to make a difference. Never underestimate the impact your little acts of kindness can have on others."
    }
  };

  var QUESTIONS = [
    {
      text: "What’s in your dance bag?",
      answers: [
        { character: "sophie", text: "A diary, a fluffy pen, and a slightly sticky muesli bar." },
        { character: "lucy", text: "Lollies, hair pins, and something completely random you forgot was in there." },
        { character: "laura", text: "Spare patterned socks, snacks to share, and a hairbrush for anyone who needs it." },
        { character: "victoria", text: "A water bottle, your well-worn shoes, and a list of fun questions to ask your friends." },
        { character: "kayla", text: "Stretch bands, a drink bottle, and everything packed just so." }
      ]
    },
    {
      text: "What would your friends say about you?",
      answers: [
        { character: "sophie", text: "You try your best, even when you’re nervous, and you always keep going." },
        { character: "lucy", text: "You’re quiet at first, but then you say the funniest random things." },
        { character: "laura", text: "You’re bubbly and could start a conversation with literally anyone." },
        { character: "victoria", text: "You’re super nice, and you quietly help when someone is stuck." },
        { character: "kayla", text: "You’re a bit shy around people at first, but friendly and fun once you get to know them." }
      ]
    },
    {
      text: "How do you feel about competitions?",
      answers: [
        { character: "sophie", text: "Eeek! Your tummy is full of butterflies, but you still want to give it a go." },
        { character: "lucy", text: "A bit shy, but you’ll have a twirl and a laugh with your friends while you wait." },
        { character: "laura", text: "Pretty calm, actually. You might even flop on the floor and chill before you dance." },
        { character: "victoria", text: "You’ve done this sort of thing before. You know how the day works, and you cheer your friends on." },
        { character: "kayla", text: "Even when you’re one of the best, you still take a big deep breath and feel the nerves." }
      ]
    },
    {
      text: "What do you like most about yourself?",
      answers: [
        { character: "sophie", text: "You don’t give up, even when you get it wrong." },
        { character: "lucy", text: "Your unexpected sense of humour." },
        { character: "laura", text: "How easy you find it to make friends and include people." },
        { character: "victoria", text: "That you’re a good friend who’s always ready with a helping hand — or a silly question." },
        { character: "kayla", text: "Your focus, and how hard you work to be your best." }
      ]
    },
    {
      text: "How flexible are you?",
      answers: [
        { character: "sophie", text: "Getting closer on your good leg… the other one still feels like a carrot about to snap." },
        { character: "lucy", text: "You’ll have a go, then twirl off and try something else." },
        { character: "laura", text: "Pretty good from dance — you’ll stretch with a smile and a chat." },
        { character: "victoria", text: "You’ve been dancing or stretching for as long as you can remember, so it feels familiar." },
        { character: "kayla", text: "Both-leg splits, high kicks — flexibility is your superpower." }
      ]
    },
    {
      text: "What’s your favourite colour or style?",
      answers: [
        { character: "sophie", text: "Sparkly purple — or maybe hot pink next year. Nothing too neon!" },
        { character: "lucy", text: "Yellow is your favourite… though light blue looks pretty great too." },
        { character: "laura", text: "Patterns all the way. Tiger print, sparkles, swirls, splotches — the cooler the better." },
        { character: "victoria", text: "Something simple and classic you’ve been comfortable in for years." },
        { character: "kayla", text: "Confident red… or a shiny all-black look with red lipstick." }
      ]
    },
    {
      text: "What’s your idea of a perfect snack?",
      answers: [
        { character: "sophie", text: "Anything but tuna or chicken-flavoured chips. A muesli bar will do." },
        { character: "lucy", text: "Pancakes. For dinner. (They’re not breakfast if you eat them at dinner time.)" },
        { character: "laura", text: "Pizza — with pineapple, please — and enough to share." },
        { character: "victoria", text: "Cereal (cereal first, then milk) and a good chat." },
        { character: "kayla", text: "A yoghurt and a banana after a good stretch — you like to be prepared." }
      ]
    },
    {
      text: "What do you do when a friend looks stuck?",
      answers: [
        { character: "sophie", text: "You know how it feels, so you stick with them and keep trying together." },
        { character: "lucy", text: "You make them laugh with a completely unexpected comment." },
        { character: "laura", text: "You turn around, loop them into the conversation, and throw your arms around them." },
        { character: "victoria", text: "You quietly show them the right position. “Like this,” you whisper." },
        { character: "kayla", text: "You help without a fuss — even if you’re too shy to say very much." }
      ]
    },
    {
      text: "What do you love most about dancing or playing sport?",
      answers: [
        { character: "sophie", text: "Having a go even when you’re nervous, and hanging out with your friends afterwards." },
        { character: "lucy", text: "The twirling, the random fun, and making your friends giggle." },
        { character: "laura", text: "The people! Chatting, laughing, and looking fabulous while you play." },
        { character: "victoria", text: "Being part of a team, helping your friends, and making up fun questions while you wait." },
        { character: "kayla", text: "Practising until you nail it, stretching your very best, and quietly being part of the team." }
      ]
    }
  ];

  var startScreen = document.getElementById("screen-start");
  var questionScreen = document.getElementById("screen-question");
  var resultScreen = document.getElementById("screen-result");
  var startBtn = document.getElementById("start-btn");
  var backBtn = document.getElementById("back-btn");
  var retakeBtn = document.getElementById("retake-btn");
  var lastResultEl = document.getElementById("last-result");
  var questionText = document.getElementById("question-text");
  var answersEl = document.getElementById("answers");
  var progressBar = document.getElementById("progress-bar");
  var progressLabel = document.getElementById("progress-label");
  var resultHeading = document.getElementById("result-heading");
  var resultPic = document.getElementById("result-pic");
  var resultBlurb = document.getElementById("result-blurb");

  var reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var current = 0;
  var picks = [];
  var shuffled = [];
  var advancing = false;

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

  function readLast() {
    try { return localStorage.getItem(STORAGE); } catch (err) { return null; }
  }
  function writeLast(id) {
    try { localStorage.setItem(STORAGE, id); } catch (err) { /* ignore */ }
  }

  function showLastOnStart() {
    var id = readLast();
    if (id && CHARACTERS[id]) {
      lastResultEl.hidden = false;
      lastResultEl.textContent = "Last time you were " + CHARACTERS[id].name + " — take the quiz again if you like!";
    } else {
      lastResultEl.hidden = true;
      lastResultEl.textContent = "";
    }
  }

  function fx() { return window.PhysieFX; }

  function showScreen(next) {
    var screens = [startScreen, questionScreen, resultScreen];
    var visible = screens.filter(function (s) { return !s.hidden; })[0];
    function reveal() {
      screens.forEach(function (s) {
        s.hidden = s !== next;
        s.classList.remove("is-out", "is-in");
      });
      if (!reduced) next.classList.add("is-in");
    }
    if (!visible || visible === next || reduced) {
      reveal();
      return;
    }
    visible.classList.add("is-out");
    window.setTimeout(reveal, 180);
  }

  function startQuiz() {
    current = 0;
    picks = [];
    shuffled = QUESTIONS.map(function (q) { return shuffle(q.answers); });
    showScreen(questionScreen);
    renderQuestion();
  }

  function renderQuestion() {
    advancing = false;
    var q = QUESTIONS[current];
    var n = QUESTIONS.length;
    questionText.textContent = q.text;
    progressLabel.textContent = "Question " + (current + 1) + " of " + n;
    progressBar.style.width = (((current + 1) / n) * 100) + "%";
    backBtn.hidden = current === 0;

    answersEl.innerHTML = "";
    shuffled[current].forEach(function (ans) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "answer-btn";
      btn.setAttribute("role", "listitem");
      btn.setAttribute("data-character", ans.character);
      btn.textContent = ans.text;
      if (picks[current] === ans.character) btn.classList.add("is-picked");
      btn.addEventListener("click", function () { choose(ans.character, btn); });
      answersEl.appendChild(btn);
    });
  }

  function choose(character, btn) {
    if (advancing) return;
    advancing = true;
    picks[current] = character;
    if (fx()) {
      fx().unlock();
      fx().onCorrectWord();
      if (btn) fx().popEl(btn);
    }
    if (btn) btn.classList.add("is-picked");
    window.setTimeout(function () {
      advancing = false;
      if (current + 1 >= QUESTIONS.length) {
        finish();
      } else {
        current += 1;
        renderQuestion();
      }
    }, reduced ? 0 : 220);
  }

  function winner() {
    var counts = { sophie: 0, lucy: 0, laura: 0, victoria: 0, kayla: 0 };
    picks.forEach(function (id) { if (counts[id] != null) counts[id] += 1; });
    var max = 0;
    Object.keys(counts).forEach(function (k) { if (counts[k] > max) max = counts[k]; });
    var tied = Object.keys(counts).filter(function (k) { return counts[k] === max; });
    if (tied.length === 1) return tied[0];
    var i;
    for (i = picks.length - 1; i >= 0; i--) {
      if (tied.indexOf(picks[i]) !== -1) return picks[i];
    }
    return tied[0];
  }

  function finish() {
    var id = winner();
    writeLast(id);
    renderResult(id);
    showScreen(resultScreen);
    if (fx()) fx().celebrate();
  }

  function renderResult(id) {
    var c = CHARACTERS[id];
    resultHeading.textContent = c.heading;
    var alts = {
      sophie: "Sophie, illustrated from her look in It’s a Kid Thing: Physie Secrets — long wavy auburn hair and a purple leotard, waving hello.",
      lucy: "Lucy, illustrated from her look in It’s a Kid Thing: Physie Secrets — long blonde hair and a light-blue leotard, mid-twirl.",
      laura: "Laura, illustrated from her look in It’s a Kid Thing: Physie Secrets — a bun with a pink scrunchie and a colourful patterned leotard, waving.",
      victoria: "Victoria, illustrated from her look in It’s a Kid Thing: Physie Secrets — dark hair in a bun and a white leotard with black spots, waving.",
      kayla: "Kayla, illustrated from her look in It’s a Kid Thing: Physie Secrets — a dark bun and a black leotard, giving a quiet wave."
    };
    var alt = alts[id] || c.name;
    var img = '<img src="characters/' + id + '.jpg?v=3" alt="' + alt.replace(/"/g, "&quot;") + '" width="800" height="1067">';
    resultPic.className = "result-pic";
    resultPic.innerHTML = '<picture><source type="image/webp" srcset="characters/' + id + '.webp?v=3">' + img + "</picture>";

    var html = "";
    (c.paragraphs || []).forEach(function (p) {
      html += "<p>" + p + "</p>";
    });
    html += '<h3 class="result-traits-title">Your personality traits:</h3>';
    html += '<ul class="result-traits">';
    (c.traits || []).forEach(function (t) {
      html += "<li>" + t + "</li>";
    });
    html += "</ul>";
    html += '<div class="superpower">';
    html += '<p><strong>Your superpower: ' + c.superpowerName + '.</strong> ' + c.superpowerText + "</p>";
    html += "</div>";
    resultBlurb.innerHTML = html;
  }

  function goBack() {
    if (current === 0) return;
    current -= 1;
    renderQuestion();
  }

  function retake() {
    current = 0;
    picks = [];
    shuffled = QUESTIONS.map(function (q) { return shuffle(q.answers); });
    showScreen(questionScreen);
    renderQuestion();
  }

  startBtn.addEventListener("click", startQuiz);
  backBtn.addEventListener("click", goBack);
  retakeBtn.addEventListener("click", retake);

  showLastOnStart();
})();
