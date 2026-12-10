/* Cities page: client-side search plus region and status filters. */
(function () {
  "use strict";

  var M = window.Marlowby;
  var cities = M.data.cities;

  var input = document.getElementById("city-search");
  var clearBtn = document.getElementById("search-clear");
  var results = document.getElementById("city-results");
  var status = document.getElementById("results-status");
  var empty = document.getElementById("empty-state");
  var emptyMessage = document.getElementById("empty-message");
  var resetBtn = document.getElementById("reset-all");
  var regionChips = document.getElementById("region-chips");
  var statusChips = document.getElementById("status-chips");

  var state = { q: "", region: "all", status: "all" };

  function haystack(city) {
    return [city.name, city.state, city.stateCode, city.region, city.tagline, city.description, city.theme || ""]
      .concat(city.keywords)
      .join(" ")
      .toLowerCase();
  }

  function matches(city) {
    if (state.region !== "all" && city.region !== state.region) { return false; }
    if (state.status !== "all" && city.status !== state.status) { return false; }
    var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) { return true; }
    var text = haystack(city);
    return terms.every(function (t) { return text.indexOf(t) !== -1; });
  }

  function describeFilters() {
    var parts = [];
    if (state.q.trim()) { parts.push("\u201c" + state.q.trim() + "\u201d"); }
    if (state.region !== "all") { parts.push(state.region); }
    if (state.status !== "all") { parts.push(state.status === "launch" ? "launch cities" : "coming soon"); }
    return parts.join(", ");
  }

  function update() {
    var list = cities.filter(matches);
    results.innerHTML = list.map(M.render.cityCard).join("");
    results.hidden = list.length === 0;
    empty.hidden = list.length !== 0;

    var count = list.length === 1 ? "1 city" : list.length + " cities";
    var filters = describeFilters();
    if (list.length === 0) {
      status.textContent = "No cities found.";
      emptyMessage.textContent = "We could not find a city that matches " + (filters || "your search") + ". Check the spelling, try a broader word like \u201cmusic\u201d or reset the filters.";
    } else {
      status.textContent = "Showing " + count + (filters ? " for " + filters : "") + ".";
    }
  }

  function setPressed(group, value) {
    var buttons = group.querySelectorAll(".chip");
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].setAttribute("aria-pressed", String(buttons[i].getAttribute("data-value") === value));
    }
  }

  input.addEventListener("input", function () {
    state.q = input.value;
    update();
  });

  clearBtn.addEventListener("click", function () {
    input.value = "";
    state.q = "";
    update();
    input.focus();
  });

  regionChips.addEventListener("click", function (event) {
    var btn = event.target.closest(".chip");
    if (!btn) { return; }
    state.region = btn.getAttribute("data-value");
    setPressed(regionChips, state.region);
    update();
  });

  statusChips.addEventListener("click", function (event) {
    var btn = event.target.closest(".chip");
    if (!btn) { return; }
    state.status = btn.getAttribute("data-value");
    setPressed(statusChips, state.status);
    update();
  });

  resetBtn.addEventListener("click", function () {
    input.value = "";
    state = { q: "", region: "all", status: "all" };
    setPressed(regionChips, "all");
    setPressed(statusChips, "all");
    update();
    input.focus();
  });

  var preset = new URLSearchParams(window.location.search).get("q");
  if (preset) {
    input.value = preset.slice(0, 60);
    state.q = input.value;
  }

  update();
})();
