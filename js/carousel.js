// Swipeable image carousel. The browser handles touch swiping through CSS scroll-snap;
// this adds the arrow buttons, the dots and keyboard support.
(function () {
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var track = root.querySelector(".carousel__track");
    var slides = root.querySelectorAll(".carousel__slide");
    var dots = root.querySelectorAll(".carousel__dot");
    var status = root.querySelector("[data-carousel-status]");
    var current = 0;
    function behavior() {
      return document.documentElement.classList.contains("motion-off") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: behavior() });
    }
    function mark(i) {
      if (i === current && dots[i].hasAttribute("aria-current")) return;
      current = i;
      dots.forEach(function (d, n) {
        if (n === i) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
      });
      root.querySelector('[data-dir="-1"]').disabled = i === 0;
      root.querySelector('[data-dir="1"]').disabled = i === slides.length - 1;
      if (status) status.textContent = "Image " + (i + 1) + " of " + slides.length;
    }
    track.addEventListener("scroll", function () {
      mark(Math.round(track.scrollLeft / track.clientWidth));
    }, { passive: true });
    root.querySelectorAll(".carousel__btn").forEach(function (b) {
      b.addEventListener("click", function () { go(current + Number(b.dataset.dir)); });
    });
    dots.forEach(function (d, n) { d.addEventListener("click", function () { go(n); }); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
    });
    mark(0);
  });
})();
