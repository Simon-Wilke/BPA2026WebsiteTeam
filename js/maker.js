/* Maker profile page: reads ?id= and renders from Marlowby.data. */
(function () {
  "use strict";

  var M = window.Marlowby;
  var esc = M.render.esc;
  var root = document.getElementById("maker-root");
  var id = new URLSearchParams(window.location.search).get("id");
  var maker = id ? M.data.maker(id) : null;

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
      '<li><a href="box.html">The Box</a></li>' +
      '<li><span aria-current="page">' + esc(name) + "</span></li></ol></nav>";
  }

  if (!maker) {
    setMeta("Maker not found | Marlowby", "That Marlowby maker profile could not be found. Return to the box to meet the featured makers.");
    root.innerHTML = '<div class="page-head"><div class="container">' + crumbs("Not found") +
      "<h1>We couldn&rsquo;t find that maker</h1>" +
      '<p class="lede">The link may be out of date. Meet the featured makers on the box page.</p>' +
      '<p><a class="btn btn--primary" href="box.html#makers">Meet the makers</a></p></div></div>';
    return;
  }

  setMeta(maker.name + " | " + maker.type + " | Marlowby",
    maker.name + " is a " + maker.type.toLowerCase() + " in " + maker.location + ", featured in Marlowby's New York City edition.");

  var items = M.data.items.filter(function (i) { return i.maker === maker.id; });

  root.innerHTML =
    '<section class="detail-hero" data-city="nyc"><div class="container">' + crumbs(maker.name) +
    '<div class="card__meta"><span class="badge badge--paper">' + esc(maker.type) + '</span></div>' +
    '<h1 class="mt-5">' + esc(maker.name) + "</h1>" +
    '<p class="lede">' + esc(maker.location) + "</p></div></section>" +
    '<section class="section"><div class="container split split--top">' +
    '<div><h2>Their story</h2><p>' + esc(maker.story) + "</p></div>" +
    "<div><h2>Why Marlowby picked them</h2><p>" + esc(maker.why) + '</p><h3>What they care about</h3><p>' + esc(maker.values) + "</p></div></div></section>" +
    '<section class="section section--paper"><div class="container">' +
    '<div class="section-head"><h2>In the box</h2></div>' +
    '<div class="grid grid--3">' + items.map(M.render.itemCard).join("") + "</div>" +
    '<p class="mt-6"><a class="btn" href="box.html#makers">Back to all makers</a> <a class="btn btn--primary" href="subscribe.html">Get your first box</a></p>' +
    "</div></section>";
})();
