/* Coupons & discounts CRUD. */
(function () {
  'use strict';
  var A = window.ADMIN;
  A.section({
    id: 'coupons', title: 'Coupons', icon: 'ticket-percent', group: 'Sales',
    mount: function (el) {
      el.innerHTML = '<div class="toolbar"><span class="grow"></span>' +
        '<button class="btn gold" id="kAdd"><i data-lucide="plus"></i>New coupon</button></div>' +
        '<div class="table-wrap"><table class="a-table"><thead><tr><th>Code</th><th>Discount</th><th>Expiry</th><th>Used / Limit</th><th>Status</th><th></th></tr></thead><tbody id="kRows"></tbody></table></div>';
      A.icons();
      el.querySelector('#kAdd').onclick = function () { form(null); };

      function paint() {
        var body = el.querySelector('#kRows');
        body.innerHTML = DB2.coupons().map(function (c) {
          return '<tr><td><strong>' + A.esc(c.code) + '</strong></td>' +
            '<td>' + (c.type === 'percent' ? c.value + '%' : A.money(c.value)) + '</td>' +
            '<td>' + (c.expiry ? A.fmtDate(c.expiry) : 'No expiry') + '</td>' +
            '<td>' + c.used + ' / ' + (c.usageLimit || '∞') + '</td>' +
            '<td><span class="badge ' + (c.active ? 'active' : 'draft') + '">' + (c.active ? 'Active' : 'Off') + '</span></td>' +
            '<td style="white-space:nowrap"><button class="btn ghost sm" data-ed="' + c.id + '">Edit</button> ' +
            '<button class="btn danger sm" data-del="' + c.id + '">Delete</button></td></tr>';
        }).join('') || '<tr><td colspan="6">' + A.empty('ticket-percent', 'No coupons yet.') + '</td></tr>';
        body.querySelectorAll('[data-ed]').forEach(function (b) { b.onclick = function () { form(DB2.coupons().filter(function (c) { return c.id === b.dataset.ed; })[0]); }; });
        body.querySelectorAll('[data-del]').forEach(function (b) {
          b.onclick = function () {
            A.confirm('Delete this coupon?', function () {
              DB2.saveCoupons(DB2.coupons().filter(function (c) { return c.id !== b.dataset.del; }));
              A.toast('Coupon deleted'); paint();
            });
          };
        });
      }

      function form(c) {
        var isNew = !c;
        c = c || { code: '', type: 'percent', value: 10, expiry: '', usageLimit: '', active: true };
        var bg = A.modal(isNew ? 'New coupon' : 'Edit coupon',
          '<div class="row">' +
          A.field('Code', 'kCode', 'text', c.code, 'style="text-transform:uppercase"') +
          '<div class="field"><label for="kType">Type</label><select id="kType"><option value="percent"' + (c.type === 'percent' ? ' selected' : '') + '>Percentage</option><option value="fixed"' + (c.type === 'fixed' ? ' selected' : '') + '>Fixed amount</option></select></div>' +
          A.field('Value', 'kVal', 'number', c.value, 'min="0" step="0.01"') +
          A.field('Expiry (optional)', 'kExp', 'date', c.expiry ? new Date(c.expiry).toISOString().slice(0, 10) : '') +
          A.field('Usage limit (optional)', 'kLim', 'number', c.usageLimit, 'min="1"') +
          '</div>' +
          '<div class="field"><label><input type="checkbox" id="kAct"' + (c.active ? ' checked' : '') + '> Active</label></div>' +
          '<div class="actions"><button class="btn ghost" data-x>Cancel</button><button class="btn gold" data-ok>Save</button></div>');
        bg.querySelector('[data-x]').onclick = function () { bg.remove(); };
        bg.querySelector('[data-ok]').onclick = function () {
          var code = bg.querySelector('#kCode').value.trim().toUpperCase();
          var val = parseFloat(bg.querySelector('#kVal').value);
          if (!code) { A.toast('Code is required', true); return; }
          if (!(val > 0)) { A.toast('Enter a valid discount value', true); return; }
          var exp = bg.querySelector('#kExp').value;
          var rec = {
            id: c.id || 'cp' + Date.now(), code: code,
            type: bg.querySelector('#kType').value, value: val,
            expiry: exp ? new Date(exp).getTime() : '',
            usageLimit: parseInt(bg.querySelector('#kLim').value, 10) || '',
            active: bg.querySelector('#kAct').checked, used: c.used || 0
          };
          var list = DB2.coupons();
          if (isNew) list.unshift(rec); else list = list.map(function (x) { return x.id === rec.id ? rec : x; });
          DB2.saveCoupons(list); bg.remove(); A.toast('Coupon saved'); paint();
        };
      }
      paint();
    }
  });
})();