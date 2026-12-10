/* Marlo peeks: slide in once when scrolled into view. Without
   IntersectionObserver, or with reduced motion, they are simply visible. */
(function () {
  "use strict";

  var peeks = document.querySelectorAll(".peek");
  if (!peeks.length) { return; }

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(peeks, function (p) { p.classList.add("is-in"); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  Array.prototype.forEach.call(peeks, function (p) { io.observe(p); });
})();
