/* Mobile navigation: toggle, Escape to close, close on outside click. */
(function () {
  "use strict";

  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!toggle || !nav) { return; }

  var label = toggle.querySelector(".nav-toggle__label");

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (label) { label.textContent = open ? "Close" : "Menu"; }
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (toggle.getAttribute("aria-expanded") === "true" && !nav.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false);
    }
  });

  var wide = window.matchMedia("(min-width: 981px)");
  var onChange = function () { if (wide.matches) { setOpen(false); } };
  if (wide.addEventListener) { wide.addEventListener("change", onChange); }
  else if (wide.addListener) { wide.addListener(onChange); }
})();
