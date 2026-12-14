/* Inventory: stock levels, low-stock alerts, inline restock. */
(function () {
  'use strict';
  var A = window.ADMIN;
  var LOW = 5;
  A.section({
    id: 'inventory', title: 'Inventory', icon: 'boxes', group: 'Catalogue',
    mount: function (el) {
      var prods = DB.products();
      var low = prods.filter(function (p) { return p.stock > 0 && p.stock <= LOW; });
      var out = prods.filter(function (p) { return p.stock === 0; });
      el.innerHTML =
        '<div class="kpi-grid">' +
        '<div class="kpi"><div class="lbl"><i data-lucide="boxes"></i>In stock</div><div class="val">' + (prods.length - out.length) + '</div></div>' +
        '<div class="kpi warn"><div class="lbl"><i data-lucide="alert-triangle"></i>Low stock (≤' + LOW + ')</div><div class="val">' + low.length + '</div></div>' +
        '<div class="kpi" style="border-top:3px solid var(--a-err)"><div class="lbl"><i data-lucide="x-circle"></i>Out of stock</div><div class="val">' + out.length + '</div></div></div>' +
        '<div class="table-wrap"><table class="a-table"><thead><tr><th>Product</th><th>SKU</th><th>Stock</th><th>Status</th><th>Restock</th></tr></thead><tbody id="iRows"></tbody></table></div>';
      A.icons();

      function paint() {
        var body = el.querySelector('#iRows');
        body.innerHTML = DB.products().map(function (p) {
          var st = p.stock === 0 ? '<span class="badge Cancelled">Out of stock</span>'
            : p.stock <= LOW ? '<span class="badge Pending">Low stock</span>'
            : '<span class="badge Delivered">In stock</span>';
          return '<tr><td><strong>' + A.esc(p.name) + '</strong></td><td>' + A.esc(p.sku) + '</td><td>' + p.stock + '</td><td>' + st + '</td>' +
            '<td><form data-rs="' + p.id + '" style="display:flex;gap:6px"><input type="number" min="1" placeholder="Qty" required style="width:80px;padding:6px 9px;border:1px solid var(--a-border);border-radius:8px" aria-label="Restock quantity for ' + A.esc(p.name) + '">' +
            '<button class="btn ghost sm" type="submit">Add</button></form></td></tr>';
        }).join('') || '<tr><td colspan="5">' + A.empty('boxes', 'No products.') + '</td></tr>';
        body.querySelectorAll('form[data-rs]').forEach(function (f) {
          f.onsubmit = function (e) {
            e.preventDefault();
            var qty = parseInt(f.querySelector('input').value, 10);
            if (!(qty > 0)) return;
            var list = DB.products();
            list.forEach(function (p) { if (p.id === f.dataset.rs) p.stock += qty; });
            DB.saveProducts(list); A.toast('Stock updated'); paint();
          };
        });
      }
      paint();
    }
  });
})();