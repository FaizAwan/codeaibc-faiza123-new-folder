/* Dashboard overview — every KPI is computed from stored orders/users/products. */
(function () {
  'use strict';
  var A = window.ADMIN;
  A.section({
    id: 'dashboard', title: 'Dashboard', icon: 'layout-dashboard', group: 'Overview',
    mount: function (el, reg) {
      var orders = DB.orders(), users = DB.users(), prods = DB.products();
      var customers = users.filter(function (u) { return u.role === 'customer'; });
      var paid = orders.filter(function (o) { return o.status !== 'Cancelled'; });
      var revenue = paid.reduce(function (n, o) { return n + o.total; }, 0);
      var pending = orders.filter(function (o) { return o.status === 'Pending'; }).length;
      var conversion = customers.length ? (paid.length / customers.length) * 100 : 0;

      el.innerHTML =
        '<div class="kpi-grid">' + kpi('dollar-sign', 'Total revenue', A.money(revenue)) +
        kpi('package', 'Total orders', orders.length) + kpi('shirt', 'Products', prods.length) +
        kpi('users', 'Customers', customers.length) +
        kpi('clock', 'Pending orders', pending, 'warn') +
        kpi('trending-up', 'Conversion', conversion.toFixed(1) + '%', '', 'orders per 100 customers') + '</div>' +
        '<div class="two-col"><div class="panel"><h2>Monthly revenue</h2><div class="chart-box"><canvas id="chRev"></canvas></div></div>' +
        '<div class="panel"><h2>Orders & customer growth</h2><div class="chart-box"><canvas id="chOrd"></canvas></div></div></div>' +
        '<div class="two-col"><div class="panel"><h2>Recent orders</h2>' + recentTable(orders) + '</div>' +
        '<div class="panel"><h2>Top-selling products</h2>' + topProducts(paid) + '</div></div>';
      A.icons();

      var labels = lastMonths(6);
      reg(A.chart(document.getElementById('chRev'), {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{ label: 'Revenue', data: labels.map(function (m) {
            return paid.filter(function (o) { return mon(o.date) === m; }).reduce(function (n, o) { return n + o.total; }, 0);
          }), borderColor: '#C6A15B', backgroundColor: 'rgba(198,161,91,.15)', fill: true, tension: .35 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      }));
      reg(A.chart(document.getElementById('chOrd'), {
        type: 'bar',
        data: { labels: labels, datasets: [
          { label: 'Orders', data: labels.map(function (m) { return orders.filter(function (o) { return mon(o.date) === m; }).length; }), backgroundColor: '#3E2C23' },
          { label: 'New customers', data: labels.map(function (m) { return customers.filter(function (u) { return mon(u.createdAt) === m; }).length; }), backgroundColor: '#E8CFC8' }
        ] },
        options: { responsive: true, maintainAspectRatio: false }
      }));

      function kpi(icon, lbl, val, cls, sub) {
        return '<div class="kpi ' + (cls || '') + '"><div class="lbl"><i data-lucide="' + icon + '"></i>' + lbl + '</div>' +
          '<div class="val">' + val + '</div>' + (sub ? '<div class="sub">' + sub + '</div>' : '') + '</div>';
      }
      function recentTable(list) {
        if (!list.length) return A.empty('search', 'No orders yet.');
        return '<div class="table-wrap"><table class="a-table"><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
          list.slice(0, 6).map(function (o) {
            return '<tr><td>' + A.esc(o.id) + '</td><td>' + A.esc(o.customer.name) + '</td><td>' + A.money(o.total) + '</td>' +
              '<td><span class="badge ' + o.status + '">' + o.status + '</span></td></tr>';
          }).join('') + '</tbody></table></div>';
      }
      function topProducts(list) {
        var tally = {};
        list.forEach(function (o) { o.items.forEach(function (i) { tally[i.name] = (tally[i.name] || 0) + i.qty; }); });
        var rows = Object.keys(tally).map(function (n) { return { name: n, qty: tally[n] }; })
          .sort(function (a, b) { return b.qty - a.qty; }).slice(0, 5);
        if (!rows.length) return A.empty('search', 'No sales recorded yet.');
        return '<div class="table-wrap"><table class="a-table"><thead><tr><th>Product</th><th>Units sold</th></tr></thead><tbody>' +
          rows.map(function (r) { return '<tr><td>' + A.esc(r.name) + '</td><td>' + r.qty + '</td></tr>'; }).join('') +
          '</tbody></table></div>';
      }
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