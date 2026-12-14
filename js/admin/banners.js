/* Homepage banner management. */
(function () {
  'use strict';
  var A = window.ADMIN;
  A.section({
    id: 'banners', title: 'Banners', icon: 'image', group: 'Content',
    mount: function (el) {
      el.innerHTML = '<div class="toolbar"><span class="grow"></span>' +
        '<button class="btn gold" id="nAdd"><i data-lucide="plus"></i>New banner</button></div><div id="nList"></div>';
      A.icons();
      el.querySelector('#nAdd').onclick = function () { form(null); };

      function paint() {
        var box = el.querySelector('#nList'), bs = DB2.banners();
        box.innerHTML = bs.map(function (b) {
          return '<div class="panel" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">' +
            A.thumbOr(b.image, b.title) +
            '<div style="flex:1;min-width:180px"><strong>' + A.esc(b.title) + '</strong><br><small>' + A.esc(b.subtitle) + '</small></div>' +
            '<span class="badge ' + (b.active ? 'active' : 'draft') + '">' + (b.active ? 'Active' : 'Hidden') + '</span>' +
            '<button class="btn ghost sm" data-tg="' + b.id + '">' + (b.active ? 'Hide' : 'Show') + '</button>' +
            '<button class="btn ghost sm" data-ed="' + b.id + '">Edit</button>' +
            '<button class="btn danger sm" data-del="' + b.id + '">Delete</button></div>';
        }).join('') || A.empty('image', 'No banners yet.');
        box.querySelectorAll('[data-tg]').forEach(function (b) {
          b.onclick = function () {
            var list = DB2.banners();
            list.forEach(function (x) { if (x.id === b.dataset.tg) x.active = !x.active; });
            DB2.saveBanners(list); paint();
          };
        });
        box.querySelectorAll('[data-ed]').forEach(function (b) { b.onclick = function () { form(DB2.banners().filter(function (x) { return x.id === b.dataset.ed; })[0]); }; });
        box.querySelectorAll('[data-del]').forEach(function (b) {
          b.onclick = function () {
            A.confirm('Delete this banner?', function () {
              DB2.saveBanners(DB2.banners().filter(function (x) { return x.id !== b.dataset.del; }));
              A.toast('Banner deleted'); paint();
            });
          };
        });
      }

      function form(b) {
        var isNew = !b;
        b = b || { title: '', subtitle: '', btnText: 'Shop now', btnLink: 'pages/shop.html', image: '', active: true };
        var bg = A.modal(isNew ? 'New banner' : 'Edit banner',
          A.field('Title', 'nT', 'text', b.title) +
          A.field('Subtitle', 'nS', 'text', b.subtitle) +
          '<div class="row">' + A.field('Button text', 'nBt', 'text', b.btnText) + A.field('Button link', 'nBl', 'text', b.btnLink) + '</div>' +
          '<div class="field"><label><input type="checkbox" id="nA"' + (b.active ? ' checked' : '') + '> Active on homepage</label></div>' +
          '<div class="field"><label>Campaign image</label><button class="btn ghost sm" id="nImg" type="button">Upload image</button><div class="img-grid" id="nImgBox"></div></div>' +
          '<div class="actions"><button class="btn ghost" data-x>Cancel</button><button class="btn gold" data-ok>Save</button></div>');
        var img = b.image || null;
        function paintImg() {
          bg.querySelector('#nImgBox').innerHTML = img ? '<div class="cell"><img src="' + A.esc(img) + '" alt="Banner image"><button type="button" data-ri aria-label="Remove image">×</button></div>' : '';
          var rb = bg.querySelector('[data-ri]'); if (rb) rb.onclick = function () { img = null; paintImg(); };
        }
        paintImg();
        bg.querySelector('#nImg').onclick = function () { A.pickImage(function (d) { img = d; paintImg(); }); };
        bg.querySelector('[data-x]').onclick = function () { bg.remove(); };
        bg.querySelector('[data-ok]').onclick = function () {
          var title = bg.querySelector('#nT').value.trim();
          if (!title) { A.toast('Title is required', true); return; }
          var rec = {
            id: b.id || 'bn' + Date.now(), title: title,
            subtitle: bg.querySelector('#nS').value.trim(),
            btnText: bg.querySelector('#nBt').value.trim() || 'Shop now',
            btnLink: bg.querySelector('#nBl').value.trim() || 'pages/shop.html',
            active: bg.querySelector('#nA').checked, image: img || ''
          };
          var list = DB2.banners();
          if (isNew) list.unshift(rec); else list = list.map(function (x) { return x.id === rec.id ? rec : x; });
          DB2.saveBanners(list); bg.remove(); A.toast('Banner saved'); paint();
        };
      }
      paint();
    }
  });
})();