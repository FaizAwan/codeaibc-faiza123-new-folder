/* Blog management: articles with publish/draft workflow and SEO fields. */
(function () {
  'use strict';
  var A = window.ADMIN;
  A.section({
    id: 'blog', title: 'Blog', icon: 'pen-line', group: 'Content',
    mount: function (el) {
      var pager = A.pager(8), q = '', st = '';
      el.innerHTML = '<div class="toolbar">' +
        '<input class="grow" id="bQ" type="search" placeholder="Search articles…" aria-label="Search articles">' +
        '<select id="bSt" aria-label="Filter by status"><option value="">All</option><option>published</option><option>draft</option></select>' +
        '<button class="btn gold" id="bAdd"><i data-lucide="plus"></i>New article</button></div>' +
        '<div class="table-wrap"><table class="a-table"><thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Date</th><th></th></tr></thead><tbody id="bRows"></tbody></table></div>' +
        '<div class="pager" id="bPager"></div>';
      A.icons();
      el.querySelector('#bQ').addEventListener('input', function () { q = this.value.toLowerCase(); pager.page = 1; paint(); });
      el.querySelector('#bSt').addEventListener('change', function () { st = this.value; pager.page = 1; paint(); });
      el.querySelector('#bAdd').onclick = function () { form(null); };

      function paint() {
        var all = DB.posts().filter(function (p) {
          return (!q || p.title.toLowerCase().indexOf(q) !== -1) && (!st || p.status === st);
        });
        var body = el.querySelector('#bRows');
        if (!all.length) { body.innerHTML = '<tr><td colspan="5">' + A.empty('pen-line', 'No articles found.') + '</td></tr>'; pager.bar(el.querySelector('#bPager'), 0, paint); return; }
        body.innerHTML = pager.slice(all).map(function (p) {
          return '<tr><td><strong>' + A.esc(p.title) + '</strong></td><td>' + A.esc(p.category) + '</td>' +
            '<td><span class="badge ' + p.status + '">' + p.status + '</span></td><td>' + A.fmtDate(p.createdAt) + '</td>' +
            '<td style="white-space:nowrap"><button class="btn ghost sm" data-ed="' + p.id + '">Edit</button> ' +
            '<button class="btn danger sm" data-del="' + p.id + '">Delete</button></td></tr>';
        }).join('');
        pager.bar(el.querySelector('#bPager'), all.length, paint);
        body.querySelectorAll('[data-ed]').forEach(function (b) { b.onclick = function () { form(DB.posts().filter(function (p) { return p.id === b.dataset.ed; })[0]); }; });
        body.querySelectorAll('[data-del]').forEach(function (b) {
          b.onclick = function () {
            A.confirm('Delete this article permanently?', function () {
              DB.savePosts(DB.posts().filter(function (p) { return p.id !== b.dataset.del; }));
              A.toast('Article deleted'); paint();
            });
          };
        });
      }

      function form(p) {
        var isNew = !p;
        p = p || { title: '', category: 'Guides', status: 'draft', excerpt: '', body: '', image: '', seoTitle: '', seoDesc: '' };
        var bg = A.modal(isNew ? 'New article' : 'Edit article',
          A.field('Title', 'bTitle', 'text', p.title) +
          '<div class="row">' +
          '<div class="field"><label for="bCat">Category</label><select id="bCat">' +
          ['Tutorials', 'Guides', 'Editorial', 'Styling'].map(function (c) { return '<option' + (c === p.category ? ' selected' : '') + '>' + c + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="field"><label for="bStatus">Status</label><select id="bStatus"><option value="draft"' + (p.status === 'draft' ? ' selected' : '') + '>Draft</option><option value="published"' + (p.status === 'published' ? ' selected' : '') + '>Published</option></select></div>' +
          '</div>' +
          A.textarea('Excerpt', 'bEx', p.excerpt) +
          A.textarea('Body', 'bBody', p.body) +
          '<h3 style="font-size:15px;margin:10px 0 8px">SEO</h3>' +
          A.field('SEO title', 'bSeoT', 'text', p.seoTitle) +
          A.textarea('SEO description', 'bSeoD', p.seoDesc) +
          '<div class="field"><label>Cover image</label><button class="btn ghost sm" id="bImg" type="button">Upload image</button><div class="img-grid" id="bImgBox"></div></div>' +
          '<div class="actions"><button class="btn ghost" data-x>Cancel</button><button class="btn gold" data-ok>Save</button></div>');
        var img = p.image || null;
        function paintImg() {
          bg.querySelector('#bImgBox').innerHTML = img ? '<div class="cell"><img src="' + A.esc(img) + '" alt="Cover image"><button type="button" data-ri aria-label="Remove image">×</button></div>' : '';
          var rb = bg.querySelector('[data-ri]'); if (rb) rb.onclick = function () { img = null; paintImg(); };
        }
        paintImg();
        bg.querySelector('#bImg').onclick = function () { A.pickImage(function (d) { img = d; paintImg(); }); };
        bg.querySelector('[data-x]').onclick = function () { bg.remove(); };
        bg.querySelector('[data-ok]').onclick = function () {
          var title = bg.querySelector('#bTitle').value.trim();
          if (!title) { A.toast('Title is required', true); return; }
          var rec = {
            id: p.id || 'b' + Date.now(), slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            title: title, category: bg.querySelector('#bCat').value,
            status: bg.querySelector('#bStatus').value,
            excerpt: bg.querySelector('#bEx').value.trim(),
            body: bg.querySelector('#bBody').value.trim(),
            seoTitle: bg.querySelector('#bSeoT').value.trim(),
            seoDesc: bg.querySelector('#bSeoD').value.trim(),
            image: img || '', createdAt: p.createdAt || Date.now()
          };
          var list = DB.posts();
          if (isNew) list.unshift(rec); else list = list.map(function (x) { return x.id === rec.id ? rec : x; });
          DB.savePosts(list); bg.remove(); A.toast('Article saved'); paint();
        };
      }
      paint();
    }
  });
})();