/* ============================================================
   Maison Haya — shop grid (search, filters, sort, pagination)
   and product detail page.
   ============================================================ */
'use strict';

(function () {
  const grid = document.getElementById('shop-grid');
  if (grid) { initShop(); return; }

  const proot = document.getElementById('product-root');
  if (proot) initProduct();

  /* ---------------- SHOP ---------------- */
  function initShop() {
    const params = new URLSearchParams(location.search);
    const state = {
      q: params.get('q') || '',
      cat: params.get('cat') || '',
      col: params.get('col') || '',
      color: params.get('color') || '',
      price: params.get('price') || '',
      sort: params.get('sort') || 'featured',
      page: Math.max(1, parseInt(params.get('page'), 10) || 1)
    };
    const PER = 8;
    const colors = [...new Set(Store.products().flatMap(p => p.colors))].sort();

    function renderFilters() {
      const side = document.getElementById('shop-filters');
      const cats = Store.cats();
      side.innerHTML =
        '<div class="field"><label for="f-q">Search</label><input id="f-q" type="search" value="' + MHUI.esc(state.q) + '" placeholder="Name, fabric, colour&hellip;"></div>' +
        '<fieldset class="f-group"><legend>Category</legend>' +
        ['<label class="chip-row"><input type="radio" name="f-cat" value="" ' + (!state.cat ? 'checked' :') + '> All pieces</label>'].concat(
          cats.map(c => '<label class="chip-row"><input type="radio" name="f-cat" value="' + c.id + '" ' + (state.cat === c.id ? 'checked' : '') + '> ' + c.name + '</label>')
        ).join('') + '</fieldset>' +
        '<div class="field"><label for="f-color">Colour</label><select id="f-color"><option value="">Any colour</option>' +
        colors.map(c => '<option' + (state.color === c ? ' selected' : '') + '>' + c + '</option>').join('') + '</select></div>' +
        '<div class="field"><label for="f-price">Price</label><select id="f-price">' +
        '<option value="">Any price</option><option value="u50"' + (state.price === 'u50' ? ' selected' : ') + '>Under $50</option>' +
        '<option value="50-150"' + (state.price === '50-150' ? ' selected' : '') + '>$50 &ndash; $150</option>' +
        '<option value="o150"' + (state.price === 'o150' ? ' selected' : '') + '>Over $150</option></select></div>' +
        '<button class="btn btn-outline btn-sm" id="f-clear">Clear all filters</button>';

      document.getElementById('f-q').addEventListener('input', e => { state.q = e.target.value; state.page = 1; render(); });
      side.querySelectorAll('input[name="f-cat"]').forEach(r => r.addEventListener('change', e => { state.cat = e.target.value; state.page = 1; render(); }));
      document.getElementById('f-color').addEventListener('change', e => { state.color = e.target.value; state.page = 1; render(); });
      document.getElementById('f-price').addEventListener('change', e => { state.price = e.target.value; state.page = 1; render(); });
      document.getElementById('f-clear').addEventListener('click', () => {
        Object.assign(state, { q: '', cat: '', col: '', color: '', price: '', sort: 'featured', page: 1 });
        renderFilters(); render();
      });
    }

    function filtered() {
      let list = Store.products().slice();
      if (state.q) {
        const q = state.q.toLowerCase();
        list = list.filter(p => (p.name + ' ' + p.fabric + ' ' + p.desc + ' ' + p.colors.join(' ')).toLowerCase().includes(q));
      }
      if (state.cat) list = list.filter(p => p.cat === state.cat);
      if (state.col) list = list.filter(p => p.collection === state.col);
      if (state.color) list = list.filter(p => p.colors.includes(state.color));
      if (state.price === 'u50') list = list.filter(p => p.price < 50);
      if (state.price === '50-150') list = list.filter(p => p.price >= 50 && p.price <= 150);
      if (state.price === 'o150') list = list.filter(p => p.price > 150);
      if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
      else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
      else if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
      else if (state.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
      else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      return list;
    }

    function render() {
      const list = filtered();
      const pages = Math.max(1, Math.ceil(list.length / PER));
      state.page = Math.min(state.page, pages);
      const slice = list.slice((state.page - 1) * PER, state.page * PER);

      document.getElementById('shop-count').textContent =
        list.length + ' piece' + (list.length === 1 ? '' : 's') + (state.q ? ' for \u201C' + state.q + '\u201D' : '');

      grid.innerHTML = slice.length
        ? slice.map(p => MHUI.card(p)).join('')
        : '<div class="empty"><h3>Nothing matches those filters</h3><p>Try a broader search, or clear the filters to see the full boutique.</p></div>';

      const pager = document.getElementById('shop-pager');
      pager.innerHTML = pages > 1 ? Array.from({ length: pages }, (_, i) =>
        '<button class="chip' + (state.page === i + 1 ? ' active' : '') + '" data-page="' + (i + 1) + '" aria-label="Page ' + (i + 1) + '">' + (i + 1) + '</button>'
      ).join('') : '';

      const url = new URL(location.href);
      ['q', 'cat', 'col', 'color', 'price', 'sort', 'page'].forEach(k => {
        const v = state[k];
        if (v) url.searchParams.set(k, v); else url.searchParams.delete(k);
      });
      history.replaceState(null, '', url);

      MHUI.observe(grid);
    }

    document.getElementById('sort').addEventListener('change', e => { state.sort = e.target.value; render(); });
    document.getElementById('shop-pager').addEventListener('click', e => {
      const b = e.target.closest('[data-page]');
      if (b) { state.page = parseInt(b.dataset.page, 10); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    });

    renderFilters();
    render();
  }

  /* ---------------- PRODUCT DETAIL ---------------- */
  function initProduct() {
    const slug = new URLSearchParams(location.search).get('slug');
    const p = productBySlug(slug) || Store.products().find(x => x.slug === slug);
    if (!p) {
      proot.innerHTML = '<div class="empty"><h1>Piece not found</h1><p>The piece you are looking for may have sold out or moved.</p><a class="btn" href="' + ROOT + 'pages/shop.html">Back to the boutique</a></div>';
      return;
    }
    document.title = p.name + ' — Maison Haya';
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', p.desc);

    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Product',
      name: p.name, description: p.desc, image: p.img || art(p.art),
      brand: { '@type': 'Brand', name: 'Maison Haya' },
      aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviews },
      offers: { '@type': 'Offer', price: p.price, priceCurrency: 'USD', availability: 'https://schema.org/InStock' }
    });
    document.head.appendChild(ld);

    const thumbs = [p.art, p.art + '-b', p.art + '-c'];
    proot.innerHTML =
      '<nav class="crumb" aria-label="Breadcrumb"><a href="' + ROOT + 'index.html">Home</a> / <a href="' + ROOT + 'pages/shop.html">Shop</a> / <span>' + MHUI.esc(p.name) + '</span></nav>' +
      '<div class="product-layout">' +
      '<div class="p-gallery"><img id="p-main" src="' + (p.img || art(p.art)) + '" alt="' + MHUI.esc(p.name) + ' — main view" width="600" height="800">' +
      '<div class="p-thumbs">' + thumbs.map((t, i) =>
        '<button class="p-thumb' + (i === 0 ? ' active' : '') + '" data-thumb="' + (p.img || art(t)) + '" aria-label="View ' + (i + 1) + '"><img src="' + (p.img || art(t)) + '" alt="" width="120" height="160"></button>'
      ).join('') + '</div></div>' +
      '<div class="p-buy">' +
      '<span class="p-cat">' + MHUI.esc(MHUI.catName(p.cat)) + (p.badge ? ' &middot; ' + MHUI.esc(p.badge) : '') + '</span>' +
      '<h1>' + MHUI.esc(p.name) + '</h1>' +
      '<p class="p-rating">&#9733; ' + p.rating + ' &middot; ' + p.reviews + ' reviews</p>' +
      '<div class="p-price p-price-lg">' + MHUI.money(p.price) + (p.old ? ' <s>' + MHUI.money(p.old) + '</s>' : '') + '</div>' +
      '<p class="p-desc">' + MHUI.esc(p.desc) + '</p>' +
      '<div class="field"><span class="label" id="color-label">Colour &mdash; ' + MHUI.esc(p.colors[0]) + '</span>' +
      '<div class="color-row" role="radiogroup" aria-labelledby="color-label">' +
      p.colors.map((c, i) => '<button class="color-dot' + (i === 0 ? ' active' : '') + '" data-color="' + MHUI.esc(c) + '" role="radio" aria-checked="' + (i === 0) + '">' + MHUI.esc(c) + '</button>').join('') +
      '</div></div>' +
      '<div class="buy-row"><div class="qty"><button id="q-minus" aria-label="Decrease quantity">&minus;</button>' +
      '<label class="sr-only" for="q-input">Quantity</label><input id="q-input" type="number" value="1" min="1" max="9">' +
      '<button id="q-plus" aria-label="Increase quantity">+</button></div>' +
      '<button class="btn" id="p-add">Add to Bag &mdash; ' + MHUI.money(p.price) + '</button>' +
      '<button class="btn btn-outline" id="p-wish">' + ICONS.heart + ' Wishlist</button></div>' +
      '<details open><summary>Fabric &amp; fit</summary><p>' + MHUI.esc(p.fabric) + '. One size, generously cut for full coverage. Model wears the studio sample.</p></details>' +
      '<details><summary>Care</summary><p>Cool hand wash, roll in a towel, hang dry. Cool iron on reverse through a cloth.</p></details>' +
      '<details><summary>Shipping &amp; returns</summary><p>Worldwide delivery in 5&ndash;9 days. Free over $150. 30-day returns on unworn pieces.</p></details>' +
      '</div></div>';

    const main = document.getElementById('p-main');
    proot.querySelectorAll('.p-thumb').forEach(b => b.addEventListener('click', () => {
      main.src = b.dataset.thumb;
      proot.querySelectorAll('.p-thumb').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
    }));
    let color = p.colors[0];
    proot.querySelectorAll('.color-dot').forEach(b => b.addEventListener('click', () => {
      color = b.dataset.color;
      proot.querySelectorAll('.color-dot').forEach(x => { x.classList.remove('active'); x.setAttribute('aria-checked', 'false'); });
      b.classList.add('active'); b.setAttribute('aria-checked', 'true');
      document.getElementById('color-label').innerHTML = 'Colour &mdash; ' + MHUI.esc(color);
    }));
    const qi = document.getElementById('q-input');
    document.getElementById('q-minus').addEventListener('click', () => { qi.value = Math.max(1, parseInt(qi.value, 10) - 1); });
    document.getElementById('q-plus').addEventListener('click', () => { qi.value = Math.min(9, parseInt(qi.value, 10) + 1); });
    document.getElementById('p-add').addEventListener('click', () => {
      Store.addToCart(p.id, parseInt(qi.value, 10) || 1);
      MHUI.toast(p.name + ' added to your bag');
    });
    const wb = document.getElementById('p-wish');
    wb.classList.toggle('active', Store.inWish(p.id));
    wb.addEventListener('click', () => {
      const on = Store.toggleWish(p.id);
      wb.classList.toggle('active', on);
      MHUI.toast(on ? 'Saved to your wishlist' : 'Removed from wishlist');
    });

    const related = Store.products().filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    document.getElementById('related-grid').innerHTML = related.map(x => MHUI.card(x)).join('');
    MHUI.observe(document);
  }
})();