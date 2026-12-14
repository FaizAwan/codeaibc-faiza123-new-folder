/* Customer management: profiles, order history, activate/block. */
(function () {
  'use strict';
  var A = window.ADMIN;
  A.section({
    id: 'customers', title: 'Customers', icon: 'users', group: 'People',
    mount: function (el) {
      var pager = A.pager(10), q = '';
      el.innerHTML = '<div class="toolbar"><input class="grow" id="uQ" type="search" placeholder="Search customers…" aria-label="Search customers"></div>' +
        '<div class="table-wrap"><table class="a-table"><thead><tr><th>Name</th><th>Email</th><th>Joined</th><th>Orders</th><th>Status</th><th></th></tr></thead><tbody id="uRows"></tbody></table></div>' +
        '<div class="pager" id="uPager"></div>';
      el.querySelector('#uQ').addEventListener('input', function () { q = this.value.toLowerCase(); pager.page = 1; paint(); });

      function paint() {
        var all = DB.users().filter(function (u) { return u.role === 'customer'; })
          .filter(function (u) { return !q || u.name.toLowerCase().indexOf(q) !== -1 || u.email.toLowerCase().indexOf(q) !== -1; });
        var body = el.querySelector('#uRows');
        if (!all.length) { body.innerHTML = '<tr><td colspan="6">' + A.empty('users', 'No customers found.') + '</td></tr>'; pager.bar(el.querySelector('#uPager'), 0, paint); return; }
        body.innerHTML = pager.slice(all).map(function (u) {
          var n = DB.userOrders(u.email).length;
          return '<tr><td><strong>' + A.esc(u.name) + '</strong></td><td>' + A.esc(u.email) + '</td><td>' + A.fmtDate(u.createdAt) + '</td><td>' + n + '</td>' +
            '<td><span class="badge ' + u.status + '">' + u.status + '</span></td>' +
            '<td style="white-space:nowrap"><button class="btn ghost sm" data-vw="' + u.id + '">Profile</button> ' +
            '<button class="btn danger sm" data-bl="' + u.id + '">' + (u.status === 'active' ? 'Block' : 'Unblock') + '</button></td></tr>';
        }).join('');
        pager.bar(el.querySelector('#uPager'), all.length, paint);
        body.querySelectorAll('[data-vw]').forEach(function (b) { b.onclick = function () { profile(DB.users().filter(function (u) { return u.id === b.dataset.vw; })[0]); }; });
        body.querySelectorAll('[data-bl]').forEach(function (b) {
          b.onclick = function () {
            var list = DB.users();
            list.forEach(function (u) { if (u.id === b.dataset.bl) u.status = u.status === 'active' ? 'blocked' : 'active'; });
            DB.saveUsers(list); A.toast('Customer updated'); paint();
          };
        });
      }

      function profile(u) {
        var ords = DB.userOrders(u.email);
        var spent = ords.filter(function (o) { return o.status !== 'Cancelled'; }).reduce(function (n, o) { return n + o.total; }, 0);
        var bg = A.modal('Customer · ' + u.name,
          '<p><strong>' + A.esc(u.name) + '</strong><br>' + A.esc(u.email) + '<br>Joined ' + A.fmtDate(u.createdAt) +
          ' · ' + ords.length + ' orders · ' + A.money(spent) + ' spent</p>' +
          '<h3 style="font-size:15px;margin:12px 0 8px">Order history</h3>' +
          (ords.length ? '<div class="table-wrap"><table class="a-table"><thead><tr><th>Order</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
            ords.map(function (o) {
              return '<tr><td>' + A.esc(o.id) + '</td><td>' + A.fmtDate(o.date) + '</td><td>' + A.money(o.total) + '</td><td><span class="badge ' + o.status + '">' + o.status + '</span></td></tr>';
            }).join('') + '</tbody></table></div>' : A.empty('package', 'No orders yet.')) +
          '<div class="actions"><button class="btn ghost" data-x>Close</button></div>');
        bg.querySelector('[data-x]').onclick = function () { bg.remove(); };
      }
      paint();
    }
  });
})();