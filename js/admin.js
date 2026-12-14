/* ============================================================
   Maison Haya — admin dashboard (demo login: admin@maisonhaya.com / admin123)
   ============================================================ */
(function () {
  "use strict";

  var $ = function (sel) { return document.querySelector(sel); };
  var UI = window.UI, Store = window.Store;

  function isAdmin() {
    var u = Store.current();
    return !!u && u.role === "admin";
  }

  function kpi(label, value) {
    return '<div class="kpi" data-enter><span class="kpi-label">' + UI.esc(label) +
      '</span><strong class="kpi-value">' + value + "</strong></div>";
  }

  function initAdmin() {
    var root = $("#admin-root");
    if (!root) return;

    function paint() {
      if (!isAdmin()) {
        root.innerHTML =
          '<form id="admin-login" class="auth-card auth-card--single" novalidate>' +
            "<h1 class='h2'>Admin sign in</h1>" +
            '<label class="field-label" for="ad-email">Email</label>' +
            '<input id="ad-email" class="input" type="email" required autocomplete="email">' +
            '<label class="field-label" for="ad-pass">Password</label>' +
            '<input id="ad-pass" class="input" type="password" required autocomplete="current-password">' +
            '<button class="btn btn--primary btn--block" type="submit">Sign in</button>' +
            '<p class="muted">Demo: <strong>admin@maisonhaya.com</strong> / <strong>admin123</strong></p>' +
          "</form>";
        $("#admin-login").addEventListener("submit", function (e) {
          e.preventDefault();
          var ok = Store.login($("#ad-email").value.trim(), $("#ad-pass").value);
          if (ok && isAdmin()) { UI.toast("Signed in", "success"); paint(); }
          else UI.toast("Admin credentials only", "error");
        });
        return;
      }

      var orders = Store.orders();
      var msgs = Store.messages();
      var subs = Store.subscribers();
      var revenue = orders.reduce(function (s, o) { return s + o.total; }, 0);

      root.innerHTML =
        '<div class="admin-head"><h1 class="h1">Dashboard</h1>' +
        '<button type="button" class="link like-btn" id="ad-logout">Log out</button></div>' +
        '<div class="kpi-grid">' +
          kpi("Orders", orders.length) +
          kpi("Revenue", UI.money(revenue)) +
          kpi("Messages", msgs.length) +
          kpi("Subscribers", subs.length) +
        "</div>" +
        '<section class="admin-panel"><h2 class="h3">Orders</h2>' +
          (orders.length
            ? '<div class="table-wrap"><table class="table"><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
              orders.map(function (o) {
                return "<tr><td>#" + o.id + "</td><td>" + UI.esc(o.customer.name) + "</td><td>" + UI.esc(o.date) +
                  "</td><td>" + UI.money(o.total) + "</td><td>" +
                  '<select class="select select--sm" data-order="' + o.id + '">' +
                  ["pending", "paid", "shipped", "delivered"].map(function (s) {
                    return '<option' + (o.status === s ? " selected" : "") + ">" + s + "</option>";
                  }).join("") + "</select></td></tr>";
              }).join("") + "</tbody></table></div>"
            : '<p class="muted">No orders yet.</p>') +
        "</section>" +
        '<section class="admin-panel"><h2 class="h3">Messages</h2>' +
          (msgs.length
            ? '<ul class="msg-list">' + msgs.map(function (m) {
                return '<li class="msg-item"><div><strong>' + UI.esc(m.name) + "</strong> <span class='muted'>" +
                  UI.esc(m.email) + "</span><p>" + UI.esc(m.message) + "</p></div>" +
                  '<button type="button" class="icon-btn" data-del-msg="' + m.id + '" aria-label="Delete message">✕</button></li>';
              }).join("") + "</ul>"
            : '<p class="muted">Inbox is empty.</p>') +
        "</section>" +
        '<section class="admin-panel"><h2 class="h3">Newsletter</h2><p class="muted">' +
          (subs.length ? subs.length + " subscriber(s): " + subs.map(UI.esc).join(", ") : "No subscribers yet.") +
        "</p></section>";

      $("#ad-logout").addEventListener("click", function () {
        Store.logout();
        UI.toast("Logged out");
        paint();
      });

      root.addEventListener("change", function (e) {
        var sel = e.target.closest("[data-order]");
        if (sel) {
          Store.setOrderStatus(Number(sel.getAttribute("data-order")), sel.value);
          UI.toast("Order updated", "success");
        }
      });
      root.addEventListener("click", function (e) {
        var del = e.target.closest("[data-del-msg]");
        if (del) {
          Store.deleteMessage(Number(del.getAttribute("data-del-msg")));
          UI.toast("Message deleted");
          paint();
        }
      });
      UI.observe(root);
    }
    paint();
  }

  document.addEventListener("DOMContentLoaded", initAdmin);
  window.Admin = { initAdmin: initAdmin };
})();