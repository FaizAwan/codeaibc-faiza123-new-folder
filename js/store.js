/* ============================================================
   Maison Haya — data layer (store.js)
   All state lives in localStorage; everything is demo data.
   Public API: window.Store
   ============================================================ */

(function () {
  "use strict";

  var KEY = "mh-state-v1";

  function defaults() {
    return {
      products: [],        /* overrides for DB products (admin edits) */
      posts: [],
      cats: [],
      cart: [],            /* [{slug, qty}] */
      promo: null,
      wishlist: [],
      users: [],
      session: null,
      orders: [],
      subscribers: [],
      messages: []
    };
  }

  var state = null;

  function read() {
    if (state) return state;
    try {
      var raw = localStorage.getItem(KEY);
      state = raw ? Object.assign(defaults(), JSON.parse(raw)) : defaults();
    } catch (e) {
      state = defaults();
    }
    seedUsers();
    return state;
  }

  function write() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { /* storage full or blocked — app keeps working in memory */ }
  }

  /* ---------- catalogue ---------- */

  function baseProducts() {
    return (window.DB && window.DB.products) ? window.DB.products : [];
  }
  function basePosts() {
    return (window.DB && window.DB.posts) ? window.DB.posts : [];
  }
  function baseCats() {
    return (window.DB && window.DB.cats) ? window.DB.cats : [];
  }

  function products() {
    var s = read();
    return s.products.length ? s.products : baseProducts();
  }
  function saveProducts(list) { read().products = list; write(); }
  function resetProducts() { read().products = []; write(); }

  function posts() {
    var s = read();
    return s.posts.length ? s.posts : basePosts();
  }
  function savePosts(list) { read().posts = list; write(); }

  function cats() {
    var s = read();
    return s.cats.length ? s.cats : baseCats();
  }
  function saveCats(list) { read().cats = list; write(); }

  /* ---------- cart ---------- */

  function cart() { return read().cart; }

  function saveCart(c) { read().cart = c; write(); if (window.UI) window.UI.refreshBadges(); }

  function addToCart(slug, qty) {
    var s = read();
    var line = null, i;
    for (i = 0; i < s.cart.length; i++) { if (s.cart[i].slug === slug) line = s.cart[i]; }
    if (line) { line.qty += (qty || 1); }
    else { s.cart.push({ slug: slug, qty: qty || 1 }); }
    write();
    if (window.UI) window.UI.refreshBadges();
  }

  function setQty(slug, qty) {
    var s = read();
    s.cart = s.cart.filter(function (l) { return l.slug !== slug; });
    if (qty > 0) s.cart.push({ slug: slug, qty: qty });
    write();
    if (window.UI) window.UI.refreshBadges();
  }

  function removeFromCart(slug) { setQty(slug, 0); }

  function clearCart() { read().cart = []; read().promo = null; write(); if (window.UI) window.UI.refreshBadges(); }

  function cartCount() {
    return read().cart.reduce(function (n, l) { return n + l.qty; }, 0);
  }

  function cartLines() {
    var ps = products();
    return read().cart.map(function (l) {
      var p = null, i;
      for (i = 0; i < ps.length; i++) { if (ps[i].slug === l.slug) p = ps[i]; }
      return p ? { product: p, qty: l.qty, total: p.price * l.qty } : null;
    }).filter(Boolean);
  }

  function cartTotal() {
    return cartLines().reduce(function (n, l) { return n + l.total; }, 0);
  }

  /* ---------- promo ---------- */

  var PROMOS = { "HAYA10": 0.10, "EID20": 0.20 };

  function promo() { return read().promo; }
  function setPromo(code) {
    var s = read();
    code = (code || "").trim().toUpperCase();
    if (!code) { s.promo = null; write(); return { ok: true }; }
    if (PROMOS[code]) { s.promo = { code: code, pct: PROMOS[code] }; write(); return { ok: true }; }
    s.promo = null; write();
    return { ok: false, message: "That code is not valid" };
  }
  function discount() {
    var p = read().promo;
    return p ? Math.round(cartTotal() * p.pct * 100) / 100 : 0;
  }

  /* ---------- wishlist ---------- */

  function wishlist() { return read().wishlist; }
  function inWish(slug) { return read().wishlist.indexOf(slug) !== -1; }
  function toggleWish(slug) {
    var s = read();
    var i = s.wishlist.indexOf(slug);
    if (i === -1) { s.wishlist.push(slug); write(); return true; }
    s.wishlist.splice(i, 1); write(); return false;
  }

  /* ---------- users & session ---------- */

  function hash(s) {
    var h = 2166136261, i;
    s = "mh::" + String(s);
    for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return "h" + (h >>> 0).toString(16);
  }

  function users() { return read().users; }

  function seedUsers() {
    if (state.users.length === 0) {
      state.users.push({
        name: "Demo Admin",
        email: "admin@maisonhaya.com",
        pass: hash("admin123"),
        role: "admin"
      });
      state.users.push({
        name: "Demo Customer",
        email: "customer@maisonhaya.com",
        pass: hash("customer123"),
        role: "customer"
      });
      write();
    }
  }

  function current() {
    var s = read();
    return s.session ? s.session : null;
  }

  function login(email, pass) {
    var s = read(), i;
    email = (email || "").trim().toLowerCase();
    for (i = 0; i < s.users.length; i++) {
      if (s.users[i].email.toLowerCase() === email && s.users[i].pass === hash(pass || "")) {
        s.session = { email: s.users[i].email, name: s.users[i].name, role: s.users[i].role };
        write();
        return { ok: true, user: s.session };
      }
    }
    return { ok: false, message: "Email or password is incorrect" };
  }

  function register(name, email, pass) {
    var s = read(), i;
    name = (name || "").trim();
    email = (email || "").trim().toLowerCase();
    if (!name || email.indexOf("@") === -1 || (pass || "").length < 6) {
      return { ok: false, message: "Please fill every field (password: 6+ characters)" };
    }
    for (i = 0; i < s.users.length; i++) {
      if (s.users[i].email.toLowerCase() === email) {
        return { ok: false, message: "An account with that email already exists" };
      }
    }
    s.users.push({ name: name, email: email, pass: hash(pass), role: "customer" });
    s.session = { email: email, name: name, role: "customer" };
    write();
    return { ok: true, user: s.session };
  }

  function logout() { read().session = null; write(); }

  /* ---------- orders ---------- */

  function orders() { return read().orders; }

  function placeOrder(details) {
    var s = read();
    var lines = cartLines();
    if (!lines.length) return { ok: false, message: "Your bag is empty" };
    var sub = cartTotal();
    var disc = discount();
    var order = {
      id: "MH" + String(Date.now()).slice(-6),
      date: new Date().toISOString(),
      user: s.session ? s.session.email : (details && details.email) || "guest",
      name: (details && details.name) || "Guest",
      address: details || {},
      items: lines.map(function (l) { return { slug: l.product.slug, name: l.product.name, qty: l.qty, price: l.product.price }; }),
      subtotal: sub,
      discount: disc,
      total: Math.round((sub - disc) * 100) / 100,
      status: "pending"
    };
    s.orders.push(order);
    s.cart = [];
    s.promo = null;
    write();
    if (window.UI) window.UI.refreshBadges();
    return { ok: true, order: order };
  }

  function setOrderStatus(id, status) {
    var s = read(), i;
    for (i = 0; i < s.orders.length; i++) {
      if (s.orders[i].id === id) { s.orders[i].status = status; write(); return true; }
    }
    return false;
  }

  function userOrders(email) {
    return read().orders.filter(function (o) { return o.user === email; });
  }

  /* ---------- newsletter & messages ---------- */

  function subscribers() { return read().subscribers; }
  function addSubscriber(email) {
    var s = read();
    email = (email || "").trim().toLowerCase();
    if (email.indexOf("@") === -1) return { ok: false, message: "Please enter a valid email" };
    if (s.subscribers.indexOf(email) !== -1) return { ok: false, message: "You are already subscribed" };
    s.subscribers.push(email); write();
    return { ok: true };
  }

  function messages() { return read().messages; }
  function addMessage(m) {
    var s = read();
    s.messages.push({
      name: m.name, email: m.email, body: m.body,
      date: new Date().toISOString()
    });
    write();
    return { ok: true };
  }
  function deleteMessage(i) {
    var s = read();
    if (i >= 0 && i < s.messages.length) { s.messages.splice(i, 1); write(); }
  }

  /* ---------- public API ---------- */
  window.Store = {
    read: read, write: write,
    products: products, saveProducts: saveProducts, resetProducts: resetProducts,
    posts: posts, savePosts: savePosts, cats: cats, saveCats: saveCats,
    cart: cart, saveCart: saveCart, addToCart: addToCart, setQty: setQty,
    removeFromCart: removeFromCart, clearCart: clearCart,
    cartCount: cartCount, cartLines: cartLines, cartTotal: cartTotal,
    promo: promo, setPromo: setPromo, discount: discount,
    wishlist: wishlist, inWish: inWish, toggleWish: toggleWish,
    hash: hash, users: users, seedUsers: seedUsers,
    current: current, login: login, register: register, logout: logout,
    orders: orders, placeOrder: placeOrder, setOrderStatus: setOrderStatus,
    userOrders: userOrders, subscribers: subscribers, addSubscriber: addSubscriber,
    messages: messages, addMessage: addMessage, deleteMessage: deleteMessage
  };
})();