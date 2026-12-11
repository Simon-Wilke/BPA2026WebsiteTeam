/* "Pause animations" switch (WCAG 2.2.2 Pause, Stop, Hide). Every page has
   one in the footer; the homepage has one in the hero too. The choice is
   saved in localStorage and applied by the inline script in each page's
   <head> before anything draws, so there is no flash of motion on load.
   A device-level "reduce motion" setting always wins and shows as paused. */
(function () {
  "use strict";
  var root = document.documentElement;
  var KEY = "marlowby-motion";
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".motion-toggle"));
  if (!buttons.length) { return; }
  var os = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  var status = document.createElement("p");
  status.className = "visually-hidden";
  status.setAttribute("role", "status");
  document.body.appendChild(status);

  function stored() {
    try { return window.localStorage.getItem(KEY) === "off"; } catch (e) { return root.classList.contains("motion-off"); }
  }
  function store(off) {
    try { if (off) { window.localStorage.setItem(KEY, "off"); } else { window.localStorage.removeItem(KEY); } } catch (e) { /* not saved: still applies to this page */ }
  }
  function sync() {
    var off = stored() || root.classList.contains("motion-off");
    root.classList.toggle("motion-off", off);
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(off || os.matches));
      if (os.matches) { b.setAttribute("aria-disabled", "true"); } else { b.removeAttribute("aria-disabled"); }
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      if (os.matches) {
        status.textContent = "Animations are already paused by your device\u2019s reduce motion setting.";
        return;
      }
      var off = !root.classList.contains("motion-off");
      store(off);
      root.classList.toggle("motion-off", off);
      sync();
      status.textContent = off ? "Animations paused." : "Animations on.";
      window.dispatchEvent(new CustomEvent("marlowby:motion", { detail: { off: off } }));
      // The homepage hero changes height when its scroll animation turns
      // off or on; keep the switch the visitor just pressed in view.
      b.scrollIntoView({ block: "nearest" });
    });
  });
  if (os.addEventListener) { os.addEventListener("change", sync); }
  sync();
})();
