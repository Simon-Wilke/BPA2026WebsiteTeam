/* City detail page: reads ?id= and renders from Marlowby.data. */
(function () {
  "use strict";

  var M = window.Marlowby;
  var esc = M.render.esc;
  var root = document.getElementById("city-root");
  var id = new URLSearchParams(window.location.search).get("id");
  var city = id ? M.data.city(id) : null;

  function setMeta(title, description) {
    document.title = title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) { meta.setAttribute("content", description); }
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) { ogTitle.setAttribute("content", title); }
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) { ogDesc.setAttribute("content", description); }
  }

  function crumbs(name) {
    return '<nav aria-label="Breadcrumb"><ol class="breadcrumb">' +
      '<li><a href="index.html">Home</a></li>' +
      '<li><a href="cities.html">Cities</a></li>' +
      '<li><span aria-current="page">' + esc(name) + "</span></li></ol></nav>";
  }

  if (!city) {
    setMeta("City not found | Marlowby", "That Marlowby city page could not be found. Browse all cities to find your next edition.");
    root.innerHTML = '<div class="page-head"><div class="container">' + crumbs("Not found") +
      "<h1>We couldn&rsquo;t find that city</h1>" +
      '<p class="lede">The link may be out of date. Browse the full list to find the city you wanted.</p>' +
      '<p><a class="btn btn--primary" href="cities.html">Browse all cities</a></p></div></div>';
    return;
  }

  if (city.id === M.data.edition.cityId) {
    window.location.replace("box.html");
    return;
  }

  setMeta(city.name + ", " + city.stateCode + " | Marlowby city edition",
    city.name + " on Marlowby: " + city.tagline + " " + (city.status === "launch" ? "A launch city for the monthly box." : "A city coming soon to the monthly box."));

  var MOUTH = { "nyc": 52, "chicago": 53, "new-orleans": 60, "san-francisco": 57, "nashville": 46, "austin": 68, "seattle": 36, "philadelphia": 82 };
  var SNOUT = { "nyc": 35, "chicago": 35, "new-orleans": 35, "san-francisco": 36, "nashville": 18, "austin": 29, "seattle": 37, "philadelphia": 31 };
  var launch = city.status === "launch";
  var body;
  if (launch) {
    body = '<section class="section" aria-labelledby="preview-title"><div class="container">' +
      '<div class="section-head"><p class="eyebrow">A first look</p><h2 id="preview-title">What an edition could include</h2>' +
      '<p class="lede">Here is the direction for a ' + esc(city.name) + " edition: three items from local makers.</p></div>" +
      '<ul class="preview-list">' + city.preview.map(function (p) {
        return "<li><span class=\"badge badge--paper\">" + esc(p.category) + "</span><h3>" + esc(p.name) + "</h3><p>" + esc(p.note) +
          '</p><p class="muted">' + esc(p.maker) + "</p></li>";
      }).join("") + "</ul></div></section>";
  } else {
    body = '<section class="section" aria-labelledby="theme-title"><div class="container split split--top">' +
      '<div><p class="eyebrow">Coming soon</p><h2 id="theme-title">The idea for this edition</h2></div>' +
      "<div><p class=\"lede\">" + esc(city.theme) + ".</p>" +
      "<p>This city is on Marlowby&rsquo;s future list. Makers have not been chosen, so there is no item preview yet. When an edition is planned, it would follow the same format: roughly four to six local items and a pocket guide.</p></div></div></section>";
  }

  var others = M.data.cities.filter(function (c) { return c.id !== city.id; }).slice(0, 3);

  root.innerHTML =
    '<section class="detail-hero" data-city="' + esc(city.id) + '" aria-labelledby="city-title"><div class="container split">' +
    "<div>" + crumbs(city.name) +
    '<div class="card__meta"><span class="city-label">' + esc(city.stateCode) + '</span><span class="badge badge--paper">' + (launch ? "Launch city" : "Coming soon") + "</span><span class=\"badge badge--paper\">" + esc(city.region) + "</span></div>" +
    '<h1 id="city-title" class="mt-5">' + esc(city.name) + ", " + esc(city.state) + "</h1>" +
    '<p class="lede">' + esc(city.tagline) + "</p><p>" + esc(city.description) + "</p>" +
    '<div class="btn-row"><a class="btn btn--primary" href="subscribe.html">Get your first box</a><a class="btn" href="cities.html">All cities</a></div></div>' +
    '<div class="scene-wrap"><div class="feature-photo">' + M.render.picture(city.photo, { eager: true }) + '</div>' +
    '<div class="scene-group" style="--mouth:' + MOUTH[city.id] + '%;--snout:' + SNOUT[city.id] + '%"><img class="scene" src="assets/svg/scene-' + esc(city.id) + '.svg" alt="" width="172" height="172">' +
    '<span class="bubble" aria-hidden="true">' + esc(city.marlo) + "</span></div></div></div></section>" +
    body +
    '<section class="section section--paper" aria-labelledby="more-title"><div class="container">' +
    '<div class="section-head"><h2 id="more-title">More cities to explore</h2></div>' +
    '<div class="grid grid--3">' + others.map(M.render.cityCard).join("") + "</div></div></section>";
})();
