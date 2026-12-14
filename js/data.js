/* ============================================================
   data.js — shared data namespace for Maison Haya
   Defines window.DB (alias window.DATA) on the FIRST line so
   no other file can ever read a property of undefined.
   ============================================================ */

window.DB = window.DB || {};          // created immediately — never undefined
window.DATA = window.DATA || window.DB; // backwards-compatible alias

(function () {
  'use strict';

  /* ---------- deterministic pseudo-random (for seeded art) ---------- */

  function hashStr(str) {
    var h = 2166136261;
    str = String(str || '');
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function rng(seed) {
    var s = hashStr(seed) || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >> 17;
      s ^= s << 5;  s >>>= 0;
      return s / 4294967296;
    };
  }

  /* ---------- seeded SVG artwork generator ---------- */

  var PALETTES = [
    ['#f5efe6', '#e8d5c4', '#c9a227', '#5c4033'],
    ['#fdf6f0', '#f3d9d2', '#b76e79', '#4a342e'],
    ['#faf7f2', '#e6dfd3', '#a67c52', '#3e2f23'],
    ['#f9f4ef', '#ecd9c6', '#d4af7a', '#5a4634']
  ];

  /* art(kind, seed) -> data-URI SVG used for posts / categories / hero */
  function art(kind, seed) {
    var r = rng(kind + ':' + seed);
    var p = PALETTES[Math.floor(r() * PALETTES.length)];
    var shapes = '';
    for (var i = 0; i < 6; i++) {
      var x = Math.floor(r() * 800);
      var y = Math.floor(r() * 600);
      var w = 80 + Math.floor(r() * 260);
      var h = 80 + Math.floor(r() * 220);
      var c = p[Math.floor(r() * p.length)];
      shapes += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
        '" rx="' + Math.floor(r() * 60) + '" fill="' + c + '" opacity="0.' +
        (4 + Math.floor(r() * 5)) + '" transform="rotate(' + Math.floor(r() * 40 - 20) +
        ' ' + x + ' ' + y + ')"/>';
    }
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
      '<rect width="800" height="600" fill="' + p[0] + '"/>' + shapes +
      '<text x="40" y="560" font-family="Georgia, serif" font-size="34" fill="' + p[3] +
      '" opacity="0.75">' + String(seed).replace(/[<>&]/g, '') + '</text></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  /* img(product) -> product image or generated fallback */
  function img(product) {
    if (product && product.images && product.images.length) return product.images[0];
    return art('product', product ? (product.name || product.slug || 'item') : 'item');
  }

  /* ---------- catalogue accessors (lazy, delegate to store.js) ---------- */

  function posts() {
    return (window.Store && window.Store.posts) ? window.Store.posts() : [];
  }

  function products() {
    return (window.Store && window.Store.products) ? window.Store.products() : [];
  }

  function cats() {
    return (window.Store && window.Store.cats) ? window.Store.cats() : [];
  }

  /* productBySlug(slug) -> product object or null */
  function productBySlug(slug) {
    var list = products();
    for (var i = 0; i < list.length; i++) {
      if (list[i].slug === slug) return list[i];
    }
    return null;
  }

  /* postBySlug(slug) -> post object or null */
  function postBySlug(slug) {
    var list = posts();
    for (var i = 0; i < list.length; i++) {
      if (list[i].slug === slug) return list[i];
    }
    return null;
  }

  /* ---------- publish on the namespace created at the top ---------- */

  window.DB.hashStr = hashStr;
  window.DB.rng = rng;
  window.DB.art = art;
  window.DB.img = img;
  window.DB.posts = posts;
  window.DB.products = products;
  window.DB.cats = cats;
  window.DB.productBySlug = productBySlug;
  window.DB.postBySlug = postBySlug;
})();