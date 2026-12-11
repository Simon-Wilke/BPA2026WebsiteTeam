/* Scroll unboxing for the homepage hero. Scroll progress through the pinned
   hero is the timeline: Marlo hops, the tape is slit, the flaps open and each
   collage piece pops out of the box into its usual spot. The final frame is
   the plain collage. The inline script in index.html only adds the "hs"
   class on wide screens without reduced motion; this file does the rest. */
(function () {
  "use strict";
  var root = document.documentElement;
  var hero = document.querySelector(".hero");
  var collage = hero && hero.querySelector(".collage");
  var boxEl = collage && collage.querySelector(".hs-box");
  if (!boxEl) { return; }

  var grid = hero.querySelector(".hero__grid");
  var llama = collage.querySelector(".p-llama");
  var bubble = llama.querySelector(".bubble");
  var float = hero.querySelector(".hs-float");
  var fill = float.querySelector(".hs-float__bar i");
  var flapL = boxEl.querySelector(".hs-flap-l");
  var flapR = boxEl.querySelector(".hs-flap-r");
  var cut = boxEl.querySelector(".hs-cut");
  var tag = collage.querySelector(".hs-tag");
  var twine = collage.querySelector(".hs-twine");
  var mat = collage.querySelector(".hs-mat");
  var door = collage.querySelector(".hs-door");
  var BUBBLE_END = bubble.textContent;
  var mq = window.matchMedia("(min-width: 981px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)");

  // Pop-out order, smallest first; the postcard comes out last.
  var ORDER = [".p-pin", ".p-stamp", ".p-bagel", ".p-ticket", ".p-taxi", ".p-nola", ".p-sf", ".p-postcard"];
  var pieces = ORDER.map(function (sel) { return collage.querySelector(sel); }).filter(Boolean).map(function (el, i) {
    return { el: el, r: parseFloat(getComputedStyle(el).getPropertyValue("--r")) || 0, i: i };
  });

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function seg(p, a, b) { return clamp((p - a) / (b - a)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeBack(t) { var c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }

  // Offsets from each piece's resting centre to the mouth of the box.
  // offsetLeft/Top ignore transforms, so this is safe to rerun any time.
  function measure() {
    var mx = boxEl.offsetLeft + boxEl.offsetWidth * 0.5;
    var my = boxEl.offsetTop + boxEl.offsetHeight * 0.3;
    pieces.forEach(function (p) {
      p.dx = mx - (p.el.offsetLeft + p.el.offsetWidth / 2);
      p.dy = my - (p.el.offsetTop + p.el.offsetHeight / 2);
      p.lift = collage.offsetHeight * 0.22;
    });
  }

  var START = 0.38, STEP = 0.062, DUR = 0.15;
  function render(p) {
    // Marlo hops when the tape is cut
    // Opening frame: Marlo and the box are big and centred on a doormat,
    // then settle into their collage spots before the pieces come out.
    var z = 1 - easeInOut(seg(p, 0.3, 0.4));
    var hop = Math.sin(Math.PI * seg(p, 0.08, 0.16)) + Math.sin(Math.PI * seg(p, 0.93, 0.99)) * 0.6;
    llama.style.transformOrigin = "50% 100%";
    llama.style.transform = "translate(" + (-95 * z) + "%," + (-79 * z - hop * 6) + "%) rotate(" + (-3 + hop * 4) + "deg) scale(" + lerp(1, 1.1, z) + ")";
    var line = p < 0.12 ? "special delivery!" : p < 0.93 ? "ooh, open it!" : BUBBLE_END;
    bubble.setAttribute("data-scroll-line", line);
    if (!bubble.hasAttribute("data-lock") && bubble.textContent !== line) { bubble.textContent = line; }
    mat.style.opacity = door.style.opacity = String(z);
    door.style.transform = "scale(" + lerp(0.94, 1, z) + ")";

    // The shipping tag swings, then flips off and drops away as the tape is cut
    var off = easeInOut(seg(p, 0.1, 0.18));
    var sway = Math.sin(Math.PI * seg(p, 0.02, 0.1)) * 4;
    tag.style.transform = "translate(" + off * 25 + "%," + off * 70 + "%) rotate(" + (4 + sway + off * 40) + "deg)";
    tag.style.opacity = String(1 - seg(p, 0.11, 0.17));
    twine.style.opacity = String(1 - seg(p, 0.09, 0.12));

    // tape slit, then flaps swing open with a little overshoot
    var c = easeInOut(seg(p, 0.1, 0.2));
    cut.style.strokeDashoffset = String(62 * (1 - c));
    cut.style.opacity = c > 0 && p < 0.3 ? "1" : "0";
    var o = seg(p, 0.2, 0.32);
    var a = easeBack(o) * 128;
    flapL.setAttribute("transform", "rotate(" + (-a) + " 18 62)");
    flapR.setAttribute("transform", "rotate(" + a + " 222 62)");

    // box jiggles while pieces pop, then tucks away so the collage is clean
    var gone = easeInOut(seg(p, 0.92, 0.99));
    var wob = Math.sin(p * 120) * 1.5 * seg(p, 0.38, 0.42) * (1 - seg(p, 0.86, 0.92));
    boxEl.style.transform = "translate(" + (-58 * z) + "%," + (-67 * z + gone * 30) + "%) rotate(" + wob + "deg) scale(" + (lerp(1, 0.62, z) * lerp(1, 0.55, gone)) + ")";
    boxEl.style.opacity = String(1 - gone);

    pieces.forEach(function (q) {
      var k = seg(p, START + q.i * STEP, START + q.i * STEP + DUR);
      var el = q.el;
      if (k >= 1) {
        if (el.style.transform) { el.style.transform = ""; el.style.opacity = ""; el.style.transition = ""; el.style.pointerEvents = ""; }
        return;
      }
      var e = easeOut(k);
      var x = lerp(q.dx, 0, e);
      var y = lerp(q.dy, 0, e) - Math.sin(Math.PI * k) * q.lift;
      var s = lerp(0.12, 1, Math.min(easeBack(k), 1.12));
      var spin = (1 - e) * (q.i % 2 ? 160 : -160);
      el.style.transition = "none";
      el.style.pointerEvents = "none";
      el.style.opacity = String(clamp(k * 6));
      el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + (q.r * e + spin).toFixed(2) + "deg) scale(" + s.toFixed(3) + ")";
    });

    fill.style.setProperty("--fill", p.toFixed(3));
    float.classList.toggle("is-moving", p > 0.02);
    float.classList.toggle("is-done", p > 0.985);
  }

  function progress() {
    var rect = hero.getBoundingClientRect();
    var top = parseFloat(getComputedStyle(grid).top) || 0;
    var span = hero.offsetHeight - grid.offsetHeight;
    return span > 0 ? clamp((top - rect.top) / span) : 1;
  }

  // Ease toward the scroll position so wheel steps feel smooth.
  var cur = 0, raf = 0, on = false;
  function tick() {
    raf = 0;
    if (!on) { return; }   // a frame queued just before the animation turned off
    var target = progress();
    cur += (target - cur) * 0.18;
    if (Math.abs(target - cur) < 0.0005) { cur = target; }
    render(cur);
    if (cur !== target) { raf = requestAnimationFrame(tick); }
  }
  function kick() { if (!raf) { raf = requestAnimationFrame(tick); } }

  function reset() {
    [llama, boxEl, tag, twine, mat, door].concat(pieces.map(function (q) { return q.el; })).forEach(function (el) {
      el.style.transform = ""; el.style.opacity = ""; el.style.transition = ""; el.style.pointerEvents = ""; el.style.transformOrigin = "";
    });
    bubble.setAttribute("data-scroll-line", BUBBLE_END);
    if (!bubble.hasAttribute("data-lock")) { bubble.textContent = BUBBLE_END; }
  }

  function enable() {
    root.classList.add("hs");
    measure();
    cur = progress();
    render(cur);
    window.addEventListener("scroll", kick, { passive: true });
  }
  function disable() {
    root.classList.remove("hs");
    window.removeEventListener("scroll", kick);
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    reset();
    float.classList.remove("is-moving", "is-done");
  }
  // Resize can fire before the media query's change event, so settle on/off
  // first; only re-measure if the animation is still running.
  window.addEventListener("resize", function () { onChange(); if (on) { measure(); kick(); } });
  // Runs only on wide screens, without reduced motion, and while the
  // "Pause animations" switch (js/motion.js) is off.
  function allowed() { return mq.matches && !root.classList.contains("motion-off"); }
  var onChange = function () {
    if (allowed() && !on) { on = true; enable(); }
    else if (!allowed() && on) { on = false; disable(); }
    else if (!allowed()) { root.classList.remove("hs"); }
  };
  if (mq.addEventListener) { mq.addEventListener("change", onChange); } else if (mq.addListener) { mq.addListener(onChange); }
  window.addEventListener("marlowby:motion", onChange);
  onChange();
})();
