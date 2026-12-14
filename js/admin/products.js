/* Product management: full CRUD, multi-image upload, search, filter, pagination. */
(function () {
  'use strict';
  var A = window.ADMIN;
  A.section({
    id: 'products', title: 'Products', icon: 'shirt', group: 'Catalogue',
    mount: function (el) {
      var pager = A.pager(8), q = '', cat = '';
      el.innerHTML = '<div class="toolbar">' +
        '<input class="grow" id="pQ" type="search" placeholder="Search products…" aria-label="Search products">' +
        '<select id="pCat" aria-label="Filter by category"><option value="">All categories</option></select>' +
        '<button class="btn gold" id="pAdd"><i data-lucide="plus"></i>Add product</button></div>' +
        '<div class="table-wrap"><table class="a-table"><thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Featured</th><th></th></tr></thead><tbody id="pRows"></tbody></table></div>' +
        '<div class="pager" id="pPager"></div>';
      A.icons();

      var catSel = el.querySelector('#pCat');
      DB.cats().forEach(function (c) {
        var o = document.createElement('option'); o.value = c.id; o.textContent = c.name; catSel.appendChild(o);
      });
      el.querySelector('#pQ').addEventListener('input', function () { q = this.value.toLowerCase(); pager.page = 1; paint(); });
      catSel.addEventListener('change', function () { cat = this.value; pager.page = 1; paint(); });
      el.querySelector('#pAdd').onclick = function () { form(null); };

      function rows() {
        return DB.products().filter(function (p) {
          return (!q || p.name.toLowerCase().indexOf(q) !== -1 || p.sku.toLowerCase().indexOf(q) !== -1) &&
            (!cat || p.category === cat);
        });
      }
      function paint() {
        var all = rows(), body = el.querySelector('#pRows');
        if (!all.length) { body.innerHTML = '<tr><td colspan="7">' + A.empty('search', 'No products match your search.') + '</td></tr>'; pager.bar(el.querySelector('#pPager'), 0, paint); return; }
        body.innerHTML = pager.slice(all).map(function (p) {
          return '<tr><td>' + A.thumbOr(p.images[0], p.name) + '</td><td><strong>' + A.esc(p.name) + '</strong><br><small>' + A.esc(p.sku) + '</small></td>' +
            '<td>' + A.esc(catName(p.category)) + '</td>' +
            '<td>' + (p.salePrice ? '<s>' + A.money(p.price) + '</s> ' : '') + A.money(p.salePrice || p.price) + '</td>' +
            '<td>' + p.stock + '</td><td>' + (p.featured ? '★' : '—') + '</td>' +
            '<td style="white-space:nowrap"><button class="btn ghost sm" data-ed="' + p.id + '">Edit</button> ' +
            '<button class="btn danger sm" data-del="' + p.id + '">Delete</button></td></tr>';
        }).join('');
        pager.bar(el.querySelector('#pPager'), all.length, paint);
        body.querySelectorAll('[data-ed]').forEach(function (b) { b.onclick = function () { form(DB.products().filter(function (p) { return p.id === b.dataset.ed; })[0]); }; });
        body.querySelectorAll('[data-del]').forEach(function (b) {
          b.onclick = function () {
            A.confirm('Delete this product permanently?', function () {
              DB.saveProducts(DB.products().filter(function (p) { return p.id !== b.dataset.del; }));
              A.toast('Product deleted'); paint();
            });
          };
        });
      }
      function catName(id) {
        var c = DB.cats().filter(function (x) { return x.id === id; })[0];
        return c ? c.name : '—';
      }

      /* ---------- add / edit modal ---------- */
      function form(p) {
        var isNew = !p;
        p = p || { name: '', description: '', category: DB.cats()[0].id, price: '', salePrice: '', stock: 0, sku: 'MH-' + Date.now().toString().slice(-4), sizes: [], colors: [], featured: false, images: [] };
        var bg = A.modal(isNew ? 'Add product' : 'Edit product',
          '<div class="row">' +
          A.field('Product name', 'fName', 'text', p.name) +
          A.field('SKU', 'fSku', 'text', p.sku) +
          '<div class="field"><label for="fCat">Category</label><select id="fCat">' +
          DB.cats().map(function (c) { return '<option value="' + c.id + '"' + (c.id === p.category ? ' selected' : '') + '>' + A.esc(c.name) + '</option>'; }).join('') +
          '</select></div>' +
          A.field('Stock', 'fStock', 'number', p.stock, 'min="0"') +
          A.field('Price', 'fPrice', 'number', p.price, 'min="0" step="0.01"') +
          A.field('Sale price (optional)', 'fSale', 'number', p.salePrice || '', 'min="0" step="0.01"') +
          A.field('Sizes (comma separated)', 'fSizes', 'text', p.sizes.join(', ')) +
          A.field('Colors (comma separated)', 'fColors', 'text', p.colors.join(', ')) +
          '</div>' +
          A.textarea('Description', 'fDesc', p.description) +
          '<div class="field"><label><input type="checkbox" id="fFeat"' + (p.featured ? ' checked' : '') + '> Featured on homepage</label></div>' +
          '<div class="field"><label>Images</label><button class="btn ghost sm" id="fImg" type="button">Upload image</button>' +
          '<div class="img-grid" id="fImgs"></div></div>' +
          '<div class="actions"><button class="btn ghost" data-x>Cancel</button><button class="btn gold" data-ok>' + (isNew ? 'Create' : 'Save changes') + '</button></div>');
        var imgs = p.images.slice();
        function paintImgs() {
          bg.querySelector('#fImgs').innerHTML = imgs.map(function (s, i) {
            return '<div class="cell"><img src="' + A.esc(s) + '" alt="Product image ' + (i + 1) + '"><button type="button" data-ri="' + i + '" aria-label="Remove image">×</button></div>';
          }).join('');
          bg.querySelectorAll('[data-ri]').forEach(function (b) { b.onclick = function () { imgs.splice(+b.dataset.ri, 1); paintImgs(); }; });
        }
        paintImgs();
        bg.querySelector('#fImg').onclick = function () {
          A.pickImage(function (dataUrl) { imgs.push(dataUrl); paintImgs(); });
        };
        bg.querySelector('[data-x]').onclick = function () { bg.remove(); };
        bg.querySelector('[data-ok]').onclick = function () {
          var name = bg.querySelector('#fName').value.trim();
          var price = parseFloat(bg.querySelector('#fPrice').value);
          if (!name) { A.toast('Product name is required', true); return; }
          if (!(price > 0)) { A.toast('Enter a valid price', true); return; }
          var sale = parseFloat(bg.querySelector('#fSale').value) || null;
          if (sale && sale >= price) { A.toast('Sale price must be below the price', true); return; }
          var rec = {
            id: p.id || 'p' + Date.now(), slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            name: name, sku: bg.querySelector('#fSku').value.trim(),
            category: bg.querySelector('#fCat').value,
            stock: Math.max(0, parseInt(bg.querySelector('#fStock').value, 10) || 0),
            price: price, salePrice: sale,
            sizes: bg.querySelector('#fSizes').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean),
            colors: bg.querySelector('#fColors').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean),
            featured: bg.querySelector('#fFeat').checked,
            description: bg.querySelector('#fDesc').value.trim(), images: imgs,
            createdAt: p.createdAt || Date.now()
          };
          var list = DB.products();
          if (isNew) list.unshift(rec);
          else list = list.map(function (x) { return x.id === rec.id ? rec : x; });
          DB.saveProducts(list); bg.remove(); A.toast(isNew ? 'Product created' : 'Product saved'); paint();
        };
      }
      paint();
    }
  });
})();