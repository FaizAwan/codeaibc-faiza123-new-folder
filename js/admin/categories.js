/* Category management. */
(function () {
  'use strict';
  var A = window.ADMIN;
  A.section({
    id: 'categories', title: 'Categories', icon: 'tags', group: 'Catalogue',
    mount: function (el) {
      el.innerHTML = '<div class="toolbar"><span class="grow"></span>' +
        '<button class="btn gold" id="cAdd"><i data-lucide="plus"></i>Add category</button></div>' +
        '<div class="table-wrap"><table class="a-table"><thead><tr><th>Image</th><th>Name</th><th>Slug</th><th>Products</th><th></th></tr></thead><tbody id="cRows"></tbody></table></div>';
      A.icons();
      el.querySelector('#cAdd').onclick = function () { form(null); };

      function paint() {
        var body = el.querySelector('#cRows'), cs = DB.cats(), ps = DB.products();
        body.innerHTML = cs.map(function (c) {
          var n = ps.filter(function (p) { return p.category === c.id; }).length;
          return '<tr><td>' + A.thumbOr(c.image, c.name) + '</td><td><strong>' + A.esc(c.name) + '</strong></td><td>' + A.esc(c.slug) + '</td><td>' + n + '</td>' +
            '<td style="white-space:nowrap"><button class="btn ghost sm" data-ed="' + c.id + '">Edit</button> ' +
            '<button class="btn danger sm" data-del="' + c.id + '">Delete</button></td></tr>';
        }).join('') || '<tr><td colspan="5">' + A.empty('tags', 'No categories yet.') + '</td></tr>';
        body.querySelectorAll('[data-ed]').forEach(function (b) { b.onclick = function () { form(DB.cats().filter(function (c) { return c.id === b.dataset.ed; })[0]); }; });
        body.querySelectorAll('[data-del]').forEach(function (b) {
          b.onclick = function () {
            var id = b.dataset.del, used = DB.products().some(function (p) { return p.category === id; });
            if (used) { A.toast('Move or delete its products first', true); return; }
            A.confirm('Delete this category?', function () {
              DB.saveCats(DB.cats().filter(function (c) { return c.id !== id; }));
              A.toast('Category deleted'); paint();
            });
          };
        });
      }

      function form(c) {
        var isNew = !c;
        c = c || { name: '', image: '' };
        var bg = A.modal(isNew ? 'Add category' : 'Edit category',
          A.field('Category name', 'cName', 'text', c.name) +
          '<div class="field"><label>Image</label><button class="btn ghost sm" id="cImg" type="button">Upload image</button>' +
          '<div class="img-grid" id="cImgBox"></div></div>' +
          '<div class="actions"><button class="btn ghost" data-x>Cancel</button><button class="btn gold" data-ok>Save</button></div>');
        var img = c.image || null;
        function paintImg() {
          bg.querySelector('#cImgBox').innerHTML = img ? '<div class="cell"><img src="' + A.esc(img) + '" alt="Category image"><button type="button" data-ri aria-label="Remove image">×</button></div>' : '';
          var rb = bg.querySelector('[data-ri]');
          if (rb) rb.onclick = function () { img = null; paintImg(); };
        }
        paintImg();
        bg.querySelector('#cImg').onclick = function () { A.pickImage(function (d) { img = d; paintImg(); }); };
        bg.querySelector('[data-x]').onclick = function () { bg.remove(); };
        bg.querySelector('[data-ok]').onclick = function () {
          var name = bg.querySelector('#cName').value.trim();
          if (!name) { A.toast('Name is required', true); return; }
          var rec = { id: c.id || 'c' + Date.now(), name: name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), image: img || '' };
          var list = DB.cats();
          if (isNew) list.push(rec); else list = list.map(function (x) { return x.id === rec.id ? rec : x; });
          DB.saveCats(list); bg.remove(); A.toast('Category saved'); paint();
        };
      }
      paint();
    }
  });
})();