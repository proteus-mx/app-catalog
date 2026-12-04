(function () {
  var pages = Array.prototype.slice.call(document.querySelectorAll(".book-page"));
  var status = document.getElementById("page-status");
  var prevBtn = document.getElementById("prev-page");
  var nextBtn = document.getElementById("next-page");
  var blankLeft = document.getElementById("spread-blank-left");
  var blankRight = document.getElementById("spread-blank-right");
  var pagesWrap = document.getElementById("pages");
  var stage = document.getElementById("spread-stage");
  var endCard = document.querySelector(".end-card");
  if (!pages.length || !status || !prevBtn || !nextBtn) return;

  var mq = window.matchMedia("(min-width: 900px)");
  var current = 0;
  var turnTimer = 0;

  var labels = pages.map(function (el) {
    return el.getAttribute("data-label") || "Page";
  });

  function isDesktop() { return mq.matches; }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function insideCount() {
    return Math.max(0, pages.length - 1);
  }

  function desktopStepCount() {
    /* cover + paired inside spreads + end card */
    return 1 + Math.ceil(insideCount() / 2) + 1;
  }

  function mobileStepCount() {
    return pages.length + 1;
  }

  function maxStep() {
    return (isDesktop() ? desktopStepCount() : mobileStepCount()) - 1;
  }

  function pagesForStep(si) {
    if (isDesktop()) {
      var last = desktopStepCount() - 1;
      if (si <= 0) return { cover: true, left: null, right: 0, end: false };
      if (si >= last) return { cover: false, left: null, right: null, end: true };
      var start = 1 + (si - 1) * 2;
      return {
        cover: false,
        left: start,
        right: start + 1 < pages.length ? start + 1 : null,
        end: false
      };
    }
    var lastM = mobileStepCount() - 1;
    if (si >= lastM) return { cover: false, left: null, right: null, end: true };
    if (si <= 0) return { cover: true, left: null, right: 0, end: false };
    return { cover: false, left: null, right: si, end: false };
  }

  function stepToPage(si) {
    var sp = pagesForStep(si);
    if (sp.end) return pages.length - 1;
    if (sp.left != null) return sp.left;
    if (sp.right != null) return sp.right;
    return 0;
  }

  function pageToStep(pageIndex) {
    if (pageIndex <= 0) return 0;
    if (isDesktop()) return 1 + Math.floor((pageIndex - 1) / 2);
    return pageIndex;
  }

  function statusForStep(si) {
    var sp = pagesForStep(si);
    var total = insideCount();
    if (sp.end) return "That’s the end of Chapter 1";
    if (sp.cover) return "Front cover — tap the book to open";
    if (isDesktop()) {
      if (sp.left == null && sp.right != null) {
        return labels[sp.right] + " · " + sp.right + " of " + total;
      }
      if (sp.right == null && sp.left != null) {
        return labels[sp.left] + " · " + sp.left + " of " + total;
      }
      return labels[sp.left] + " · " + labels[sp.right];
    }
    /* mobile inside pages are 1..total (cover is step 0, not counted in “of 16”) */
    return labels[sp.right] + " · " + sp.right + " of " + total;
  }

  function clearSpreadClasses() {
    pages.forEach(function (el) {
      el.classList.remove("is-spread-show", "is-spread-left", "is-spread-right");
    });
    if (blankLeft) blankLeft.classList.remove("is-spread-show");
    if (blankRight) blankRight.classList.remove("is-spread-show");
  }

  function showStep(si) {
    clearSpreadClasses();
    var sp = pagesForStep(si);
    document.body.classList.toggle("is-end-step", !!sp.end);
    document.body.classList.toggle("is-cover-step", !!sp.cover);
    if (sp.end) return;
    if (sp.cover) {
      pages[0].classList.add("is-spread-show", "is-front-cover");
      return;
    }
    if (isDesktop()) {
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
    } else if (sp.right != null) {
      pages[sp.right].classList.add("is-spread-show");
    }
  }

  function setNav(atStart, atEnd) {
    prevBtn.disabled = atStart;
    nextBtn.disabled = atEnd;
    prevBtn.setAttribute("aria-disabled", atStart ? "true" : "false");
    nextBtn.setAttribute("aria-disabled", atEnd ? "true" : "false");
  }

  function setCurrent(i) {
    var max = maxStep();
    current = Math.max(0, Math.min(max, i));
    showStep(current);
    status.textContent = statusForStep(current);
    setNav(current === 0, current === max);
  }

  function playTurn(delta) {
    if (!pagesWrap || reducedMotion()) return;
    pagesWrap.classList.remove("is-turn-forward", "is-turn-back");
    void pagesWrap.offsetWidth;
    pagesWrap.classList.add(delta > 0 ? "is-turn-forward" : "is-turn-back");
    if (turnTimer) window.clearTimeout(turnTimer);
    turnTimer = window.setTimeout(function () {
      pagesWrap.classList.remove("is-turn-forward", "is-turn-back");
    }, 360);
  }

  function go(delta) {
    var next = current + delta;
    if (next < 0 || next > maxStep()) return;
    playTurn(delta);
    setCurrent(next);
  }

  prevBtn.addEventListener("click", function () { go(-1); });
  nextBtn.addEventListener("click", function () { go(1); });

  if (pagesWrap) {
    pagesWrap.addEventListener("click", function (e) {
      var page = e.target.closest(".book-page, .spread-blank");
      if (!page) return;
      if (page.classList.contains("is-front-cover") || page.id === "page-cover") {
        go(1);
        return;
      }
      if (!isDesktop()) return;
      if (page.classList.contains("is-spread-right") || page.id === "spread-blank-right") go(1);
      else if (page.classList.contains("is-spread-left") || page.id === "spread-blank-left") go(-1);
    });
  }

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
  var swiping = false;
  var swipeHost = stage || pagesWrap;
  if (swipeHost) {
    swipeHost.addEventListener("touchstart", function (e) {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      startX = e.changedTouches[0].clientX;
      startY = e.changedTouches[0].clientY;
      swiping = true;
    }, { passive: true });
    swipeHost.addEventListener("touchend", function (e) {
      if (!swiping) return;
      swiping = false;
      if (!e.changedTouches || !e.changedTouches[0]) return;
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) go(1);
      else go(-1);
    }, { passive: true });
  }

  var wasDesktop = isDesktop();
  function handleMq() {
    var now = isDesktop();
    if (now === wasDesktop) {
      document.body.classList.toggle("is-desktop-reader", now);
      setCurrent(current);
      return;
    }
    var pageIndex = stepToPage(current);
    wasDesktop = now;
    document.body.classList.toggle("is-desktop-reader", now);
    setCurrent(pageToStep(pageIndex));
  }

  if (typeof mq.addEventListener === "function") mq.addEventListener("change", handleMq);
  else if (typeof mq.addListener === "function") mq.addListener(handleMq);

  document.body.classList.toggle("is-desktop-reader", isDesktop());
  setCurrent(0);
})();
