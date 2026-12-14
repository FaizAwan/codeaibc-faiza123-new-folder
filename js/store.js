/* Maison Haya – core data layer (localStorage). Every value below is real,
   editable data; demo records are seeded once so charts/tables aren't empty. */
(function () {
  'use strict';
  var K = {
    products: 'mh_products', posts: 'mh_posts', cats: 'mh_cats', cart: 'mh_cart',
    wish: 'mh_wish', users: 'mh_users', orders: 'mh_orders', promo: 'mh_promo',
    subs: 'mh_subs', msgs: 'mh_msgs', session: 'mh_session'
  };
  function defaults() {
    return {
      products: baseProducts(), posts: basePosts(), cats: baseCats(),
      cart: [], wish: [], users: [], orders: [], promo: null,
      subs: [], msgs: [], session: null
    };
  }
  function read(key) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : null; }
    catch (e) { return null; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); }
    catch (e) { if (window.console) console.warn('Storage full or blocked:', e); }
  }
  /* ---------- seed data (first run only) ---------- */
  function baseCats() {
    return [
      { id: 'c1', name: 'Hijabs', slug: 'hijabs', image: '' },
      { id: 'c2', name: 'Abayas', slug: 'abayas', image: '' },
      { id: 'c3', name: 'Scarves', slug: 'scarves', image: '' },
      { id: 'c4', name: 'Accessories', slug: 'accessories', image: '' },
      { id: 'c5', name: 'Bridal Hijabs', slug: 'bridal-hijabs', image: '' },
      { id: 'c6', name: 'Modest Dresses', slug: 'modest-dresses', image: '' },
      { id: 'c7', name: 'New Arrivals', slug: 'new-arrivals', image: '' }
    ];
  }
  function baseProducts() {
    var P = [
      ['Silk Charmeuse Hijab', 'c1', 42, 0, 24, 'Hijabs', ['One size'], ['Ivory', 'Blush', 'Champagne'], true],
      ['Chiffon Everyday Hijab', 'c1', 24, 18, 60, 'Hijabs', ['One size'], ['Beige', 'Rose', 'Brown'], true],
      ['Jersey Wrap Hijab', 'c1', 28, 0, 35, 'Hijabs', ['One size'], ['Mocha', 'Cream'], false],
      ['Open Abaya Nour', 'c2', 129, 99, 12, 'Abayas', ['S', 'M', 'L', 'XL'], ['Black', 'Espresso'], true],
      ['Linen Abaya Lina', 'c2', 98, 0, 4, 'Abayas', ['S', 'M', 'L'], ['Sand', 'Ivory'], false],
      ['Satin Evening Scarf', 'c3', 32, 0, 28, 'Scarves', ['One size'], ['Champagne', 'Pearl'], false],
      ['Modal Scarf Zayna', 'c3', 26, 20, 41, 'Scarves', ['One size'], ['Blush', 'Taupe'], false],
      ['Magnetic Hijab Pins', 'c4', 14, 0, 0, 'Accessories', ['One size'], ['Gold', 'Silver'], false],
      ['Silk Undercap', 'c4', 12, 0, 3, 'Accessories', ['One size'], ['Nude', 'Brown'], false],
      ['Bridal Tulle Hijab', 'c5', 76, 0, 9, 'Bridal Hijabs', ['One size'], ['Ivory'], true],
      ['Pearl Bridal Set', 'c5', 88, 0, 6, 'Bridal Hijabs', ['One size'], ['Ivory'], false],
      ['Pleated Modest Dress', 'c6', 112, 89, 15, 'Modest Dresses', ['S', 'M', 'L'], ['Mauve', 'Bronze'], true]
    ];
    return P.map(function (p, i) {
      return {
        id: 'p' + (i + 1), slug: p[0].toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: p[0], category: p[1], price: p[2], salePrice: p[3] || null,
        stock: p[4], sku: 'MH-' + (1000 + i), sizes: p[6], colors: p[7],
        featured: p[8], images: [], description: 'Crafted in soft, breathable fabric with a refined drape — a Maison Haya essential.',
        createdAt: Date.now() - i * 86400000
      };
    });
  }
  function basePosts() {
    var B = [
      ['5 Everyday Hijab Styles', 'Tutorials', 'published', 'Soft, quick wraps for busy mornings.'],
      ['Choosing the Right Fabric', 'Guides', 'published', 'Silk, chiffon, jersey or modal — what suits your day.'],
      ['Bridal Hijab Lookbook', 'Editorial', 'published', 'Tulle, pearls and soft champagne tones.'],
      ['Capsule Wardrobe, Modest Edition', 'Styling', 'draft', 'Twelve pieces, thirty outfits.'],
      ['Colour Pairing with Neutrals', 'Guides', 'published', 'Ivory, beige and blush done right.'],
      ['Abaya Styling for Evening', 'Editorial', 'draft', 'Belts, layers and statement sleeves.']
    ];
    return B.map(function (b, i) {
      return {
        id: 'b' + (i + 1), slug: b[0].toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: b[0], category: b[1], status: b[2], excerpt: b[3],
        body: b[3] + ' Full article content is edited in the admin panel.',
        image: '', seoTitle: b[0] + ' | Maison Haya', seoDesc: b[3],
        createdAt: Date.now() - i * 432000000
      };
    });
  }
  function hash(s) {
    var h = 5381, i;
    for (i = 0; i < String(s).length; i++) { h = ((h << 5) + h) + String(s).charCodeAt(i); h |= 0; }
    return 'h' + Math.abs(h);
  }
  function monthsAgo(n) { var d = new Date(); d.setMonth(d.getMonth() - n); return d.getTime(); }
  function seedUsers() {
    var list = users();
    if (list.length) return list;
    list = [
      { id: 'u1', name: 'Admin', email: 'admin@maisonhaya.com', pass: hash('admin123'), role: 'admin', status: 'active', createdAt: monthsAgo(8) },
      { id: 'u2', name: 'Amina K.', email: 'amina@example.com', pass: hash('demo1234'), role: 'customer', status: 'active', createdAt: monthsAgo(5) },
      { id: 'u3', name: 'Sara B.', email: 'sara@example.com', pass: hash('demo1234'), role: 'customer', status: 'active', createdAt: monthsAgo(4) },
      { id: 'u4', name: 'Lina M.', email: 'lina@example.com', pass: hash('demo1234'), role: 'customer', status: 'blocked', createdAt: monthsAgo(2) },
      { id: 'u5', name: 'Yasmin R.', email: 'yasmin@example.com', pass: hash('demo1234'), role: 'customer', status: 'active', createdAt: monthsAgo(1) }
    ];
    write(K.users, list);
    /* demo orders spread over the last 6 months so analytics have real rows */
    var prods = products(), ords = [], statuses = ['Delivered', 'Delivered', 'Shipped', 'Processing', 'Pending', 'Cancelled'];
    for (var i = 0; i < 16; i++) {
      var p1 = prods[i % prods.length], p2 = prods[(i * 3 + 1) % prods.length];
      var qty1 = 1 + (i % 2), total = (p1.salePrice || p1.price) * qty1 + (p2.salePrice || p2.price);
      ords.push({
        id: 'ORD-' + (2401 + i), date: monthsAgo(5 - (i % 6)) + i * 3600000,
        customer: { name: list[1 + (i % 4)].name, email: list[1 + (i % 4)].email, city: ['Casablanca', 'Rabat', 'Dubai', 'Paris'][i % 4], address: '12 Rue des Fleurs' },
        items: [{ id: p1.id, name: p1.name, price: p1.salePrice || p1.price, qty: qty1 }, { id: p2.id, name: p2.name, price: p2.salePrice || p2.price, qty: 1 }],
        subtotal: total, discount: 0, total: total, payment: 'Card',
        status: statuses[i % statuses.length], demo: true
      });
    }
    write(K.orders, ords);
    return list;
  }
  /* ---------- catalogue ---------- */
  function products() { return read(K.products) || defaults().products; }
  function saveProducts(p) { write(K.products, p); }
  function resetProducts() { write(K.products, baseProducts()); }
  function posts() { return read(K.posts) || defaults().posts; }
  function savePosts(p) { write(K.posts, p); }
  function cats() { return read(K.cats) || defaults().cats; }
  function saveCats(c) { write(K.cats, c); }
  /* ---------- cart ---------- */
  function cart() { return read(K.cart) || []; }
  function saveCart(c) { write(K.cart, c); refreshBadges(); }
  function addToCart(id, qty) {
    qty = qty || 1;
    var c = cart(), line = c.filter(function (l) { return l.id === id; })[0];
    if (line) line.qty += qty; else c.push({ id: id, qty: qty });
    saveCart(c);
  }
  function setQty(i, qty) { var c = cart(); if (c[i]) { c[i].qty = qty; saveCart(c); } }
  function removeFromCart(i) { var c = cart(); c.splice(i, 1); saveCart(c); }
  function clearCart() { saveCart([]); }
  function cartCount() { return cart().reduce(function (n, l) { return n + l.qty; }, 0); }
  function cartLines() {
    var ps = products();
    return cart().map(function (l) {
      var p = ps.filter(function (x) { return x.id === l.id; })[0];
      return p ? { product: p, qty: l.qty, total: (p.salePrice || p.price) * l.qty } : null;
    }).filter(Boolean);
  }
  function cartTotal() { return cartLines().reduce(function (n, l) { return n + l.total; }, 0); }
  /* ---------- promo / wishlist ---------- */
  function promo() { return read(K.promo); }
  function setPromo(code) { write(K.promo, code); }
  function discount() {
    var c = promo(), t = cartTotal();
    if (!c) return 0;
    var found = (read('mh_coupons') || []).filter(function (x) { return x.code === c && x.active; })[0];
    if (!found) return 0;
    var d = found.type === 'percent' ? t * found.value / 100 : found.value;
    return Math.min(d, t);
  }
  function wishlist() { return read(K.wish) || []; }
  function inWish(id) { return wishlist().indexOf(id) !== -1; }
  function toggleWish(id) {
    var w = wishlist(), i = w.indexOf(id);
    if (i === -1) w.push(id); else w.splice(i, 1);
    write(K.wish, w); refreshBadges(); return i === -1;
  }
  /* ---------- auth ---------- */
  function users() { return read(K.users) || []; }
  function saveUsers(u) { write(K.users, u); }
  function current() { return read(K.session); }
  function login(email, pass) {
    var u = users().filter(function (x) {
      return x.email.toLowerCase() === String(email).toLowerCase() && x.pass === hash(pass);
    })[0];
    if (!u || u.status === 'blocked') return null;
    var s = { id: u.id, name: u.name, email: u.email, role: u.role };
    write(K.session, s); return s;
  }
  function register(name, email, pass) {
    var list = users();
    if (list.some(function (x) { return x.email.toLowerCase() === String(email).toLowerCase(); })) return null;
    var u = { id: 'u' + Date.now(), name: name, email: email, pass: hash(pass), role: 'customer', status: 'active', createdAt: Date.now() };
    list.push(u); saveUsers(list);
    var s = { id: u.id, name: u.name, email: u.email, role: u.role };
    write(K.session, s); return s;
  }
  function logout() { write(K.session, null); }
  /* ---------- orders ---------- */
  function orders() { return read(K.orders) || []; }
  function saveOrders(o) { write(K.orders, o); }
  function placeOrder(customer, payment) {
    var lines = cartLines(), sub = cartTotal(), disc = discount();
    var o = {
      id: 'ORD-' + Date.now().toString().slice(-6), date: Date.now(),
      customer: customer, items: lines.map(function (l) {
        return { id: l.product.id, name: l.product.name, price: l.total / l.qty, qty: l.qty };
      }),
      subtotal: sub, discount: disc, total: sub - disc, payment: payment || 'Card',
      status: 'Pending'
    };
    var all = orders(); all.unshift(o); saveOrders(all);
    /* decrement stock — real inventory movement */
    var ps = products();
    lines.forEach(function (l) {
      var p = ps.filter(function (x) { return x.id === l.product.id; })[0];
      if (p) p.stock = Math.max(0, p.stock - l.qty);
    });
    saveProducts(ps);
    clearCart(); setPromo(null);
    return o;
  }
  function setOrderStatus(id, status) {
    var all = orders();
    all.forEach(function (o) { if (o.id === id) o.status = status; });
    saveOrders(all);
  }
  function userOrders(email) {
    return orders().filter(function (o) { return o.customer && o.customer.email === email; });
  }
  /* ---------- marketing / contact ---------- */
  function subscribers() { return read(K.subs) || []; }
  function addSubscriber(email) {
    var s = subscribers();
    if (!s.some(function (x) { return x.email === email; })) { s.push({ email: email, date: Date.now() }); write(K.subs, s); }
  }
  function messages() { return read(K.msgs) || []; }
  function addMessage(m) { var a = messages(); a.unshift(m); write(K.msgs, a); }
  function deleteMessage(i) { var a = messages(); a.splice(i, 1); write(K.msgs, a); }
  function refreshBadges() {
    if (window.UI && typeof window.UI.refreshBadges === 'function') window.UI.refreshBadges();
  }
  /* export */
  window.DB = {
    K: K, defaults: defaults, read: read, write: write, hash: hash,
    baseProducts: baseProducts, basePosts: basePosts, baseCats: baseCats,
    products: products, saveProducts: saveProducts, resetProducts: resetProducts,
    posts: posts, savePosts: savePosts, cats: cats, saveCats: saveCats,
    cart: cart, saveCart: saveCart, addToCart: addToCart, setQty: setQty,
    removeFromCart: removeFromCart, clearCart: clearCart, cartCount: cartCount,
    cartLines: cartLines, cartTotal: cartTotal,
    promo: promo, setPromo: setPromo, discount: discount,
    wishlist: wishlist, inWish: inWish, toggleWish: toggleWish,
    users: users, saveUsers: saveUsers, seedUsers: seedUsers,
    current: current, login: login, register: register, logout: logout,
    orders: orders, saveOrders: saveOrders, placeOrder: placeOrder,
    setOrderStatus: setOrderStatus, userOrders: userOrders,
    subscribers: subscribers, addSubscriber: addSubscriber,
    messages: messages, addMessage: addMessage, deleteMessage: deleteMessage
  };
  window.DATA = window.DB;
  seedUsers();
})();