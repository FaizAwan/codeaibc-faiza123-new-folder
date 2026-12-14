/* ============================================================
   Maison Haya — data layer (localStorage)
   NOTE: this is a browser-only demo store. Passwords use a
   simple demo hash — move to a real backend with bcrypt for
   production (see README).
   ============================================================ */
'use strict';

const Store = {
  KEY: 'mh_',

  read(k, fb) {
    try {
      const v = localStorage.getItem(this.KEY + k);
      return v === null ? fb : JSON.parse(v);
    } catch (e) { return fb; }
  },
  write(k, v) {
    try { localStorage.setItem(this.KEY + k, JSON.stringify(v)); }
    catch (e) { /* storage full or blocked — demo data stays in memory */ }
  },

  /* ---------- catalogue ---------- */
  products() { return this.read('products', null) || DATA.products; },
  saveProducts(p) { this.write('products', p); },
  resetProducts() { this.saveProducts(DATA.products); },
  posts() { return this.read('posts', null) || DATA.posts; },
  savePosts(p) { this.write('posts', p); },
  cats() { return this.read('cats', null) || CATEGORIES; },
  saveCats(c) { this.write('cats', c); },

  /* ---------- cart ---------- */
  cart() { return this.read('cart', []); },
  saveCart(c) { this.write('cart', c); if (typeof MHUI !== 'undefined') MHUI.refreshBadges(); },
  addToCart(id, qty) {
    qty = qty || 1;
    const c = this.cart();
    const line = c.find(l => l.id === id);
    if (line) line.qty += qty; else c.push({ id: id, qty: qty });
    this.saveCart(c);
  },
  setQty(id, q) {
    let c = this.cart();
    if (q <= 0) c = c.filter(l => l.id !== id);
    else { const line = c.find(l => l.id === id); if (line) line.qty = q; }
    this.saveCart(c);
  },
  removeFromCart(id) { this.saveCart(this.cart().filter(l => l.id !== id)); },
  clearCart() { this.saveCart([]); },
  cartCount() { return this.cart().reduce((s, l) => s + l.qty, 0); },
  cartLines() {
    const ps = this.products();
    return this.cart()
      .map(l => ({ id: l.id, qty: l.qty, product: ps.find(p => p.id === l.id) }))
      .filter(l => l.product);
  },
  cartTotal() { return this.cartLines().reduce((s, l) => s + l.qty * l.product.price, 0); },

  /* ---------- promo ---------- */
  PROMOS: { HAYA10: 10, EID15: 15 },
  promo() { return this.read('promo', null); },
  setPromo(code) {
    if (!code) { this.write('promo', null); return; }
    const pct = this.PROMOS[code.toUpperCase()];
    this.write('promo', pct ? { code: code.toUpperCase(), pct: pct } : null);
  },
  discount() {
    const p = this.promo();
    if (!p) return 0;
    return Math.round(this.cartTotal() * p.pct) / 100;
  },

  /* ---------- wishlist ---------- */
  wishlist() { return this.read('wishlist', []); },
  inWish(id) { return this.wishlist().includes(id); },
  toggleWish(id) {
    const w = this.wishlist();
    const i = w.indexOf(id);
    if (i >= 0) w.splice(i, 1); else w.push(id);
    this.write('wishlist', w);
    if (typeof MHUI !== 'undefined') MHUI.refreshBadges();
    return i < 0;
  },

  /* ---------- users & auth (demo) ---------- */
  hash(s) {
    let h = 5381;
    const str = String(s);
    for (let i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
    return 'h' + h.toString(36) + '.' + str.length;
  },
  users() {
    let u = this.read('users', null);
    if (!u) { u = this.seedUsers(); }
    return u;
  },
  seedUsers() {
    const u = [{ name: 'Haya Admin', email: 'admin@maisonhaya.com', pass: this.hash('admin123'), role: 'admin', created: new Date().toISOString() }];
    this.write('users', u);
    return u;
  },
  current() {
    const email = this.read('session', null);
    if (!email) return null;
    const u = this.users().find(x => x.email === email);
    return u ? { name: u.name, email: u.email, role: u.role } : null;
  },
  login(email, pass) {
    const u = this.users().find(x => x.email.toLowerCase() === String(email).toLowerCase().trim());
    if (!u || u.pass !== this.hash(pass)) return { ok: false, error: 'Email or password is incorrect.' };
    this.write('session', u.email);
    return { ok: true, user: { name: u.name, email: u.email, role: u.role } };
  },
  register(name, email, pass) {
    const users = this.users();
    const clean = String(email).toLowerCase().trim();
    if (users.some(x => x.email.toLowerCase() === clean)) return { ok: false, error: 'An account with this email already exists.' };
    if (String(pass).length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
    users.push({ name: String(name).trim(), email: clean, pass: this.hash(pass), role: 'customer', created: new Date().toISOString() });
    this.write('users', users);
    this.write('session', clean);
    return { ok: true, user: { name: name, email: clean, role: 'customer' } };
  },
  logout() { this.write('session', null); },

  /* ---------- orders ---------- */
  orders() { return this.read('orders', []); },
  placeOrder(details) {
    const lines = this.cartLines();
    if (!lines.length) return null;
    const subtotal = this.cartTotal();
    const discount = this.discount();
    const shipping = (subtotal - discount) >= 150 ? 0 : 12;
    const order = {
      id: 'MH' + Date.now().toString(36).toUpperCase(),
      date: new Date().toISOString(),
      email: details.email,
      name: details.name,
      address: details.address + ', ' + details.city + ', ' + details.country,
      payment: details.payment,
      items: lines.map(l => ({ id: l.id, name: l.product.name, price: l.product.price, qty: l.qty })),
      subtotal: subtotal, discount: discount, shipping: shipping,
      total: Math.round((subtotal - discount + shipping) * 100) / 100,
      status: 'Pending'
    };
    const all = this.orders();
    all.unshift(order);
    this.write('orders', all);
    this.clearCart();
    this.setPromo(null);
    return order;
  },
  setOrderStatus(id, status) {
    const all = this.orders();
    const o = all.find(x => x.id === id);
    if (o) { o.status = status; this.write('orders', all); }
  },
  userOrders(email) {
    return this.orders().filter(o => o.email.toLowerCase() === String(email).toLowerCase());
  },

  /* ---------- newsletter & messages ---------- */
  subscribers() { return this.read('subscribers', []); },
  addSubscriber(email) {
    const list = this.subscribers();
    const clean = String(email).toLowerCase().trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return { ok: false, error: 'Please enter a valid email address.' };
    if (list.some(s => s.email === clean)) return { ok: false, error: 'You are already subscribed — welcome back!' };
    list.unshift({ email: clean, date: new Date().toISOString() });
    this.write('subscribers', list);
    return { ok: true };
  },
  messages() { return this.read('messages', []); },
  addMessage(m) {
    const list = this.messages();
    list.unshift({
      id: 'M' + Date.now().toString(36).toUpperCase(),
      name: m.name, email: m.email, subject: m.subject, message: m.message,
      date: new Date().toISOString(), read: false
    });
    this.write('messages', list);
  },
  deleteMessage(id) { this.write('messages', this.messages().filter(m => m.id !== id)); }
};