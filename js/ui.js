/* ============================================================
   Maison Haya — shared UI helpers (ui.js)
   $ and $$ are defined FIRST so every other file can use them.
   ============================================================ */

/* --- global helpers (hoisted function declarations, defined first) --- */
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
window.$ = $;
window.$$ = $$;

(function () {
  "use strict";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function money(n) { return "$" + (Math.round(n * 100) / 100).toFixed(2); }

  function catName(slug) {
    var cats = (window.DB && window.DB.cats) ? window.DB.cats : [];
    for (var i = 0; i < cats.length; i++) {
      if (cats[i].slug === slug) return cats[i].name;
    }
    return slug;
  }

  /* Relative link helper — always relative, never root paths */
  function link(href) {
    var onPages = location.pathname.indexOf("/pages/") !== -1;
    if (onPages) {
      return href.indexOf("pages/") === 0 ? href.replace("pages/", "") : href;
    }
    return href;
  }

  function header() {
    var root = $("#site-header");
    if (!root) return;
    var c = window.Store ? window.Store.cartCount() : 0;
    var w = window.Store ? window.Store.wishlist().length : 0;
    root.innerHTML =
      '<div class="topbar">Free shipping over $120 · Easy 14-day returns</div>' +
      '<div class="header-inner container">' +
        '<a class="brand" href="' + link("index.html") + '">Maison <span>Haya</span></a>' +
        '<nav class="nav" aria-label="Main">' +
          '<a href="' + link("pages/shop.html") + '">Shop</a>' +
          '<a href="' + link("pages/abaya-collection.html") + '">Abayas</a>' +
          '<a href="' + link("pages/hijab-styles.html") + '">Hijabs</a>' +
          '<a href="' + link("pages/blog.html") + '">Journal</a>' +
          '<a href="' + link("pages/about.html") + '">About</a>' +
          '<a href="' + link("pages/contact.html") + '">Contact</a>' +
        '</nav>' +
        '<div class="header-actions">' +
          '<a href="' + link("pages/account.html") + '" class="icon-btn" aria-label="Account">👤</a>' +
          '<a href="' + link("pages/account.html") + '" class="icon-btn" aria-label="Wishlist">♥<span class="badge" data-wish-badge>' + w + '</span></a>' +
          '<a href="' + link("pages/cart.html") + '" class="icon-btn" aria-label="Cart">🛍<span class="badge" data-cart-badge>' + c + '</span></a>' +
          '<button class="icon-btn menu-toggle" aria-label="Menu" aria-expanded="false">☰</button>' +
        '</div>' +
      '</div>' +
      '<nav class="mobile-nav" aria-label="Mobile">' +
        '<a href="' + link("pages/shop.html") + '">Shop</a>' +
        '<a href="' + link("pages/abaya-collection.html") + '">Abayas</a>' +
        '<a href="' + link("pages/hijab-styles.html") + '">Hijabs</a>' +
        '<a href="' + link("pages/blog.html") + '">Journal</a>' +
        '<a href="' + link("pages/about.html") + '">About</a>' +
        '<a href="' + link("pages/contact.html") + '">Contact</a>' +
      '</nav>';
    var t = $(".menu-toggle", root);
    var m = $(".mobile-nav", root);
    if (t && m) {
      t.addEventListener("click", function () {
        var open = m.classList.toggle("open");
        t.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  }

  function footer() {
    var root = $("#site-footer");
    if (!root) return;
    root.innerHTML =
      '<div class="container footer-grid">' +
        '<div><p class="brand">Maison <span>Haya</span></p>' +
        '<p>Modest fashion made slowly, in small batches, from fabrics we would wear ourselves.</p></div>' +
        '<div><h4>Shop</h4>' +
          '<a href="' + link("pages/shop.html") + '">All pieces</a>' +
          '<a href="' + link("pages/abaya-collection.html") + '">Abayas</a>' +
          '<a href="' + link("pages/hijab-styles.html") + '">Hijabs</a></div>' +
        '<div><h4>Journal</h4>' +
          '<a href="' + link("pages/blog.html") + '">All articles</a>' +
          '<a href="' + link("pages/tutorials.html") + '">Tutorials</a>' +
          '<a href="' + link("pages/outfit-inspiration.html") + '">Outfit inspiration</a></div>' +
        '<div><h4>Help</h4>' +
          '<a href="' + link("pages/account.html") + '">My account</a>' +
          '<a href="' + link("pages/contact.html") + '">Contact us</a>' +
          '<a href="' + link("pages/about.html") + '">Our story</a></div>' +
      '</div>' +
      '<div class="footer-base container">© ' + new Date().getFullYear() + ' Maison Haya — a student demo store. Demo data only.</div>';
  }

  function refreshBadges() {
    if (!window.Store) return;
    var c = $("[data-cart-badge]"), w = $("[data-wish-badge]");
    var n = window.Store.cartCount(), m = window.Store.wishlist().length;
    if (c) c.textContent = String(n);
    if (w) w.textContent = String(m);
  }

  function toast(msg, kind) {
    var t = el("div", "toast" + (kind ? " toast-" + kind : ""), msg);
    t.setAttribute("role", "status");
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("show"); });
    setTimeout(function () {
      t.classList.remove("show");
      setTimeout(function () { t.parentNode && t.parentNode.removeChild(t); }, 350);
    }, 2600);
  }

  function card(p) {
    var art = window.MH ? window.MH.art(p.slug) : { photo: "" };
    var wished = window.Store && window.Store.inWish(p.slug);
    var a = el("article", "product-card reveal");
    a.innerHTML =
      '<a class="card-media" href="' + link("pages/product.html") + '?slug=' + encodeURIComponent(p.slug) + '" aria-label="' + esc(p.name) + '">' +
        '<img src="' + art.photo + '" alt="' + esc(p.name) + '" width="600" height="800" loading="lazy" style="aspect-ratio:3/4;object-fit:cover;width:100%">' +
      '</a>' +
      '<button class="wish-btn' + (wished ? " active" : "") + '" data-wish="' + esc(p.slug) + '" aria-label="Add ' + esc(p.name) + ' to wishlist">♥</button>' +
      '<div class="card-body">' +
        '<p class="card-cat">' + esc(catName(p.cat)) + '</p>' +
        '<h3 class="card-title"><a href="' + link("pages/product.html") + '?slug=' + encodeURIComponent(p.slug) + '">' + esc(p.name) + '</a></h3>' +
        '<p class="card-price">' + money(p.price) + (p.was ? ' <s>' + money(p.was) + '</s>' : '') + '</p>' +
        '<button class="btn btn-primary btn-block" data-add="' + esc(p.slug) + '">Add to bag</button>' +
      '</div>';
    return a;
  }

  /* Scroll-reveal via IntersectionObserver */
  function observe(scope) {
    var items = $$((scope || document).classList ? ".reveal:not(.in)" : ".reveal:not(.in)", scope || document);
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (n) { n.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (n) { io.observe(n); });
  }

  /* Delegated handlers for add-to-bag / wishlist across the whole site */
  function bind() {
    document.addEventListener("click", function (ev) {
      var add = ev.target.closest ? ev.target.closest("[data-add]") : null;
      if (add && window.Store) {
        var p = window.MH ? window.MH.productBySlug(add.getAttribute("data-add")) : null;
        if (p) { window.Store.addToCart(p.slug, 1); toast(p.name + " added to your bag", "success"); }
        return;
      }
      var wish = ev.target.closest ? ev.target.closest("[data-wish]") : null;
      if (wish && window.Store) {
        var on = window.Store.toggleWish(wish.getAttribute("data-wish"));
        wish.classList.toggle("active", on);
        toast(on ? "Saved to wishlist" : "Removed from wishlist");
      }
    });
  }

  function init() {
    header();
    footer();
    refreshBadges();
    bind();
    observe();
  }

  window.UI = {
    el: el, esc: esc, money: money, catName: catName, link: link,
    header: header, footer: footer, refreshBadges: refreshBadges,
    toast: toast, card: card, observe: observe, bind: bind, init: init
  };
})();