/* Checkout. No payment, no network requests. Only non-sensitive
   details (name, email, optional city) are kept in this tab's sessionStorage. */
(function () {
  "use strict";

  var M = window.Marlowby;
  var data = M.data;
  var KEY = "marlowby-checkout";
  var STEPS = ["step-1", "step-2", "step-3", "step-4", "done"];

  var state = load();
  var params = new URLSearchParams(window.location.search);
  var planParam = params.get("plan");
  if (planParam && data.plan(planParam)) { state.plan = planParam; }
  if (!data.plan(state.plan)) { state.plan = "monthly"; }
  var promoParam = params.get("promo");
  var promoFromLink = !!(promoParam && data.promo(promoParam));
  if (promoFromLink) { state.promo = data.promo(promoParam).code; }

  // ---------- storage ----------
  function load() {
    try {
      var raw = window.sessionStorage.getItem(KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return {
        plan: typeof parsed.plan === "string" ? parsed.plan : "monthly",
        name: typeof parsed.name === "string" ? parsed.name : "",
        email: typeof parsed.email === "string" ? parsed.email : "",
        city: typeof parsed.city === "string" ? parsed.city : "",
        promo: typeof parsed.promo === "string" && data.promo(parsed.promo) ? data.promo(parsed.promo).code : "",
        completed: parsed.completed === true
      };
    } catch (e) {
      return { plan: "monthly", name: "", email: "", city: "", promo: "", completed: false };
    }
  }

  function save() {
    try { window.sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable: the flow still works for this page view */ }
  }

  function clear() {
    try { window.sessionStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  }

  // ---------- elements ----------
  var $ = function (id) { return document.getElementById(id); };
  var planBox = $("plan-options");
  var live = $("step-live");
  var form = $("details-form");
  var confirmForm = $("confirm-form");
  var nameInput = $("f-name");
  var emailInput = $("f-email");
  var citySelect = $("f-city");
  var ack = $("f-ack");
  var errorSummary = $("error-summary");
  var ackSummary = $("ack-summary");

  // ---------- helpers ----------
  function money(n) { return "$" + n.toFixed(Number.isInteger(n) ? 0 : 2); }
  // Plan price with any promo applied, rounded to the cent.
  function pricing() {
    var plan = data.plan(state.plan);
    var promo = data.promo(state.promo);
    var discount = promo ? Math.round(plan.total * promo.percent) / 100 : 0;
    return { plan: plan, promo: promo, discount: discount, total: Math.round((plan.total - discount) * 100) / 100 };
  }

  function el(tag, text, className) {
    var node = document.createElement(tag);
    if (text !== undefined) { node.textContent = text; }
    if (className) { node.className = className; }
    return node;
  }

  function row(list, label, value) {
    var li = el("li");
    li.appendChild(el("span", label + ":"));
    li.appendChild(el("strong", value));
    list.appendChild(li);
  }

  function fillSummaryList(list) {
    var price = pricing();
    var plan = price.plan;
    var cityName = state.city ? (data.city(state.city) || {}).name : "No preference";
    list.textContent = "";
    row(list, "Plan", plan.name + " (" + money(plan.total) + " total)");
    if (price.promo) {
      row(list, "Promo", price.promo.code + " (\u2212" + money(price.discount) + ")");
      row(list, "Total after promo", money(price.total));
    }
    row(list, "Edition", "Edition 01: New York City");
    row(list, "Name", state.name || "Not entered");
    row(list, "Email", state.email || "Not entered");
    row(list, "Curious about", cityName);
  }

  // ---------- plan options ----------
  function renderPlans() {
    planBox.textContent = "";
    var legend = el("legend", "Subscription plan", "visually-hidden");
    planBox.appendChild(legend);
    data.plans.forEach(function (plan) {
      var label = el("label", undefined, "plan-option");
      var input = document.createElement("input");
      input.type = "radio";
      input.name = "plan";
      input.value = plan.id;
      input.checked = plan.id === state.plan;
      input.addEventListener("change", function () {
        state.plan = plan.id;
        save();
        updateSummary();
      });
      var box = el("span", undefined, "plan-option__box");
      box.appendChild(el("span", undefined, "plan-option__radio"));
      var text = el("span");
      text.appendChild(el("span", plan.name, "plan-option__name"));
      text.appendChild(el("span", plan.months === 1 ? "Billed monthly" : money(plan.total) + " for " + plan.months + " editions", "plan-option__sub"));
      box.appendChild(text);
      box.appendChild(el("span", money(plan.perMonth) + " per box", "plan-option__price"));
      label.appendChild(input);
      label.appendChild(box);
      planBox.appendChild(label);
    });
  }

  function updateSummary() {
    var price = pricing();
    var plan = price.plan;
    $("sum-plan").textContent = plan.name;
    $("sum-per").textContent = money(plan.perMonth);
    $("sum-billing").textContent = plan.months === 1 ? "Monthly" : "Once, for " + plan.months + " editions";
    Array.prototype.forEach.call(document.querySelectorAll(".sum-discount"), function (n) { n.hidden = !price.promo; });
    $("sum-promo-code").textContent = price.promo ? "(" + price.promo.code + ")" : "";
    $("sum-discount").textContent = price.promo ? "\u2212" + money(price.discount) : "";
    $("sum-total").textContent = money(price.total);
    renderPromo();
  }
  // ---------- promo code ----------
  var promoForm = $("promo-form");
  var promoInput = $("f-promo");
  var promoMsg = $("promo-msg");
  function promoMessage(text, isError) {
    promoMsg.textContent = text;
    promoMsg.classList.toggle("is-error", !!isError);
    if (isError) { promoInput.setAttribute("aria-invalid", "true"); } else { promoInput.removeAttribute("aria-invalid"); }
  }
  function renderPromo() {
    var promo = data.promo(state.promo);
    $("promo-applied").hidden = !promo;
    promoForm.querySelector(".promo__row").hidden = !!promo;
    $("promo-applied-code").textContent = promo ? promo.code : "";
    $("promo-applied-label").textContent = promo ? promo.label : "";
    $("promo-remove").setAttribute("aria-label", promo ? "Remove promo code " + promo.code : "Remove promo code");
  }
  promoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var value = promoInput.value.trim();
    if (!value) { promoMessage("Enter a promo code.", true); promoInput.focus(); return; }
    var promo = data.promo(value);
    if (!promo) { promoMessage("That code doesn\u2019t work. Check the spelling and try again.", true); promoInput.focus(); return; }
    state.promo = promo.code;
    save();
    promoInput.value = "";
    updateSummary();
    promoMessage(promo.code + " applied: " + promo.label + ".", false);
    $("promo-remove").focus();
  });
  promoInput.addEventListener("input", function () { if (promoInput.getAttribute("aria-invalid")) { promoMessage("", false); } });
  $("promo-remove").addEventListener("click", function () {
    state.promo = "";
    save();
    updateSummary();
    promoMessage("Promo code removed.", false);
    promoInput.focus();
  });

  function renderEdition() {
    var list = $("edition-items");
    list.textContent = "";
    data.items.forEach(function (item) {
      list.appendChild(el("li", item.name + " (" + item.category.toLowerCase() + ")"));
    });
  }

  function renderCities() {
    data.cities.forEach(function (c) {
      var o = document.createElement("option");
      o.value = c.id;
      o.textContent = c.name + ", " + c.stateCode;
      citySelect.appendChild(o);
    });
    citySelect.value = state.city;
  }

  // ---------- validation ----------
  var rules = {
    name: function () {
      var v = nameInput.value.trim();
      if (!v) { return "Enter your name."; }
      if (v.length < 2) { return "Your name needs at least 2 characters."; }
      return "";
    },
    email: function () {
      var v = emailInput.value.trim();
      if (!v) { return "Enter your email address."; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { return "Enter an email address like name@example.com."; }
      return "";
    }
  };

  function showError(input, errorEl, message) {
    errorEl.textContent = message;
    errorEl.classList.toggle("is-visible", message !== "");
    if (message) { input.setAttribute("aria-invalid", "true"); }
    else { input.removeAttribute("aria-invalid"); }
  }

  function checkField(key) {
    var input = key === "name" ? nameInput : emailInput;
    var message = rules[key]();
    showError(input, $(key + "-error"), message);
    return message;
  }

  nameInput.addEventListener("blur", function () { if (nameInput.value || nameInput.getAttribute("aria-invalid")) { checkField("name"); } });
  emailInput.addEventListener("blur", function () { if (emailInput.value || emailInput.getAttribute("aria-invalid")) { checkField("email"); } });
  nameInput.addEventListener("input", function () { if (nameInput.getAttribute("aria-invalid")) { checkField("name"); } });
  emailInput.addEventListener("input", function () { if (emailInput.getAttribute("aria-invalid")) { checkField("email"); } });

  function storeDetails() {
    state.name = nameInput.value.trim();
    state.email = emailInput.value.trim();
    state.city = citySelect.value;
    save();
  }

  [nameInput, emailInput, citySelect].forEach(function (f) { f.addEventListener("change", storeDetails); });
  [nameInput, emailInput].forEach(function (f) { f.addEventListener("input", storeDetails); });

  function hasValidDetails() {
    var okName = state.name.trim().length >= 2;
    var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(state.email);
    return okName && okEmail;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var problems = [];
    var nameMsg = checkField("name");
    var emailMsg = checkField("email");
    if (nameMsg) { problems.push({ id: "f-name", text: nameMsg }); }
    if (emailMsg) { problems.push({ id: "f-email", text: emailMsg }); }
    if (problems.length) {
      errorSummary.textContent = "";
      errorSummary.appendChild(el("strong", problems.length === 1 ? "Please fix 1 problem:" : "Please fix " + problems.length + " problems:"));
      var ul = el("ul");
      problems.forEach(function (p) {
        var li = el("li");
        var a = el("a", p.text);
        a.href = "#" + p.id;
        a.addEventListener("click", function (e) { e.preventDefault(); $(p.id).focus(); });
        li.appendChild(a);
        ul.appendChild(li);
      });
      errorSummary.appendChild(ul);
      errorSummary.hidden = false;
      errorSummary.focus();
      return;
    }
    errorSummary.hidden = true;
    storeDetails();
    window.location.hash = "step-4";
  });

  confirmForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!ack.checked) {
      showError(ack, $("ack-error"), "Check the box to confirm you understand.");
      ackSummary.textContent = "Please confirm that you understand.";
      ackSummary.hidden = false;
      ack.focus();
      return;
    }
    showError(ack, $("ack-error"), "");
    ackSummary.hidden = true;
    state.completed = true;
    save();
    window.location.hash = "done";
  });

  ack.addEventListener("change", function () {
    if (ack.checked) { showError(ack, $("ack-error"), ""); ackSummary.hidden = true; }
  });

  // ---------- express checkout (not connected to any payment service) ----------
  Array.prototype.forEach.call(document.querySelectorAll("[data-wallet]"), function (btn) {
    btn.addEventListener("click", function () {
      $("express-note").textContent = "Express checkout isn\u2019t available on this site. Enter your name and email below to continue.";
      nameInput.focus();
    });
  });

  // ---------- step navigation ----------
  var buttons = document.querySelectorAll("[data-go]");
  Array.prototype.forEach.call(buttons, function (b) {
    b.addEventListener("click", function () {
      var n = b.getAttribute("data-go");
      window.location.hash = "step-" + n;
    });
  });

  $("start-over").addEventListener("click", function () {
    clear();
    state = { plan: "monthly", name: "", email: "", city: "", promo: "", completed: false };
    promoMessage("", false);
    nameInput.value = "";
    emailInput.value = "";
    citySelect.value = "";
    ack.checked = false;
    renderPlans();
    updateSummary();
    window.location.hash = "step-1";
  });

  var titles = {
    "step-1": "Step 1 of 4: choose your plan",
    "step-2": "Step 2 of 4: review the edition",
    "step-3": "Step 3 of 4: your details",
    "step-4": "Step 4 of 4: review and confirm",
    "done": "All set"
  };

  function resolve(name) {
    if (STEPS.indexOf(name) === -1) { return "step-1"; }
    if (name === "done" && !state.completed) { return hasValidDetails() ? "step-4" : "step-1"; }
    if (name === "step-4" && !hasValidDetails()) { return "step-3"; }
    return name;
  }

  function show(name, moveFocus) {
    STEPS.forEach(function (id) { $(id).hidden = id !== name; });
    var index = STEPS.indexOf(name);
    var items = document.querySelectorAll("#stepper li");
    Array.prototype.forEach.call(items, function (li, i) {
      li.classList.toggle("is-done", i < index || name === "done");
      if (i === index) { li.setAttribute("aria-current", "step"); } else { li.removeAttribute("aria-current"); }
    });
    if (name === "step-4") { fillSummaryList($("review-list")); }
    if (name === "done") {
      fillSummaryList($("done-list"));
      $("done-message").textContent = "Thanks" + (state.name ? ", " + state.name : "") + ". Here is your summary.";
    }
    if (name === "step-3") {
      nameInput.value = state.name;
      emailInput.value = state.email;
      citySelect.value = state.city;
    }
    document.title = titles[name] + " | Marlowby checkout";
    live.textContent = titles[name];
    if (moveFocus) {
      var panel = $(name);
      panel.focus({ preventScroll: true });
      panel.scrollIntoView({ block: "start" });
    }
  }

  function route(moveFocus) {
    var wanted = window.location.hash.replace("#", "") || "step-1";
    var target = resolve(wanted);
    if (target !== wanted) {
      window.location.replace("#" + target);
    }
    show(target, moveFocus);
  }

  window.addEventListener("hashchange", function () { route(true); });

  renderPlans();
  renderEdition();
  renderCities();
  updateSummary();
  if (promoFromLink) { save(); promoMessage("Applied from Marlo\u2019s link.", false); }
  route(false);
})();
