/* Poke Marlo. Hovering (or keyboard focus) gets a dare; each click gets a
   random line. Keep going and he gets annoyed, then crashes out on poke
   CRASH_AT and hands over a real promo code (LLAMADRAMA, accepted by the
   checkout in js/subscribe.js). Nothing is saved: a reload, or coming back
   to the page, starts the whole bit over. */
(function () {
  "use strict";
  var poke = document.querySelector(".marlo-poke");
  if (!poke) { return; }
  var llama = poke.closest(".p-llama");
  var bubble = llama.querySelector(".bubble");
  var said = document.getElementById("marlo-said");
  var card = document.getElementById("marlo-code");
  var copyBtn = card.querySelector(".marlo-code__copy");
  var closeBtn = card.querySelector(".marlo-code__x");
  var codeText = card.querySelector(".marlo-code__code").textContent.trim();
  var CRASH_AT = 10;
  // Older versions remembered the crash for the tab; clear that leftover.
  try { window.sessionStorage.removeItem("marlowby-marlo-crashed"); } catch (e) { /* ignore */ }

  var CHILL = [
    "hi!",
    "boop received.",
    "that tickles.",
    "bagel?",
    "i carry boxes for a living.",
    "did you know llamas hum? hmm hmm.",
    "new york smells like pretzels and ambition.",
    "the box is safe with me. mostly.",
    "i only spit at bad wifi.",
    "next city\u2019s a secret. i\u2019m a vault.",
    "yes, the scarf is new.",
    "a pigeon in brooklyn still owes me $4.",
    "my wool is 40% fluff, 60% opinions.",
    "have you met the makers? lovely people.",
    "i took the ferry twice. for fun."
  ];
  var ANNOYED = [
    "okay, that\u2019s a lot of pokes.",
    "i\u2019m working here.",
    "you again?",
    "please. i\u2019m a professional.",
    "my wool has feelings, you know."
  ];
  var WARNING = "one more and i\u2019m DONE.";
  // Hover / focus dares, by how annoyed he is
  var DARE = [
    "go on. poke me.",
    "i dare you.",
    "you won\u2019t.",
    "bet you can\u2019t poke a llama.",
    "psst. tap me.",
    "boop me. i\u2019m bored.",
    "what are you waiting for?",
    "i double dog dare you."
  ];
  var DARE_ANNOYED = [
    "don\u2019t you dare.",
    "i can see that cursor.",
    "think very carefully.",
    "try it. see what happens."
  ];
  var DARE_AFTER = [
    "don\u2019t even think about it.",
    "no. absolutely not.",
    "i\u2019m still recovering."
  ];
  var AFTER = [
    "you already got the code.",
    "i\u2019m on break.",
    "go use it. shoo.",
    "no more pokes. union rules.",
    "still recovering."
  ];

  var osReduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function reduce() { return osReduce || document.documentElement.classList.contains("motion-off"); }
  var count = 0;
  var busy = false;
  var lastLine = "";
  var lockTimer = 0;
  var crashed = false;
  var source = "";   // what is holding the bubble: "", "hover" or "click"
  var hovering = false;

  // Shuffle bag per list: every line plays once before any repeats, and a
  // new round never starts with the line that just played.
  var bags = [];
  function pick(list) {
    var bag = null;
    for (var i = 0; i < bags.length; i++) { if (bags[i].list === list) { bag = bags[i]; } }
    if (!bag) { bag = { list: list, left: [] }; bags.push(bag); }
    if (!bag.left.length) {
      bag.left = list.slice();
      for (var j = bag.left.length - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1)), t = bag.left[j]; bag.left[j] = bag.left[k]; bag.left[k] = t;
      }
      if (bag.left.length > 1 && bag.left[bag.left.length - 1] === lastLine) { bag.left.unshift(bag.left.pop()); }
    }
    lastLine = bag.left.pop();
    return lastLine;
  }

  // Show a line in the bubble for a while, then hand the bubble back to the
  // scroll animation (js/hero-scroll.js reads data-scroll-line).
  // hold === 0 keeps the line up until release() (used for hover dares).
  function say(text, hold, from) {
    source = from || "click";
    bubble.setAttribute("data-lock", "");
    llama.classList.add("is-talking");
    bubble.textContent = text;
    if (source === "click") { said.textContent = "Marlo says: " + text; }
    bubble.classList.remove("is-pop");
    void bubble.offsetWidth;
    bubble.classList.add("is-pop");
    clearTimeout(lockTimer);
    if (hold !== 0) { lockTimer = setTimeout(release, hold || 2600); }
  }
  function release() {
    clearTimeout(lockTimer);
    source = "";
    bubble.removeAttribute("data-lock");
    llama.classList.remove("is-talking");
    bubble.textContent = bubble.getAttribute("data-scroll-line") || "brb, exploring";
  }

  function dare() {
    if (busy || source === "click") { return; }
    var list = crashed ? DARE_AFTER : count >= CRASH_AT - 4 ? DARE_ANNOYED : DARE;
    say(pick(list), 0, "hover");
  }
  function undare() { if (source === "hover") { release(); } }
  poke.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hovering = true; dare(); } });
  poke.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { hovering = false; undare(); } });
  poke.addEventListener("focus", function () { if (!hovering && poke.matches(":focus-visible")) { dare(); } });
  poke.addEventListener("blur", function () { if (!hovering) { undare(); } });

  function anim(name) {
    poke.classList.remove("is-boop", "is-shake");
    void poke.offsetWidth;
    poke.classList.add(name);
  }

  function showCard() {
    card.hidden = false;
    card.classList.remove("is-in");
    void card.offsetWidth;
    card.classList.add("is-in");
    copyBtn.textContent = "Copy code";
    copyBtn.focus({ preventScroll: true });
  }
  function hideCard() {
    if (card.hidden) { return; }
    card.hidden = true;
    poke.focus({ preventScroll: true });
  }

  function crash() {
    busy = true;
    crashed = true;
    say("THAT\u2019S IT.", 6000);
    anim("is-shake");
    var t1 = reduce() ? 200 : 700, t2 = reduce() ? 600 : 2100;
    setTimeout(function () {
      poke.classList.add("is-down");
      say("*dramatic llama collapse*", 6000);
    }, t1);
    setTimeout(function () {
      poke.classList.remove("is-down");
      say("fine. take this. just stop.", 4000);
      showCard();
      busy = false;
    }, t2);
  }

  poke.addEventListener("click", function () {
    if (busy) { return; }
    if (crashed) {
      say(pick(AFTER));
      anim("is-boop");
      showCard();
      return;
    }
    count += 1;
    if (count >= CRASH_AT) { crash(); return; }
    if (count === CRASH_AT - 1) { say(WARNING); anim("is-shake"); return; }
    if (count >= CRASH_AT - 4) { say(pick(ANNOYED)); anim("is-shake"); return; }
    say(pick(CHILL));
    anim("is-boop");
  });

  // Coming back via the browser's Back/Forward cache restores the page as it
  // was; start fresh so the poke bit can be replayed.
  function resetAll() {
    count = 0; crashed = false; busy = false; hovering = false;
    poke.classList.remove("is-down", "is-boop", "is-shake");
    card.hidden = true;
    release();
  }
  window.addEventListener("pageshow", function (e) { if (e.persisted) { resetAll(); } });

  // Size the bubble to its text: lines are balanced, then the bubble is set
  // to the width of its widest line so there is no empty space on the right.
  // Measured on an untransformed copy, because Marlo is scaled and rotated.
  var meter = document.createElement("span");
  meter.className = "bubble marlo-meter";
  meter.setAttribute("aria-hidden", "true");
  document.body.appendChild(meter);
  function fit() {
    bubble.style.width = "";
    var cs = getComputedStyle(bubble);
    if (cs.display === "none") { return; }
    meter.style.fontSize = cs.fontSize;
    // Unsized, the bubble is as wide as its text up to its max-width; give
    // the copy that same limit. The computed width ignores transforms and
    // keeps fractions (offsetWidth rounds down, which forces a wrap).
    meter.style.maxWidth = Math.ceil(parseFloat(cs.width)) + 1 + "px";
    meter.textContent = bubble.textContent;
    var range = document.createRange();
    range.selectNodeContents(meter);
    var widest = 0;
    Array.prototype.forEach.call(range.getClientRects(), function (r) { widest = Math.max(widest, r.width); });
    var extra = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
    bubble.style.width = Math.ceil(widest + extra + 1) + "px";
  }
  new MutationObserver(fit).observe(bubble, { childList: true, characterData: true, subtree: true });
  window.addEventListener("resize", fit);
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(fit); }
  fit();

  closeBtn.addEventListener("click", hideCard);
  card.addEventListener("keydown", function (e) { if (e.key === "Escape") { hideCard(); } });

  copyBtn.addEventListener("click", function () {
    function done(ok) { copyBtn.textContent = ok ? "Copied!" : "Select and copy it"; }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(codeText).then(function () { done(true); }, function () { done(false); });
      return;
    }
    // Fallback for file:// and older browsers: select the code text
    var range = document.createRange();
    range.selectNodeContents(card.querySelector(".marlo-code__code"));
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    done(ok);
  });
})();
