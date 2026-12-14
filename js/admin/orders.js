/* Order management: list, filter, detail modal, status updates. */
(function () {
  'use strict';
  var A = window.ADMIN;
  var STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  A.section({
    id: 'orders', title: 'Orders', icon: 'package', group: 'Sales',
    mount: function (el) {
      var pager = A.pager(10), q = '', st = '';
      el.innerHTML = '<div class="toolbar">' +
        '<input class="grow" id="oQ" type="search" placeholder="Search order id, customer…" aria-label="Search orders">' +
        '<select id="oSt" aria-label="Filter by status"><option value="">All statuses</option>' +
        STATUSES.map(function (s) { return '<option>' + s + '</option>'; }).join('') + '</select>' +
        '<button class="btn ghost" id="oCsv"><i data-lucide="download"></i>Export CSV</button></div>' +
        '<div class="table-wrap"><table class="a-table"><thead><tr><th>Order</th><th>Date</th><th>Customer</th><th>Total</th><th>Payment</th><th>Status</th><th></th></tr></thead><tbody id="oRows"></tbody></table></div>' +
        '<div class="pager" id="oPager"></div>';
      A.icons();
      el.querySelector('#oQ').addEventListener('input', function () { q = this.value.toLowerCase(); pager.page = 1; paint(); });
      el.querySelector('#oSt').addEventListener('change', function () { st = this.value; pager.page = 1; paint(); });
      el.querySelector('#oCsv').onclick = function () {
        A.csv('orders.csv', DB.orders().map(function (o) {
          return { id: o.id, date: new Date(o.date).toISOString(), customer: o.customer.name, email: o.customer.email, total: o.total, payment: o.payment, status: o.status };
        }));
      };

      function paint() {
        var all = DB.orders().filter(function (o) {
          return (!q || o.id.toLowerCase().indexOf(q) !== -1 || o.customer.name.toLowerCase().indexOf(q) !== -1) &&
            (!st || o.status === st);
        });
        var body = el.querySelector('#oRows');
        if (!all.length) { body.innerHTML = '<tr><td colspan="7">' + A.empty('package', 'No orders found.') + '</td></tr>'; pager.bar(el.querySelector('#oPager'), 0, paint); return; }
        body.innerHTML = pager.slice(all).map(function (o) {
          return '<tr><td><strong>' + A.esc(o.id) + '</strong></td><td>' + A.fmtDate(o.date) + '</td><td>' + A.esc(o.customer.name) + '</td>' +
            '<td>' + A.money(o.total) + '</td><td>' + A.esc(o.payment) + '</td>' +
            '<td><span class="badge ' + o.status + '">' + o.status + '</span></td>' +
            '<td><button class="btn ghost sm" data-vw="' + o.id + '">View</button></td></tr>';
        }).join('');
        pager.bar(el.querySelector('#oPager'), all.length, paint);
        body.querySelectorAll('[data-vw]').forEach(function (b) {
          b.onclick = function () { detail(DB.orders().filter(function (o) { return o.id === b.dataset.vw; })[0]); };
        });
      }

      function detail(o) {
        var bg = A.modal('Order ' + o.id,
          '<p><strong>' + A.esc(o.customer.name) + '</strong> · ' + A.esc(o.customer.email) + '<br>' +
          A.esc(o.customer.address || '') + ', ' + A.esc(o.customer.city || '') + '<br>' + A.fmtDate(o.date) + ' · ' + A.esc(o.payment) + '</p>' +
          '<div class="table-wrap"><table class="a-table"><thead><tr><th>Item</th><th>Qty</th><th>Price</th></tr></thead><tbody>' +
          o.items.map(function (i) { return '<tr><td>' + A.esc(i.name) + '</td><td>' + i.qty + '</td><td>' + A.money(i.price * i.qty) + '</td></tr>'; }).join('') +
          '</tbody></table></div>' +
          '<p style="margin-top:10px">Subtotal: ' + A.money(o.subtotal) + '<br>Discount: −' + A.money(o.discount || 0) +
          '<br><strong>Total: ' + A.money(o.total) + '</strong></p>' +
          '<div class="field"><label for="oNew">Update status</label><select id="oNew">' +
          STATUSES.map(function (s) { return '<option' + (s === o.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="actions"><button class="btn ghost" data-x>Close</button><button class="btn gold" data-ok>Save status</button></div>');
        bg.querySelector('[data-x]').onclick = function () { bg.remove(); };
        bg.querySelector('[data-ok]').onclick = function () {
          DB.setOrderStatus(o.id, bg.querySelector('#oNew').value);
          bg.remove(); A.toast('Order updated'); paint();
        };
      }
      paint();
    }
  });
})();