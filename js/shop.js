/* ============================================================
   Maison Haya — shop grid, filters and product page
   ============================================================ */
(function () {
  "use strict";

  var $ = function (sel) { return document.querySelector(sel); };
  var $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  /* ---------- state ---------- */
  var state = { cat: "all", sort: "featured", q: "", max: 500 };

  /* ---------- shop page ---------- */
  function initShop() {
    var filtersRoot = $("#shop-filters");
    var gridRoot = $("#shop-grid");
    if (!filtersRoot || !gridRoot) return;

    renderFilters(filtersRoot);
    render(gridRoot);

    var search = $("#shop-search");
    if (search) {
      search.addEventListener("input", function () {
        state.q = search.value.trim().toLowerCase();
        render(gridRoot);
      });
    }
  }

  function renderFilters(root) {
    var cats = window.Store.cats();
    var chips = [{ slug: "all", name: "All pieces" }].concat(cats);
    root.innerHTML =
      '<div class="filter-row" role="group" aria-label="Filter by category">' +
      chips.map(function (c) {
        return '<button type="button" class="chip' + (c.slug === state.cat ? " is-active" : "") +
          '" data-cat="' + c.slug + '">' + window.UI.esc(c.name) + "</button>";
      }).join("") +
      "</div>" +
      '<div class="filter-row filter-row--end">' +
      '<label class="field-label" for="shop-sort">Sort</label>' +
      '<select id="shop-sort" class="select">' +
      '<option value="featured">Featured</option>' +
      '<option value="price-asc">Price: low to high</option>' +
      '<option value="price-desc">Price: high to low</option>' +
      '<option value="name">Name A–Z</option>' +
      "</select>" +
      "</div>";

    $$("[data-cat]", root).forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.cat = btn.getAttribute("data-cat");
        $$(".chip", root).forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        render($("#shop-grid"));
      });
    });

    var sort = $("#shop-sort");
    if (sort) {
      sort.addEventListener("change", function () {
        state.sort = sort.value;
        render($("#shop-grid"));
      });
    }
  }

  function filtered() {
    var items = window.Store.products().slice();
    if (state.cat !== "all") {
      items = items.filter(function (p) { return p.cat === state.cat; });
    }
    if (state.q) {
      items = items.filter(function (p) {
        return (p.name + " " + p.desc).toLowerCase().indexOf(state.q) !== -1;
      });
    }
    if (state.sort === "price-asc") items.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === "price-desc") items.sort(function (a, b) { return b.price - a.price; });
    else if (state.sort === "name") items.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return items;
  }

  function render(gridRoot) {
    var items = filtered();
    if (!items.length) {
      gridRoot.innerHTML =
        '<div class="empty-state"><h3>No pieces match your filters</h3>' +
        '<p>Try another category or clear the search box.</p></div>';
      return;
    }
    gridRoot.innerHTML = items.map(function (p) { return window.UI.card(p); }).join("");
    window.UI.observe(gridRoot);
    window.UI.bind(gridRoot);
  }

  /* ---------- product page ---------- */
  function initProduct() {
    var root = $("#product-root");
    if (!root) return;

    var slug = new URLSearchParams(location.search).get("slug");
    var p = window.Data.productBySlug(slug) || window.Store.products()[0];
    if (!p) {
      root.innerHTML = '<div class="empty-state"><h3>Product not found</h3>' +
        '<p><a class="link" href="shop.html">Back to the shop</a></p></div>';
      return;
    }

    document.title = p.name + " — Maison Haya";
    var art = window.Data.art(p.slug);
    var wished = window.Store.inWish(p.id);

    root.innerHTML =
      '<div class="product-layout">' +
        '<div class="product-media"><img src="' + art + '" alt="' + window.UI.esc(p.name) + '" width="800" height="1000" loading="lazy"></div>' +
        '<div class="product-info">' +
          '<p class="eyebrow">' + window.UI.esc(window.UI.catName(p.cat)) + "</p>" +
          "<h1>" + window.UI.esc(p.name) + "</h1>" +
          '<p class="price price--lg">' + window.UI.money(p.price) + "</p>" +
          '<p class="lede">' + window.UI.esc(p.desc) + "</p>" +
          '<ul class="detail-list">' +
            '<li>Fluid, modest cut with full coverage</li>' +
            '<li>Breathable premium fabric, made to last</li>' +
            '<li>Free delivery on orders over ' + window.UI.money(75) + "</li>" +
          "</ul>" +
          '<div class="product-actions">' +
            '<button type="button" class="btn btn--primary" id="pd-add">Add to bag</button>' +
            '<button type="button" class="btn btn--ghost" id="pd-wish" aria-pressed="' + wished + '">' +
              (wished ? "♥ Saved" : "♡ Save to wishlist") + "</button>" +
          "</div>" +
        "</div>" +
      "</div>" +
      '<section class="section"><h2 class="h2">You may also like</h2>' +
      '<div class="grid grid--products" id="pd-related"></div></section>';

    $("#pd-add").addEventListener("click", function () {
      window.Store.addToCart(p.id, 1);
      window.UI.toast(p.name + " added to your bag");
    });

    var wishBtn = $("#pd-wish");
    wishBtn.addEventListener("click", function () {
      var on = window.Store.toggleWish(p.id);
      wishBtn.textContent = on ? "♥ Saved" : "♡ Save to wishlist";
      wishBtn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    var rel = $("#pd-related");
    if (rel) {
      var others = window.Store.products().filter(function (x) { return x.id !== p.id; }).slice(0, 4);
      rel.innerHTML = others.map(function (x) { return window.UI.card(x); }).join("");
      window.UI.observe(rel);
      window.UI.bind(rel);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initShop();
    initProduct();
  });

  window.Shop = { initShop: initShop, initProduct: initProduct };
})();