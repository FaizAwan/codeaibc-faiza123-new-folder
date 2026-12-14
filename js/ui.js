/* ============================================================
   Maison Haya — shared UI: header, footer, search, cards,
   toasts, reveal animations, newsletter forms.
   ============================================================ */
'use strict';

const ROOT = document.body.dataset.root || '';

const NAV_LINKS = [
  ['Home', 'index.html'],
  ['Shop', 'pages/shop.html'],
  ['Hijab Styles', 'pages/hijab-styles.html'],
  ['Abayas', 'pages/abaya-collection.html'],
  ['Inspiration', 'pages/outfit-inspiration.html'],
  ['Tutorials', 'pages/tutorials.html'],
  ['Journal', 'pages/blog.html'],
  ['About', 'pages/about.html'],
  ['Contact', 'pages/contact.html']
];

const ICONS = {
  search: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
  heart: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.4 3.5 6.7 5.6 4.5 8.2 4.5c1.6 0 3 .8 3.8 2 .8-1.2 2.2-2 3.8-2 2.6 0 4.7 2.2 4.7 4.9 0 3.8-3.5 7.1-8.5 11.1z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  user: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  pin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="10" r="3"/><path d="M12 21c4-4.5 7-7.8 7-11a7 7 0 1 0-14 0c0 3.2 3 6.5 7 11z"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z"/><path d="M5 19c3-5 7-8 11-10"/></svg>',
  truck: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 7h11v9H2zM13 10h5l3 3v3h-8z"/><circle cx="6" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
  scissors: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5 20 18M8 16.5 20 6"/></svg>'
};

