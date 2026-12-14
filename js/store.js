/* ============================================================
   Maison Haya — localStorage data layer (demo persistence)
   Data lives only in this browser. For production, move these
   operations to a real backend with bcrypt password hashing.
   ============================================================ */
const Store = {
  KEY: 'maisonHaya',

  read(k, fallback){
    try{
      const raw = localStorage.getItem(this.KEY + ':' + k);
      return raw ? JSON.parse(raw) : fallback;
    }catch(e){ return fallback; }
  },
  write(k, v){
    try{ localStorage.setItem(this.KEY + ':' + k, JSON.stringify(v)); }
    catch(e){ /* storage full or unavailable */ }
  },

  /* ---------- catalogue (admin-editable overrides) ---------- */
  products(){ return this.read('products', null) || DATA.products.slice(); },
  saveProducts(list){ this.write('products', list); },
  resetProducts(){ localStorage.removeItem(this.KEY + ':products'); },
  posts(){ return this.read('posts', null) || DATA.posts.slice(); },
  savePosts(list){ this.write('posts', list); },

  /* ---------- cart ---------- */
  cart(){ return this.read('cart', []); },
  saveCart(c){ this.write('cart', c); UI.refreshBadges(); },
  addToCart(id, qty){
    qty = Math.max(1, parseInt(qty, 10) || 1);
    const c = this.cart();
    const line = c.find(function(l){ return l.id === id; });
    if(line){ line.qty += qty; } else { c.push({ id: id, qty: qty }); }
    this.saveCart(c);
  },
  setQty(id, delta){
    let c = this.cart();
    const line = c.find(function(l){ return l.id === id; });
    if(!line) return;
    line.qty += delta;
    if(line.qty <= 0){ c = c.filter(function(l){ return l.id !== id; }); }
    this.saveCart(c);
  },
  removeFromCart(id){ this.saveCart(this.cart().filter(function(l){ return l.id !== id; })); },
  clearCart(){ this.saveCart([]); },
  cartCount(){ return this.cart().reduce(function(n, l){ return n + l.qty; }, 0); },
  cartLines(){
    const prods = this.products();
    return this.cart().map(function(l){
      const p = prods.find(function(x){ return x.id === l.id; });
      return p ? { p: p, qty: l.qty } : null;
    }).filter(Boolean);
  },
  cartTotal(){
    return this.cartLines().reduce(function(s, l){ return s + l.p.price * l.qty; }, 0);
  },

  /* ---------- promo ---------- */
  promo(){ return this.read('promo', null); },
  setPromo(code){ this.write('promo', code); },
  discount(subtotal){
    const code = this.promo();
    if(code === 'HIYA10'){ return Math.round(subtotal * 0.10 * 100) / 100; }
    return 0;
  },

  /* ---------- wishlist ---------- */
  wishlist(){ return this.read('wishlist', []); },
  inWish(id){ return this.wishlist().indexOf(id) > -1; },
  toggleWish(id){
    let w = this.wishlist();
    if(w.indexOf(id) > -1){ w = w.filter(function(x){ return x !== id; }); }
    else { w.push(id); }
    this.write('wishlist', w);
    UI.refreshBadges();
    return w.indexOf(id) > -1;
  },

  /* ---------- auth (demo-grade hash — use bcrypt server-side) ---------- */
  hash(s){
    let h = 5381;
    for(let i = 0; i < s.length; i++){ h = ((h << 5) + h + s.charCodeAt(i)) | 0; }
    return 'h' + (h >>> 0).toString(36);
  },
  users(){ return this.read('users', null) || this.seedUsers(); },
  seedUsers(){
    const seed = [{ name:'Admin', email:'admin@maisonhaya.com', pass:this.hash('admin123'), role:'admin' }];
    this.write('users', seed);
    return seed;
  },
  current(){ return this.read('session', null); },
  login(email, pass){
    const u = this.users().find(function(x){ return x.email.toLowerCase() === email.toLowerCase() && x.pass === Store.hash(pass); });
    if(u){ this.write('session', { name:u.name, email:u.email, role:u.role }); return true; }
    return false;
  },
  register(name, email, pass){
    const users = this.users();
    if(users.some(function(x){ return x.email.toLowerCase() === email.toLowerCase(); })) return false;
    users.push({ name:name, email:email, pass:this.hash(pass), role:'customer' });
    this.write('users', users);
    this.write('session', { name:name, email:email, role:'customer' });
    return true;
  },
  logout(){ localStorage.removeItem(this.KEY + ':session'); },

  /* ---------- orders ---------- */
  orders(){ return this.read('orders', []); },
  placeOrder(details){
    const lines = this.cartLines();
    if(!lines.length) return null;
    const subtotal = this.cartTotal();
    const d = this.discount(subtotal);
    const order = {
      id: 'MH' + Date.now().toString().slice(-8),
      date: new Date().toISOString().slice(0, 10),
      name: details.name, email: details.email,
      address: details.address + ', ' + details.city + ', ' + details.country,
      pay: details.pay,
      items: lines.map(function(l){ return { id:l.p.id, name:l.p.name, price:l.p.price, qty:l.qty }; }),
      subtotal: subtotal, discount: d, total: Math.round((subtotal - d) * 100) / 100,
      status: 'Processing'
    };
    const all = this.orders();
    all.unshift(order);
    this.write('orders', all);
    this.clearCart();
    this.setPromo(null);
    return order;
  },
  setOrderStatus(id, status){
    const all = this.orders();
    const o = all.find(function(x){ return x.id === id; });
    if(o){ o.status = status; this.write('orders', all); }
  },
  userOrders(email){
    return this.orders().filter(function(o){ return o.email.toLowerCase() === email.toLowerCase(); });
  },

  /* ---------- newsletter & messages ---------- */
  subscribers(){ return this.read('subscribers', []); },
  addSubscriber(email){
    const list = this.subscribers();
    if(list.indexOf(email) === -1){ list.push(email); this.write('subscribers', list); }
  },
  messages(){ return this.read('messages', []); },
  addMessage(m){
    const list = this.messages();
    list.unshift(Object.assign({ id:'M' + Date.now(), date:new Date().toISOString().slice(0,10) }, m));
    this.write('messages', list);
  },
  deleteMessage(id){ this.write('messages', this.messages().filter(function(m){ return m.id !== id; })); }
};