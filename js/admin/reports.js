/* Analytics & reports: monthly performance, best sellers, CSV exports. */
(function () {
  'use strict';
  var A = window.ADMIN;
  A.section({
    id: 'reports', title: 'Reports', icon: 'bar-chart-3', group: 'Overview',
    mount: function (el, reg) {
      var orders = DB.orders();
      var paid = orders.filter(function (o) { return o.status !== 'Cancelled'; });
      var labels = lastMonths(6);
      var rev = labels.map(function (m) {
        return paid.filter(function (o) { return mon(o.date) === m; }).reduce(function (n, o) { return n + o.total; }, 0);
      });
      var best = {};
      paid.forEach(function (o) { o.items.forEach(function (i) {
        best[i.name] = best[i.name] || { qty: 0, rev: 0 };
        best[i.name].qty += i.qty; best[i.name].rev += i.price * i.qty;
      }); });
      var bestRows = Object.keys(best).map(function (n) { return { name: n, qty: best[n].qty, rev: best[n].rev }; })
        .sort(function (a, b) { return b.qty - a.qty; }).slice(0, 8);

      el.innerHTML =
        '<div class="toolbar"><span class="grow"></span>' +
        '<button class="btn ghost" id="rpO"><i data-lucide="download"></i>Orders CSV</button>' +
        '<button class="btn ghost" id="rpP"><i data-lucide="download"></i>Products CSV</button>' +
        '<button class="btn ghost" id="rpC"><i data-lucide="download"></i>Customers CSV</button></div>' +
        '<div class="panel"><h2>Monthly revenue</h2><div class="chart-box"><canvas id="rpCh"></canvas></div></div>' +
        '<div class="panel"><h2>Monthly performance</h2><div class="table-wrap"><table class="a-table"><thead><tr><th>Month</th><th>Orders</th><th>Revenue</th></tr></thead><tbody>' +
        labels.map(function (m, i) {
          return '<tr><td>' + m + '</td><td>' + orders.filter(function (o) { return mon(o.date) === m; }).length + '</td><td>' + A.money(rev[i]) + '</td></tr>';
        }).join('') + '</tbody></table></div></div>' +
        '<div class="panel"><h2>Best-selling products</h2><div class="table-wrap"><table class="a-table"><thead><tr><th>Product</th><th>Units</th><th>Revenue</th></tr></thead><tbody>' +
        (bestRows.map(function (r) { return '<tr><td>' + A.esc(r.name) + '</td><td>' + r.qty + '</td><td>' + A.money(r.rev) + '</td></tr>'; }).join('') ||
          '<tr><td colspan="3">' + A.empty('bar-chart-3', 'No sales yet.') + '</td></tr>') +
        '</tbody></table></div></div>';
      A.icons();

      reg(A.chart(document.getElementById('rpCh'), {
        type: 'bar',
        data: { labels: labels, datasets: [{ label: 'Revenue', data: rev, backgroundColor: '#C6A15B' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      }));

      el.querySelector('#rpO').onclick = function () {
        A.csv('orders.csv', orders.map(function (o) {
          return { id: o.id, date: new Date(o.date).toISOString(), customer: o.customer.name, total: o.total, status: o.status };
        }));
      };
      el.querySelector('#rpP').onclick = function () {
        A.csv('products.csv', DB.products().map(function (p) {
          return { name: p.name, sku: p.sku, price: p.price, salePrice: p.salePrice, stock: p.stock, category: p.category };
        }));
      };
      el.querySelector('#rpC').onclick = function () {
        A.csv('customers.csv', DB.users().filter(function (u) { return u.role === 'customer'; }).map(function (u) {
          return { name: u.name, email: u.email, joined: new Date(u.createdAt).toISOString(), status: u.status };
        }));
      };
    }
  });
  function mon(t) { var d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
  function lastMonths(n) {
    var out = [], d = new Date();
    for (var i = n - 1; i >= 0; i--) {
      var x = new Date(d.getFullYear(), d.getMonth() - i, 1);
      out.push(x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0'));
    }
    return out;
  }
})();