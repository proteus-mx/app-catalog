(function () {
  var pages = Array.prototype.slice.call(document.querySelectorAll(".book-page"));
  var status = document.getElementById("page-status");
  var prevBtn = document.getElementById("prev-page");
  var nextBtn = document.getElementById("next-page");
  if (!pages.length || !status || !prevBtn || !nextBtn) return;

  var current = 0;
  var labels = pages.map(function (el) {
    return el.getAttribute("data-label") || "Page";
  });

  function setCurrent(i, scroll) {
    current = Math.max(0, Math.min(pages.length - 1, i));
    status.textContent = labels[current] + " · " + (current + 1) + " of " + pages.length;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === pages.length - 1;
    if (scroll) {
      pages[current].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  prevBtn.addEventListener("click", function () { setCurrent(current - 1, true); });
  nextBtn.addEventListener("click", function () { setCurrent(current + 1, true); });

  document.addEventListener("keydown", function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable)) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      setCurrent(current + 1, true);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      setCurrent(current - 1, true);
    }
  });

  var startX = 0;
  var startY = 0;
  var pagesWrap = document.getElementById("pages");
  if (pagesWrap) {
    pagesWrap.addEventListener("touchstart", function (e) {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      startX = e.changedTouches[0].clientX;
      startY = e.changedTouches[0].clientY;
    }, { passive: true });
    pagesWrap.addEventListener("touchend", function (e) {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) setCurrent(current + 1, true);
      else setCurrent(current - 1, true);
    }, { passive: true });
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      var visible = entries.filter(function (en) { return en.isIntersecting; });
      if (!visible.length) return;
      visible.sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
      var idx = pages.indexOf(visible[0].target);
      if (idx >= 0) setCurrent(idx, false);
    }, { root: null, threshold: [0.45, 0.7] });
    pages.forEach(function (p) { io.observe(p); });
  }

  setCurrent(0, false);
})();
