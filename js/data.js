/* ============================================================
   data.js — shared data namespace for the whole site.
   RULE: window.DB is created on the FIRST line so that no other
   script (inline or external) can ever read it before it exists.
   ============================================================ */

/* 1. Namespace exists immediately — before anything else runs. */
window.DB = window.DB || {};
window.DATA = window.DB; // legacy alias used by older pages

(function (DB) {
  'use strict';

  /* ---------- small deterministic helpers ---------- */

  // String -> number hash, used to seed the pseudo-random generator
  // so the same slug always produces the same generated artwork.
  function hashStr(str) {
    var h = 2166136261;
    str = String(str || '');
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  // Seeded pseudo-random generator (mulberry32).
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- generated artwork (SVG data URIs) ---------- */

  // Deterministic elegant "fabric" artwork for a given seed string.
  function art(seed, w, h, label) {
    w = w || 800; h = h || 1000;
    var r = rng(hashStr(seed));
    var hues = [28, 340, 20, 350, 35, 330]; // blush / champagne / beige family
    var hue = hues[Math.floor(r() * hues.length)];
    var bg = 'hsl(' + hue + ',' + (18 + Math.floor(r() * 14)) + '%,' + (88 + Math.floor(r() * 6)) + '%)';
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<rect width="100%" height="100%" fill="' + bg + '"/>';
    var waves = 5 + Math.floor(r() * 5);
    for (var i = 0; i < waves; i++) {
      var y = (h / waves) * i + r() * 60;
      var op = (0.08 + r() * 0.14).toFixed(2);
      var col = 'hsl(' + (hue + (r() * 30 - 15)).toFixed(0) + ',32%,' + (55 + r() * 25).toFixed(0) + '%)';
      svg += '<path d="M0 ' + y.toFixed(0) +
        ' Q ' + (w * 0.3).toFixed(0) + ' ' + (y - 60 + r() * 120).toFixed(0) +
        ' ' + (w * 0.6).toFixed(0) + ' ' + (y + r() * 80).toFixed(0) +
        ' T ' + w + ' ' + (y - 20 + r() * 60).toFixed(0) +
        '" fill="none" stroke="' + col + '" stroke-width="' + (8 + r() * 30).toFixed(0) + '" opacity="' + op + '"/>';
    }
    if (label) {
      svg += '<text x="50%" y="94%" text-anchor="middle" font-family="Georgia, serif" ' +
        'font-size="' + Math.round(w / 22) + '" fill="hsl(' + hue + ',25%,38%)">' +
        String(label).replace(/[<>&]/g, '') + '</text>';
    }
    svg += '</svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  // Alias kept for older callers (graph: data.js#img).
  function img(seed, w, h, label) { return art(seed, w, h, label); }

  /* ---------- live collections from the store ---------- */

  // Safe read of the store, even before store.js has loaded.
  function fromStore(fn) {
    try {
      if (typeof window.Store === 'object' && window.Store && typeof window.Store[fn] === 'function') {
        var v = window.Store[fn]();
        return Array.isArray(v) ? v : [];
      }
    } catch (e) { /* store not ready yet — fall through */ }
    return [];
  }

  // Hybrid collection: behaves as a real array (filter, map, length,
  // for-of, index access) AND can be called like a function DB.posts().
  // This removes the whole class of "reading 'posts'" timing errors.
  function hybrid(fn) {
    var target = function () { return fromStore(fn); };
    return new Proxy(target, {
      get: function (t, prop) {
        if (prop === 'then') return undefined;      // never look like a promise
        var live = fromStore(fn);
        if (prop in live) {
          var v = live[prop];
          return typeof v === 'function' ? v.bind(live) : v;
        }
        return t[prop];
      },
      apply: function (t) { return t(); }
    });
  }

  /* ---------- lookups ---------- */

  function productBySlug(slug) {
    var list = fromStore('products');
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].slug === slug) return list[i];
    }
    return null;
  }

  function postBySlug(slug) {
    var list = fromStore('posts');
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].slug === slug) return list[i];
    }
    return null;
  }

  /* ---------- publish on the namespace ---------- */

  DB.hashStr = hashStr;
  DB.rng = rng;
  DB.art = art;
  DB.img = img;
  DB.posts = hybrid('posts');       // array-like + callable
  DB.products = hybrid('products'); // array-like + callable
  DB.cats = hybrid('cats');         // array-like + callable
  DB.productBySlug = productBySlug;
  DB.postBySlug = postBySlug;
})(window.DB);