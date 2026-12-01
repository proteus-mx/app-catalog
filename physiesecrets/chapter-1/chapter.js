(function () {
  var pages = Array.prototype.slice.call(document.querySelectorAll(".book-page"));
  var status = document.getElementById("page-status");
  var prevBtn = document.getElementById("prev-page");
  var nextBtn = document.getElementById("next-page");
  var hitPrev = document.getElementById("spread-hit-prev");
  var hitNext = document.getElementById("spread-hit-next");
  var blankLeft = document.getElementById("spread-blank-left");
  var blankRight = document.getElementById("spread-blank-right");
  var endCard = document.querySelector(".end-card");
  if (!pages.length || !status || !prevBtn || !nextBtn) return;

  var mq = window.matchMedia("(min-width: 900px)");
  var current = 0;
  var io = null;
  var ignoreIO = false;
  var ignoreTimer = null;

  function quietIO(ms) {
    ignoreIO = true;
    if (ignoreTimer) clearTimeout(ignoreTimer);
    ignoreTimer = setTimeout(function () { ignoreIO = false; }, ms || 500);
  }
  var labels = pages.map(function (el) {
    return el.getAttribute("data-label") || "Page";
  });

  function isDesktop() { return mq.matches; }

  function spreadCount() {
    return 1 + Math.ceil((pages.length - 1) / 2) + 1;
  }

  function pagesForSpread(si) {
    var last = spreadCount() - 1;
    if (si <= 0) return { left: null, right: 0, end: false };
    if (si >= last) return { left: null, right: null, end: true };
    var start = 1 + (si - 1) * 2;
    return {
      left: start,
      right: start + 1 < pages.length ? start + 1 : null,
      end: false
    };
  }

  function pageToSpread(pageIndex) {
    if (pageIndex <= 0) return 0;
    return 1 + Math.floor((pageIndex - 1) / 2);
  }

  function spreadToPage(si) {
    var sp = pagesForSpread(si);
    if (sp.end) return pages.length - 1;
    if (sp.left != null) return sp.left;
    if (sp.right != null) return sp.right;
    return 0;
  }

  function statusForSpread(si) {
    var sp = pagesForSpread(si);
    var total = pages.length;
    if (sp.end) return "That’s the end of Chapter 1";
    if (sp.left == null && sp.right != null) {
      return labels[sp.right] + " · " + (sp.right + 1) + " of " + total;
    }
    if (sp.right == null && sp.left != null) {
      return labels[sp.left] + " · " + (sp.left + 1) + " of " + total;
    }
    return labels[sp.left] + " · " + labels[sp.right] + " · " + (sp.left + 1) + "–" + (sp.right + 1) + " of " + total;
  }

  function clearSpreadClasses() {
    pages.forEach(function (el) {
      el.classList.remove("is-spread-show", "is-spread-left", "is-spread-right");
    });
    if (blankLeft) blankLeft.classList.remove("is-spread-show");
    if (blankRight) blankRight.classList.remove("is-spread-show");
  }

  function showSpread(si) {
    clearSpreadClasses();
    var sp = pagesForSpread(si);
    document.body.classList.toggle("is-end-step", !!sp.end);
    if (sp.end) return;
    if (sp.left == null) {
      if (blankLeft) blankLeft.classList.add("is-spread-show");
    } else {
      pages[sp.left].classList.add("is-spread-show", "is-spread-left");
    }
    if (sp.right == null) {
      if (blankRight) blankRight.classList.add("is-spread-show");
    } else {
      pages[sp.right].classList.add("is-spread-show", "is-spread-right");
    }
  }

  function setNav(atStart, atEnd) {
    prevBtn.disabled = atStart;
    nextBtn.disabled = atEnd;
    if (hitPrev) {
      hitPrev.disabled = atStart;
      hitPrev.setAttribute("aria-disabled", atStart ? "true" : "false");
    }
    if (hitNext) {
      hitNext.disabled = atEnd;
      hitNext.setAttribute("aria-disabled", atEnd ? "true" : "false");
    }
  }

  function setCurrent(i, scroll) {
    if (isDesktop()) {
      var max = spreadCount() - 1;
      current = Math.max(0, Math.min(max, i));
      showSpread(current);
      status.textContent = statusForSpread(current);
      setNav(current === 0, current === max);
      if (scroll && endCard && pagesForSpread(current).end) {
        try {
          endCard.scrollIntoView({ behavior: "smooth", block: "start" });
        } catch (err) { /* ignore */ }
      } else if (scroll) {
        try {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (err) {
          window.scrollTo(0, 0);
        }
      }
      return;
    }

    clearSpreadClasses();
    document.body.classList.remove("is-end-step");
    current = Math.max(0, Math.min(pages.length - 1, i));
    status.textContent = labels[current] + " · " + (current + 1) + " of " + pages.length;
    setNav(current === 0, current === pages.length - 1);
    if (scroll) {
      quietIO(600);
      pages[current].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function go(delta) {
    setCurrent(current + delta, true);
  }

  function bindNav(el) {
    if (!el) return;
    el.addEventListener("click", function () {
      if (el === prevBtn || el === hitPrev) go(-1);
      else go(1);
    });
  }
  bindNav(prevBtn);
  bindNav(nextBtn);
  bindNav(hitPrev);
  bindNav(hitNext);

  document.addEventListener("keydown", function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable)) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      go(-1);
    }
  });

  var startX = 0;
  var startY = 0;
  var pagesWrap = document.getElementById("pages");
  if (pagesWrap) {
    pagesWrap.addEventListener("touchstart", function (e) {
      if (isDesktop()) return;
      if (!e.changedTouches || !e.changedTouches[0]) return;
      startX = e.changedTouches[0].clientX;
      startY = e.changedTouches[0].clientY;
    }, { passive: true });
    pagesWrap.addEventListener("touchend", function (e) {
      if (isDesktop()) return;
      if (!e.changedTouches || !e.changedTouches[0]) return;
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) go(1);
      else go(-1);
    }, { passive: true });
  }

  function stopIO() {
    if (!io) return;
    pages.forEach(function (p) { io.unobserve(p); });
    io.disconnect();
    io = null;
  }

  function startIO() {
    if (!("IntersectionObserver" in window) || isDesktop()) return;
    stopIO();
    io = new IntersectionObserver(function (entries) {
      if (isDesktop() || ignoreIO) return;
      var visible = entries.filter(function (en) { return en.isIntersecting; });
      if (!visible.length) return;
      visible.sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
      var idx = pages.indexOf(visible[0].target);
      if (idx >= 0) setCurrent(idx, false);
    }, { root: null, threshold: [0.45, 0.7] });
    pages.forEach(function (p) { io.observe(p); });
  }

  /* Track last mode so resize conversion is correct. */
  var wasDesktop = isDesktop();
  function handleMq() {
    var now = isDesktop();
    if (now === wasDesktop) {
      /* still refresh layout if already in the right mode (e.g. first run) */
      if (now) {
        document.body.classList.add("is-desktop-reader");
        setCurrent(current, false);
      } else {
        startIO();
        setCurrent(current, false);
      }
      return;
    }
    if (now) {
      /* current is a page index */
      document.body.classList.add("is-desktop-reader");
      stopIO();
      setCurrent(pageToSpread(current), false);
    } else {
      /* current is a spread index */
      var pageIndex = spreadToPage(current);
      document.body.classList.remove("is-desktop-reader", "is-end-step");
      setCurrent(pageIndex, false);
      startIO();
    }
    wasDesktop = now;
  }

  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", handleMq);
  } else if (typeof mq.addListener === "function") {
    mq.addListener(handleMq);
  }

  if (isDesktop()) {
    document.body.classList.add("is-desktop-reader");
    wasDesktop = true;
    setCurrent(0, false);
  } else {
    startIO();
    setCurrent(0, false);
  }
})();
