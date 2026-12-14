/* ============================================================
   Maison Haya — data.js
   Shared data helpers: seeded artwork generator, image fallbacks,
   product lookup. Attached to window FIRST so every other module
   (ui.js, store.js, home.js, shop.js, editorial.js, account.js,
   admin.js, app.js) can safely call DB.art() / DATA.art() at any time.
   ============================================================ */

/* Attach the namespace immediately — this is the fix for
   "Cannot read properties of undefined (reading 'art')" */
window.DB = window.DB || {};
window.DATA = window.DB; // legacy alias used by older pages

(function () {
  'use strict';

  var DB = window.DB;

  /* ---------- Seeded pseudo-random (deterministic art) ---------- */

  function hashStr(str) {
    var h = 2166136261;
    str = String(str || '');
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  /* Seeded PRNG — same seed always produces the same sequence */
  function rng(seed) {
    var s = hashStr(seed) || 1;
    return function () {
      s ^= s << 13; s |= 0;
      s ^= s >> 17;
      s ^= s << 5;  s |= 0;
      return ((s >>> 0) / 4294967296);
    };
  }

  /* ---------- Placeholder artwork generator ----------
     Generates an elegant SVG data-URI (fabric-like gradient with
     soft arcs) used wherever a product/post has no photo yet.
     Replacing these with real photography later is a one-line
     change per item in store.js base data. */
  function art(seed, w, h, label) {
    seed = String(seed == null ? 'haya' : seed);
    w = w || 800;
    h = h || 1000;
    label = label || '';

    var r = rng(seed);
    var hue = Math.floor(r() * 60) + 15;          // warm neutrals: 15–75
    var hue2 = (hue + 30 + Math.floor(r() * 40)) % 360;
    var sat = 18 + Math.floor(r() * 22);          // muted, luxury feel
    var light = 78 + Math.floor(r() * 12);

    var c1 = 'hsl(' + hue + ',' + sat + '%,' + light + '%)';
    var c2 = 'hsl(' + hue2 + ',' + (sat + 8) + '%,' + (light - 22) + '%)';
    var c3 = 'hsl(' + ((hue + 200) % 360) + ',' + sat + '%,' + (light - 8) + '%)';

    var arcs = '';
    for (var i = 0; i < 5; i++) {
      var cx = Math.floor(r() * w);
      var cy = Math.floor(r() * h);
      var rad = Math.floor(120 + r() * (Math.min(w, h) * 0.55));
      var op = (0.05 + r() * 0.09).toFixed(2);
      arcs +=
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + rad +
        '" fill="' + c3 + '" opacity="' + op + '"/>';
    }

    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/>' +
      '<stop offset="1" stop-color="' + c2 + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="' + w + '" height="' + h + '" fill="url(#g)"/>' +
      arcs +
      (label
        ? '<text x="50%" y="52%" text-anchor="middle" font-family="Georgia, serif" font-size="' + Math.floor(w / 14) + '" fill="rgba(255,255,255,0.85)">' +
          String(label).replace(/[<>&]/g, '') + '</text>'
        : '') +
      '</svg>';

    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  /* ---------- Image helper ----------
     Returns p.image when the product defines a real photo,
     otherwise a seeded placeholder so nothing ever renders empty. */
  function img(p, w, h) {
    if (p && p.image) return p.image;
    var seed = (p && (p.slug || p.name)) || 'item';
    return art(seed, w || 800, h || 1000, p ? p.name : '');
  }

  /* ---------- Product lookup by slug ----------
     Reads the live catalogue from store.js when available so admin
     edits are reflected; falls back to an empty result safely. */
  function productBySlug(slug) {
    try {
      if (window.Store && typeof window.Store.products === 'function') {
        var list = window.Store.products() || [];
        for (var i = 0; i < list.length; i++) {
          if (list[i] && list[i].slug === slug) return list[i];
        }
      }
    } catch (e) { /* store not ready yet — fall through */ }
    return null;
  }

  /* Publish helpers on the shared namespace */
  DB.hashStr = hashStr;
  DB.art = art;
  DB.img = img;
  DB.productBySlug = productBySlug;
})();