const MHUI = {
  el(id) { return document.getElementById(id); },
  esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },
  money(n) { return '$' + Number(n).toFixed(2); },
  catName(id) {
    const c = (typeof Store !== 'undefined' ? Store.cats() : CATEGORIES).find(x => x.id === id);
    return c ? c.name : id;
  },

  /* ---------- header & footer ---------- */
  header() {
    const host = this.el('site-header');
    if (!host) return;
    const here = location.pathname.split('/').pop() || 'index.html';
    const links = NAV_LINKS.map(l => {
      const href = ROOT + l[1];
      const active = here === l[1].split('/').pop() ? ' class="active" aria-current="page"' : '';
      return '<a href="' + href + '"' + active + '>' + l[0] + '</a>';
    }).join('');
    const u = typeof Store !== 'undefined' ? Store.current() : null;
    host.innerHTML =
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<p class="announce">Complimentary worldwide shipping over $150 &mdash; the Ramadan &amp; Eid collection has arrived</p>' +
      '<header class="nav"><div class="nav-inner">' +
      '<button class="nav-burger" id="burger" aria-label="Open menu" aria-expanded="false">' + ICONS.menu + '</button>' +
      '<a class="brand" href="' + ROOT + 'index.html"><span class="brand-name">Maison Haya</span><span class="brand-sub">Modest Couture</span></a>' +
      '<nav class="nav-links" id="nav-links" aria-label="Main navigation">' + links + '</nav>' +
      '<div class="nav-actions">' +
      '<button class="icon-btn" id="search-open" aria-label="Search">' + ICONS.search + '</button>' +
      '<a class="icon-btn" href="' + ROOT + 'pages/account.html" aria-label="Wishlist">' + ICONS.heart + '<span class="badge-count" id="wish-count" hidden>0</span></a>' +
      '<a class="icon-btn" href="' + ROOT + 'pages/cart.html" aria-label="Shopping bag">' + ICONS.bag + '<span class="badge-count" id="cart-count" hidden>0</span></a>' +
      '<a class="icon-btn" href="' + ROOT + 'pages/account.html" aria-label="Account" title="' + (u ? this.esc(u.name) : 'Sign in') + '">' + ICONS.user + '</a>' +
      '</div></div></header>' +
      '<div class="search-layer" id="search-layer" hidden>' +
      '<form class="search-form" id="search-form" role="search">' +
      '<label class="sr-only" for="search-input">Search the boutique</label>' +
      '<input id="search-input" type="search" placeholder="Search silks, abayas, tutorials&hellip;" autocomplete="off">' +
      '<button class="btn" type="submit">Search</button>' +
      '<button class="icon-btn" type="button" id="search-close" aria-label="Close search">' + ICONS.close + '</button>' +
      '</form></div>';
  },

  footer() {
    const host = this.el('site-footer');
    if (!host) return;
    const link = p => ROOT + 'pages/' + p;
    host.innerHTML =
      '<footer class="footer"><div class="footer-grid">' +
      '<div class="f-brand"><a class="brand brand-light" href="' + ROOT + 'index.html"><span class="brand-name">Maison Haya</span><span class="brand-sub">Modest Couture</span></a>' +
      '<p>Luxury modest fashion for women worldwide &mdash; designed in our atelier, worn in every timezone.</p>' +
      '<div class="socials">' +
      '<a href="' + ROOT + 'pages/about.html" aria-label="Instagram">' + ICONS.heart + '</a>' +
      '<a href="' + ROOT + 'pages/about.html" aria-label="Pinterest">' + ICONS.pin + '</a>' +
      '<a href="' + ROOT + 'pages/about.html" aria-label="Editorial">' + ICONS.leaf + '</a>' +
      '</div></div>' +
      '<nav class="f-col" aria-label="Shop"><h2 class="f-title">Shop</h2>' +
      '<a href="' + link('shop.html') + '">All Pieces</a><a href="' + link('shop.html?cat=hijab') + '">Hijabs</a>' +
      '<a href="' + link('shop.html?cat=abaya') + '">Abayas</a><a href="' + link('shop.html?cat=dress') + '">Dresses</a>' +
      '<a href="' + link('shop.html?cat=accessory') + '">Accessories</a></nav>' +
      '<nav class="f-col" aria-label="House"><h2 class="f-title">The House</h2>' +
      '<a href="' + link('about.html') + '">About Us</a><a href="' + link('tutorials.html') + '">Tutorials</a>' +
      '<a href="' + link('blog.html') + '">Journal</a><a href="' + link('contact.html') + '">Contact</a>' +
      '<a href="' + link('account.html') + '">My Account</a></nav>' +
      '<div class="f-col"><h2 class="f-title">The Letter</h2>' +
      '<p>Seasonal styling notes and first access to new collections, once a month.</p>' +
      '<form class="news-form" novalidate><label class="sr-only" for="news-email">Email address</label>' +
      '<input id="news-email" type="email" name="email" placeholder="Your email address" required>' +
      '<button class="btn btn-gold" type="submit">Subscribe</button>' +
      '<p class="form-msg" role="status" aria-live="polite"></p></form></div>' +
      '</div>' +
      '<div class="f-base"><p>&copy; <span id="year"></span> Maison Haya &mdash; a demo boutique. All artwork is original and generated in-house.</p>' +
      '<a href="' + ROOT + 'pages/admin.html">Admin</a></div></footer>';
    const y = this.el('year');
    if (y) y.textContent = new Date().getFullYear();
  },

  /* ---------- badges ---------- */
  refreshBadges() {
    if (typeof Store === 'undefined') return;
    const c = this.el('cart-count');
    const w = this.el('wish-count');
    if (c) { const n = Store.cartCount(); c.textContent = n; c.hidden = n === 0; }
    if (w) { const n = Store.wishlist().length; w.textContent = n; w.hidden = n === 0; }
  },

  /* ---------- toast ---------- */
  toast(msg) {
    let t = document.querySelector('.toast');
    if (t) t.remove();
    t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 20);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 350); }, 2600);
  },

  /* ---------- product card ---------- */
  card(p) {
    const href = ROOT + 'pages/product.html?slug=' + encodeURIComponent(p.slug);
    const inWish = Store.inWish(p.id);
    return '<article class="p-card" data-reveal>' +
      '<a class="p-media" href="' + href + '" aria-label="View ' + this.esc(p.name) + '">' +
      '<img src="' + (p.img || art(p.art)) + '" alt="' + this.esc(p.name) + ' — ' + this.esc(p.fabric) + ' in ' + this.esc(p.colors[0]) + '" loading="lazy" width="600" height="800">' +
      (p.badge ? '<span class="p-badge">' + this.esc(p.badge) + '</span>' : '') +
      '</a>' +
      '<button class="wish' + (inWish ? ' active' : '') + '" data-wish="' + p.id + '" aria-label="' + (inWish ? 'Remove from' : 'Save to') + ' wishlist" aria-pressed="' + inWish + '">' + ICONS.heart + '</button>' +
      '<div class="p-info"><span class="p-cat">' + this.esc(this.catName(p.cat)) + '</span>' +
      '<h3 class="p-name"><a href="' + href + '">' + this.esc(p.name) + '</a></h3>' +
      '<div class="p-price">' + this.money(p.price) + (p.old ? ' <s>' + this.money(p.old) + '</s>' : '') + '</div>' +
      '<button class="btn btn-sm btn-block" data-add="' + p.id + '">Add to Bag</button>' +
      '</div></article>';
  },

  /* ---------- scroll reveal ---------- */
  observe(root) {
    const els = (root || document).querySelectorAll('[data-reveal]:not(.in)');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(e => e.classList.add('in'));
      return;
    }
    if (!this._io) {
      this._io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); this._io.unobserve(en.target); } });
      }, { threshold: 0.12 });
    }
    els.forEach(e => this._io.observe(e));
  },

  /* ---------- global bindings ---------- */
  bind() {
    const burger = this.el('burger');
    const links = this.el('nav-links');
    if (burger && links) {
      burger.addEventListener('click', () => {
        const open = links.classList.toggle('open');
        burger.setAttribute('aria-expanded', open);
        burger.innerHTML = open ? ICONS.close : ICONS.menu;
      });
    }
    const layer = this.el('search-layer');
    const openBtn = this.el('search-open');
    const closeBtn = this.el('search-close');
    if (layer && openBtn) {
      openBtn.addEventListener('click', () => { layer.hidden = false; layer.classList.add('open'); this.el('search-input').focus(); });
      closeBtn.addEventListener('click', () => { layer.classList.remove('open'); layer.hidden = true; });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !layer.hidden) { layer.classList.remove('open'); layer.hidden = true; } });
      this.el('search-form').addEventListener('submit', e => {
        e.preventDefault();
        const q = this.el('search-input').value.trim();
        if (q) location.href = ROOT + 'pages/shop.html?q=' + encodeURIComponent(q);
      });
    }
    /* newsletter forms (footer + home band) */
    document.querySelectorAll('.news-form').forEach(f => {
      f.addEventListener('submit', e => {
        e.preventDefault();
        const input = f.querySelector('input[type="email"]');
        const msg = f.querySelector('.form-msg');
        const res = Store.addSubscriber(input.value);
        if (res.ok) { msg.textContent = 'Welcome to the Letter — check your inbox soon.'; msg.className = 'form-msg status-ok'; input.value = ''; MHUI.toast('Subscribed successfully'); }
        else { msg.textContent = res.error; msg.className = 'form-msg status-err'; }
      });
    });
  },

  init() {
    this.header();
    this.footer();
    this.refreshBadges();
    this.bind();
    this.observe(document);
  }
};

document.addEventListener('DOMContentLoaded', () => MHUI.init());