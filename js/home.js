/* ============================================================
   Maison Haya — homepage renderer
   ============================================================ */
'use strict';

(function () {
  const colGrid = document.getElementById('collections-grid');
  if (!colGrid) return; /* not the homepage */

  /* featured collections */
  colGrid.innerHTML = COLLECTIONS.map(c =>
    '<a class="col-card" href="' + ROOT + 'pages/shop.html?col=' + c.id + '" data-reveal>' +
    '<img src="' + art(c.art) + '" alt="' + c.name + ' collection artwork" loading="lazy" width="600" height="800">' +
    '<span class="col-tag">' + c.season + '</span>' +
    '<span class="col-body"><span class="col-name">' + c.name + '</span><span class="col-desc">' + c.desc + '</span>' +
    '<span class="col-link">Explore the collection &rarr;</span></span></a>'
  ).join('');

  /* latest hijab trends */
  const trends = Store.products().filter(p => p.trend).slice(0, 4);
  document.getElementById('trend-grid').innerHTML = trends.map(p => MHUI.card(p)).join('');

  /* tutorials preview */
  document.getElementById('tut-grid').innerHTML = TUTORIALS.slice(0, 3).map(t =>
    '<a class="tut-card" href="' + ROOT + 'pages/tutorials.html#t-' + t.slug + '" data-reveal>' +
    '<img src="' + art(t.art) + '" alt="Steps for ' + t.title + '" loading="lazy" width="600" height="800">' +
    '<span class="tut-meta"><span class="chip">' + t.level + '</span><span>' + t.minutes + ' min read</span></span>' +
    '<h3>' + t.title + '</h3></a>'
  ).join('');

  /* popular products */
  const popular = Store.products().filter(p => p.featured).slice(0, 4);
  document.getElementById('popular-grid').innerHTML = popular.map(p => MHUI.card(p)).join('');

  /* journal preview */
  document.getElementById('blog-grid').innerHTML = Store.posts().slice(0, 3).map(b =>
    '<a class="blog-card" href="' + ROOT + 'pages/post.html?slug=' + encodeURIComponent(b.slug) + '" data-reveal>' +
    '<img src="' + (b.img || art(b.art)) + '" alt="Cover art for ' + b.title + '" loading="lazy" width="600" height="800">' +
    '<span class="p-cat">' + b.category + ' &middot; ' + b.read + ' min</span>' +
    '<h3>' + b.title + '</h3><p>' + b.excerpt + '</p></a>'
  ).join('');

  /* fill any static data-art images (hero, editorial split) */
  document.querySelectorAll('img[data-art]').forEach(img => { img.src = art(img.dataset.art); });

  MHUI.observe(document);
})();