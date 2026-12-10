/* Shared card builders and [data-render] hooks used by several pages. */
(function (global) {
  "use strict";

  var M = (global.Marlowby = global.Marlowby || {});
  var data = M.data;

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function picture(key, options) {
    var p = data.photos[key];
    if (!p) { return ""; }
    var o = options || {};
    var lazy = o.eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
    return '<picture><source type="image/webp" srcset="assets/img/' + key + '.webp">' +
      '<img src="assets/img/' + key + '.jpg" alt="' + esc(o.alt === undefined ? p.alt : o.alt) + '" width="' + p.w + '" height="' + p.h + '" ' + lazy + "></picture>";
  }

  function cityHref(city) {
    return city.id === data.edition.cityId ? "box.html" : "city.html?id=" + encodeURIComponent(city.id);
  }

  function itemCard(item) {
    var maker = item.maker ? data.maker(item.maker) : null;
    var makerLine = maker
      ? 'Made by <a href="maker.html?id=' + esc(maker.id) + '">' + esc(maker.name) + "</a>, " + esc(maker.location) + ''
      : esc(item.makerLabel || "");
    return '<article class="card">' +
      '<div class="card__media" style="--accent:' + esc(item.artBg) + '">' + M.art(item.art) + "</div>" +
      '<div class="card__body">' +
      '<div class="card__meta"><span class="badge badge--paper">' + esc(item.category) + "</span></div>" +
      "<h3>" + esc(item.name) + "</h3>" +
      "<p>" + esc(item.what) + "</p>" +
      '<p class="card__maker">' + makerLine + "</p>" +
      '<p class="card__why"><strong>Why it&rsquo;s in the box:</strong> ' + esc(item.why) + "</p>" +
      "</div></article>";
  }

  function makerCard(maker) {
    return '<article class="card card--link">' +
      '<div class="card__body">' +
      '<div class="card__meta"><span class="badge badge--paper">' + esc(maker.type) + '</span></div>' +
      '<h3><a class="card__title-link" href="maker.html?id=' + esc(maker.id) + '">' + esc(maker.name) + "</a></h3>" +
      '<p class="muted">' + esc(maker.location) + "</p>" +
      "<p>" + esc(maker.why) + "</p>" +
      '<p class="card__action"><span aria-hidden="true">Discover the maker &rarr;</span><span class="visually-hidden">Discover the maker: ' + esc(maker.name) + "</span></p>" +
      "</div></article>";
  }

  function cityCard(city) {
    var status = city.status === "launch" ? "Launch city" : "Coming soon";
    return '<article class="card card--link" data-city="' + esc(city.id) + '">' +
      '<div class="card__media">' + picture(city.photo) + '<img class="scene" src="assets/svg/scene-' + esc(city.id) + '.svg" alt="" width="172" height="172" loading="lazy" decoding="async"></div>' +
      '<div class="card__body">' +
      '<div class="card__meta"><span class="city-label">' + esc(city.stateCode) + '</span><span class="badge badge--paper">' + status + "</span></div>" +
      '<h3><a class="card__title-link" href="' + cityHref(city) + '">' + esc(city.name) + "<span class=\"visually-hidden\">, " + esc(city.state) + "</span></a></h3>" +
      "<p>" + esc(city.tagline) + "</p>" +
      "</div></article>";
  }

  function planCard(plan) {
    var price = plan.months === 1
      ? "Billed monthly"
      : "$" + plan.total + " billed once for " + plan.months + " editions";
    return '<article class="card plan' + (plan.highlight ? " plan--highlight" : "") + '">' +
      '<div class="card__body">' +
      (plan.highlight ? '<span class="badge badge--terracotta">' + esc(plan.highlight) + "</span>" : "") +
      "<h3>" + esc(plan.name) + "</h3>" +
      '<p class="plan__price"><span class="plan__amount">$' + plan.perMonth + '</span> <span class="plan__unit">per box</span></p>' +
      '<p class="muted">' + price + "</p>" +
      "<p>" + esc(plan.blurb) + "</p>" +
      '<p class="card__action"><a class="btn btn--primary" href="subscribe.html?plan=' + esc(plan.id) + '">Choose ' + esc(plan.name) + "</a></p>" +
      "</div></article>";
  }

  M.render = {
    esc: esc,
    picture: picture,
    cityHref: cityHref,
    itemCard: itemCard,
    makerCard: makerCard,
    cityCard: cityCard,
    planCard: planCard
  };

  function fill(el) {
    var kind = el.getAttribute("data-render");
    var limit = parseInt(el.getAttribute("data-limit"), 10);
    var list;
    var build;
    if (kind === "items") { list = data.items; build = itemCard; }
    else if (kind === "makers") { list = data.makers; build = makerCard; }
    else if (kind === "plans") { list = data.plans; build = planCard; }
    else if (kind === "guide") {
      el.innerHTML = data.city(data.edition.cityId).guide.map(function (g) {
        return "<li><strong>" + esc(g.label) + "</strong>" + esc(g.text) + "</li>";
      }).join("");
      return;
    } else if (kind === "cities") {
      list = data.cities.filter(function (c) {
        return el.hasAttribute("data-launch-only") ? c.status === "launch" : true;
      });
      build = cityCard;
    } else { return; }
    if (limit) { list = list.slice(0, limit); }
    el.innerHTML = list.map(build).join("");
  }

  var targets = document.querySelectorAll("[data-render]");
  for (var i = 0; i < targets.length; i += 1) { fill(targets[i]); }
})(window);
