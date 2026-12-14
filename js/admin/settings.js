/* Settings: store identity, contact, currency, shipping, payments, social. */
(function () {
  'use strict';
  var A = window.ADMIN;
  A.section({
    id: 'settings', title: 'Settings', icon: 'settings', group: 'System',
    mount: function (el) {
      var s = DB2.settings();
      el.innerHTML = '<div class="panel"><h2>Store settings</h2>' +
        '<div class="row">' + A.field('Website name', 'sName', 'text', s.siteName) + A.field('Tagline', 'sTag', 'text', s.tagline) + '</div>' +
        '<div class="row">' + A.field('Contact email', 'sEmail', 'email', s.email) + A.field('Phone', 'sPhone', 'text', s.phone) + '</div>' +
        A.field('Address', 'sAddr', 'text', s.address) +
        '<div class="row">' +
        '<div class="field"><label for="sCur">Currency</label><select id="sCur">' +
        ['USD|$|USD', 'EUR|€|EUR', 'GBP|£|GBP', 'MAD|DH|MAD', 'AED|د.إ|AED'].map(function (x) {
          var p = x.split('|');
          return '<option value="' + p[0] + '" data-sym="' + p[1] + '"' + (s.currency === p[0] ? ' selected' : '') + '>' + p[0] + ' (' + p[1] + ')</option>';
        }).join('') + '</select></div>' +
        A.field('Currency symbol', 'sSym', 'text', s.symbol) + '</div>' +
        '<h3 style="font-size:15px;margin:12px 0 8px">Shipping</h3>' +
        '<div class="row">' + A.field('Free shipping from', 'sFree', 'number', s.freeShippingFrom, 'min="0"') + A.field('Shipping fee', 'sFee', 'number', s.shippingFee, 'min="0"') + '</div>' +
        '<h3 style="font-size:15px;margin:12px 0 8px">Payments</h3>' +
        '<div class="field"><label><input type="checkbox" id="sCard"' + (s.paymentCard ? ' checked' : '') + '> Card payments enabled</label></div>' +
        '<div class="field"><label><input type="checkbox" id="sCod"' + (s.paymentCod ? ' checked' : '') + '> Cash on delivery enabled</label></div>' +
        '<h3 style="font-size:15px;margin:12px 0 8px">Social media</h3>' +
        A.field('Instagram URL', 'sIg', 'url', s.instagram) + A.field('TikTok URL', 'sTt', 'url', s.tiktok) + A.field('Pinterest URL', 'sPi', 'url', s.pinterest) +
        '<div class="actions"><button class="btn gold" id="sSave">Save settings</button></div></div>';

      el.querySelector('#sCur').addEventListener('change', function () {
        el.querySelector('#sSym').value = this.options[this.selectedIndex].dataset.sym;
      });
      el.querySelector('#sSave').onclick = function () {
        var email = el.querySelector('#sEmail').value.trim();
        if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { A.toast('Enter a valid email', true); return; }
        DB2.saveSettings({
          siteName: el.querySelector('#sName').value.trim(),
          tagline: el.querySelector('#sTag').value.trim(),
          email: email, phone: el.querySelector('#sPhone').value.trim(),
          address: el.querySelector('#sAddr').value.trim(),
          currency: el.querySelector('#sCur').value,
          symbol: el.querySelector('#sSym').value || '$',
          freeShippingFrom: parseFloat(el.querySelector('#sFree').value) || 0,
          shippingFee: parseFloat(el.querySelector('#sFee').value) || 0,
          paymentCard: el.querySelector('#sCard').checked,
          paymentCod: el.querySelector('#sCod').checked,
          instagram: el.querySelector('#sIg').value.trim(),
          tiktok: el.querySelector('#sTt').value.trim(),
          pinterest: el.querySelector('#sPi').value.trim()
        });
        A.toast('Settings saved');
      };
    }
  });
})();