/* ============================================================
   Maison Haya — cart, checkout, wishlist and account pages
   ============================================================ */
(function () {
  "use strict";

  var $ = function (sel) { return document.querySelector(sel); };
  var UI = window.UI, Store = window.Store;

  /* ---------- cart page ---------- */
  function initCart() {
    var root = $("#cart-root");
    if (!root) return;

    function paint() {
      var lines = Store.cartLines();
      if (!lines.length) {
        root.innerHTML = '<div class="empty-state"><h3>Your bag is empty</h3>' +
          '<p>Discover the new season pieces.</p>' +
          '<a class="btn btn--primary" href="shop.html">Shop the collection</a></div>';
        return;
      }
      var discount = Store.discount();
      var total = Store.cartTotal() - discount;
      root.innerHTML =
        '<div class="cart-layout">' +
          '<ul class="cart-lines">' +
            lines.map(function (l) {
              return '<li class="cart-line">' +
                '<img src="' + window.Data.art(l.product.slug) + '" alt="" width="96" height="120">' +
                '<div class="cart-line-info"><strong>' + UI.esc(l.product.name) + "</strong>" +
                '<span class="muted">' + UI.money(l.product.price) + " each</span></div>" +
                '<div class="qty" data-id="' + l.product.id + '">' +
                  '<button type="button" class="qty-btn" data-delta="-1" aria-label="Decrease quantity">−</button>' +
                  '<span class="qty-num">' + l.qty + "</span>" +
                  '<button type="button" class="qty-btn" data-delta="1" aria-label="Increase quantity">+</button></div>' +
                '<strong class="cart-line-total">' + UI.money(l.product.price * l.qty) + "</strong>" +
                '<button type="button" class="icon-btn" data-remove="' + l.product.id + '" aria-label="Remove ' + UI.esc(l.product.name) + '">✕</button>' +
              "</li>";
            }).join("") +
          "</ul>" +
          '<aside class="cart-summary">' +
            "<h2 class='h3'>Summary</h2>" +
            '<div class="sum-row"><span>Subtotal</span><span>' + UI.money(Store.cartTotal()) + "</span></div>" +
            (discount ? '<div class="sum-row sum-row--good"><span>Promo</span><span>−' + UI.money(discount) + "</span></div>" : "") +
            '<div class="sum-row sum-row--total"><span>Total</span><span>' + UI.money(total) + "</span></div>" +
            '<form id="promo-form" class="promo-form" novalidate>' +
              '<label class="field-label" for="promo-code">Promo code</label>' +
              '<div class="promo-row"><input id="promo-code" class="input" type="text" placeholder="HAYA10">' +
              '<button class="btn btn--ghost" type="submit">Apply</button></div>' +
            "</form>" +
            '<a class="btn btn--primary btn--block" href="checkout.html">Continue to checkout</a>' +
            '<button type="button" class="link like-btn" id="cart-clear">Empty the bag</button>' +
          "</aside>" +
        "</div>";

      root.addEventListener("click", function (e) {
        var qty = e.target.closest("[data-delta]");
        if (qty) {
          var id = Number(qty.closest(".qty").getAttribute("data-id"));
          var line = Store.cart().filter(function (c) { return c.id === id; })[0];
          if (line) Store.setQty(id, line.qty + Number(qty.getAttribute("data-delta")));
          paint();
        }
        var rm = e.target.closest("[data-remove]");
        if (rm) {
          Store.removeFromCart(Number(rm.getAttribute("data-remove")));
          paint();
        }
      });
      root.addEventListener("change", function () { paint(); });

      var clear = $("#cart-clear");
      if (clear) clear.addEventListener("click", function () {
        if (confirm("Empty your bag?")) { Store.clearCart(); paint(); }
      });

      var promoForm = $("#promo-form");
      if (promoForm) promoForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var code = $("#promo-code").value.trim().toUpperCase();
        var ok = Store.setPromo(code);
        UI.toast(ok ? "Promo applied" : "That code is not valid", ok ? "success" : "error");
        paint();
      });
    }
    paint();
  }

  /* ---------- checkout page ---------- */
  function initCheckout() {
    var form = $("#checkout-form");
    if (!form) return;
    if (!Store.cartCount()) {
      form.innerHTML = '<div class="empty-state"><h3>Nothing to check out</h3>' +
        '<a class="btn btn--primary" href="shop.html">Back to the shop</a></div>';
      return;
    }

    var summary = $("#checkout-summary");
    if (summary) {
      var discount = Store.discount();
      summary.innerHTML =
        '<div class="sum-row"><span>Subtotal</span><span>' + UI.money(Store.cartTotal()) + "</span></div>" +
        (discount ? '<div class="sum-row sum-row--good"><span>Promo</span><span>−' + UI.money(discount) + "</span></div>" : "") +
        '<div class="sum-row"><span>Delivery</span><span>Free</span></div>' +
        '<div class="sum-row sum-row--total"><span>Total</span><span>' + UI.money(Store.cartTotal() - discount) + "</span></div>";
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var data = {
        name: $("#co-name").value.trim(),
        email: $("#co-email").value.trim(),
        address: $("#co-address").value.trim(),
        city: $("#co-city").value.trim()
      };
      var order = Store.placeOrder(data);
      if (!order) { UI.toast("Your bag is empty", "error"); return; }
      form.innerHTML = '<div class="empty-state empty-state--good"><h3>Thank you, ' + UI.esc(order.customer.name.split(" ")[0]) + '</h3>' +
        "<p>Order <strong>#" + order.id + "</strong> is confirmed. A confirmation email is on its way.</p>" +
        '<a class="btn btn--primary" href="shop.html">Keep shopping</a></div>';
      UI.toast("Order placed", "success");
    });
  }

  /* ---------- account page ---------- */
  function initAccount() {
    var root = $("#account-root");
    if (!root) return;

    function paint() {
      var user = Store.current();
      if (!user) { paintAuth(); return; }

      var orders = Store.userOrders(user.email);
      var wish = Store.wishlist().map(function (id) {
        return Store.products().filter(function (p) { return p.id === id; })[0];
      }).filter(Boolean);

      root.innerHTML =
        '<div class="account-head"><h1 class="h1">Salam, ' + UI.esc(user.name) + "</h1>" +
        '<button type="button" class="link like-btn" id="acc-logout">Log out</button></div>' +
        '<div class="account-grid">' +
          "<section><h2 class='h3'>Your orders</h2>" +
            (orders.length
              ? '<ul class="order-list">' + orders.map(function (o) {
                  return '<li class="order-item"><span>#' + o.id + "</span><span>" + UI.esc(o.date) +
                    '</span><span class="badge badge--' + o.status + '">' + o.status + "</span><strong>" +
                    UI.money(o.total) + "</strong></li>";
                }).join("") + "</ul>"
              : '<p class="muted">No orders yet — your first one is waiting.</p>') +
          "</section>" +
          "<section><h2 class='h3'>Wishlist</h2>" +
            (wish.length
              ? '<div class="grid grid--2">' + wish.map(function (p) { return UI.card(p); }).join("") + "</div>"
              : '<p class="muted">Nothing saved yet. Tap ♡ on any piece.</p>') +
          "</section>" +
        "</div>";

      $("#acc-logout").addEventListener("click", function () {
        Store.logout();
        UI.toast("Logged out");
        paint();
      });
      UI.observe(root);
      UI.bind(root);
    }

    function paintAuth() {
      root.innerHTML =
        '<div class="auth-wrap">' +
          '<form id="login-form" class="auth-card" novalidate>' +
            "<h1 class='h2'>Welcome back</h1>" +
            '<label class="field-label" for="li-email">Email</label>' +
            '<input id="li-email" class="input" type="email" required autocomplete="email">' +
            '<label class="field-label" for="li-pass">Password</label>' +
            '<input id="li-pass" class="input" type="password" required autocomplete="current-password">' +
            '<button class="btn btn--primary btn--block" type="submit">Log in</button>' +
            '<p class="muted">Demo: <strong>admin@maisonhaya.com</strong> / <strong>admin123</strong></p>' +
          "</form>" +
          '<form id="register-form" class="auth-card" novalidate>' +
            "<h2 class='h3'>Create an account</h2>" +
            '<label class="field-label" for="ri-name">Full name</label>' +
            '<input id="ri-name" class="input" type="text" required autocomplete="name">' +
            '<label class="field-label" for="ri-email">Email</label>' +
            '<input id="ri-email" class="input" type="email" required autocomplete="email">' +
            '<label class="field-label" for="ri-pass">Password (min 6 characters)</label>' +
            '<input id="ri-pass" class="input" type="password" required minlength="6" autocomplete="new-password">' +
            '<button class="btn btn--ghost btn--block" type="submit">Register</button>' +
          "</form>" +
        "</div>";

      $("#login-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = Store.login($("#li-email").value.trim(), $("#li-pass").value);
        UI.toast(ok ? "Welcome back" : "Wrong email or password", ok ? "success" : "error");
        if (ok) paint();
      });
      $("#register-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var res = Store.register($("#ri-name").value.trim(), $("#ri-email").value.trim(), $("#ri-pass").value);
        if (res.ok) { UI.toast("Account created", "success"); paint(); }
        else UI.toast(res.error, "error");
      });
    }
    paint();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCart();
    initCheckout();
    initAccount();
  });

  window.Account = { initCart: initCart, initCheckout: initCheckout, initAccount: initAccount };
})();