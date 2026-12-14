/* ============================================================
   Maison Haya — demo catalogue data (data.js)
   Defines window.DB with products, posts and categories.
   All data is clearly demo content for this student project.
   ============================================================ */

(function () {
  "use strict";

  var img = function (seed, w, h) {
    w = w || 900; h = h || 1200;
    return "https://picsum.photos/seed/" + seed + "/" + w + "/" + h;
  };

  /* Deterministic hash — used for stable "random" art choices */
  function hashStr(s) {
    var h = 2166136261, i;
    s = String(s);
    for (i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0);
  }

  /* Decorative gradient art used by cards and heroes */
  function art(seed) {
    var h = hashStr(seed);
    var hue = h % 360;
    var hue2 = (hue + 40 + (h % 60)) % 360;
    return {
      seed: seed,
      gradient: "linear-gradient(135deg, hsl(" + hue + ",32%,88%) 0%, hsl(" + hue2 + ",28%,72%) 100%)",
      photo: img("mh-" + seed)
    };
  }

  var CATS = [
    { slug: "abayas",     name: "Abayas" },
    { slug: "hijabs",     name: "Hijabs" },
    { slug: "dresses",    name: "Dresses" },
    { slug: "accessories",name: "Accessories" }
  ];

  var PRODUCTS = [
    { slug: "noor-crepe-abaya",      name: "Noor Crepe Abaya",       cat: "abayas",      price: 189, was: null, tags: ["bestseller"], desc: "Flowing everyday abaya in soft crepe with a hidden button placket and side pockets." },
    { slug: "layla-linen-abaya",     name: "Layla Linen Abaya",      cat: "abayas",      price: 215, was: 249,  tags: ["new"],        desc: "Breathable washed linen with mother-of-pearl buttons — made for warm evenings." },
    { slug: "sahar-open-abaya",      name: "Sahar Open Abaya",       cat: "abayas",      price: 239, was: null, tags: [],             desc: "Belted open abaya with tonal embroidery along the cuffs." },
    { slug: "amal-kimono-abaya",     name: "Amal Kimono Abaya",      cat: "abayas",      price: 199, was: null, tags: ["sale"],       desc: "Lightweight kimono-cut layer that moves beautifully over any outfit." },
    { slug: "silk-georgette-hijab",  name: "Silk Georgette Hijab",   cat: "hijabs",      price: 39,  was: null, tags: ["bestseller"], desc: "Featherlight georgette with a matte finish and gentle drape." },
    { slug: "jersey-everyday-hijab", name: "Jersey Everyday Hijab",  cat: "hijabs",      price: 24,  was: 32,   tags: ["sale"],       desc: "Soft cotton jersey in twelve colours — pin-free and wrinkle resistant." },
    { slug: "chiffon-shimmer-hijab", name: "Chiffon Shimmer Hijab",  cat: "hijabs",      price: 34,  was: null, tags: ["new"],        desc: "A whisper of metallic thread woven through airy chiffon." },
    { slug: "modal-wrap-hijab",      name: "Modal Wrap Hijab",       cat: "hijabs",      price: 29,  was: null, tags: [],             desc: "Extra-long modal wrap that stays put all day without pins." },
    { slug: "rayhana-pleated-dress", name: "Rayhana Pleated Dress",  cat: "dresses",     price: 165, was: null, tags: ["new"],        desc: "Sunray pleats from a fitted bodice, finished with a covered zip." },
    { slug: "dana-shirt-dress",      name: "Dana Shirt Dress",       cat: "dresses",     price: 129, was: 155,  tags: ["sale"],       desc: "Crisp poplin shirt dress with a removable tie belt." },
    { slug: "sarah-maxi-dress",      name: "Sarah Maxi Dress",       cat: "dresses",     price: 149, was: null, tags: [],             desc: "Bias-cut maxi in brushed viscose with inseam pockets." },
    { slug: "minaan-tote-bag",       name: "Minaan Tote Bag",        cat: "accessories", price: 59,  was: null, tags: ["bestseller"], desc: "Structured canvas tote with an interior zip pocket." },
    { slug: "haya-scarf-rings",      name: "Haya Scarf Ring Duo",    cat: "accessories", price: 19,  was: null, tags: [],             desc: "Two matte-finish rings that style any hijab in seconds." },
    { slug: "noor-undercap-set",     name: "Noor Undercap Set",      cat: "accessories", price: 22,  was: 28,   tags: ["sale"],       desc: "Three breathable undercaps with a no-slip band." }
  ];

  var POSTS = [
    { slug: "five-hijab-styles-for-summer", title: "Five Hijab Styles for Summer", cat: "Tutorials", date: "2025-06-02", excerpt: "Light, breathable wraps that survive a warm day — step by step.", body: "Summer styling is all about fabric first. Start with a light georgette or modal scarf, keep the wrap loose around the neck, and finish with a single pin under the chin. In this guide we walk through five looks, from a quick turban wrap to a soft drape that stays put through a full day out." },
    { slug: "building-a-capsule-modest-wardrobe", title: "Building a Capsule Modest Wardrobe", cat: "Style", date: "2025-05-18", excerpt: "Twelve pieces, thirty outfits: how to invest slowly and wear everything.", body: "A capsule wardrobe is not about owning less for its own sake — it is about every piece earning its place. Begin with two neutral abayas, one dressy and one everyday. Add three hijabs in tones that flatter your skin, one belt, one bag, and layering pieces you actually reach for. Everything should mix with everything." },
    { slug: "caring-for-crepe-and-linen", title: "Caring for Crepe and Linen", cat: "Care", date: "2025-04-30", excerpt: "Wash cool, dry flat, steam never iron — our full care guide.", body: "Crepe hates heat: wash it cool on a gentle cycle and let it hang dry, where its own weight releases most wrinkles. Linen softens with every wash, so embrace the texture. For sharp creases, use a steamer rather than an iron, and always press on the reverse side." },
    { slug: "behind-the-scenes-the-noor-abaya", title: "Behind the Scenes: The Noor Abaya", cat: "Studio", date: "2025-04-11", excerpt: "From a sketch on a napkin to the piece you wear every week.", body: "The Noor began as a request from our own team: an abaya light enough for travel, smart enough for work. We tested nine crepes before choosing one that resists creasing in a suitcase. The hidden placket and side pockets came from wearing prototypes for a month." },
    { slug: "colour-stories-for-eid", title: "Colour Stories for Eid", cat: "Style", date: "2025-03-22", excerpt: "Three palettes that photograph beautifully and flatter everyone.", body: "Eid photographs live forever, so choose colour with intention. Sage and cream read calm in daylight. Dusty rose with deep plum flatters warmer skin tones. And a full monochrome look — ivory on ivory — is the quiet luxury trick that always works." },
    { slug: "how-to-drape-a-long-wrap", title: "How to Drape a Long Wrap", cat: "Tutorials", date: "2025-03-05", excerpt: "The extra-long modal wrap is the most versatile piece you own. Here is why.", body: "Fold the wrap in half, place it over your head with one side longer, pin lightly under the chin, then bring the long side across and over the opposite shoulder. Because modal has weight, the drape stays sculpted without a single extra pin." }
  ];

  /* Public API */
  window.DB = { cats: CATS, products: PRODUCTS, posts: POSTS };
  window.DATA = window.DB; /* legacy alias so older code reading DATA.posts works */

  window.MH = {
    hashStr: hashStr,
    art: art,
    productBySlug: function (slug) {
      var list = window.DB.products, i;
      for (i = 0; i < list.length; i++) {
        if (list[i].slug === slug) return list[i];
      }
      return null;
    }
  };
})();