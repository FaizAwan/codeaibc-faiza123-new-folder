/* Admin collections: reviews, coupons, banners, settings (localStorage). */
(function () {
  'use strict';
  function read(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { if (window.console) console.warn('Storage full:', e); } }

  /* ----- reviews (seeded once, clearly demo) ----- */
  function reviews() {
    var r = read('mh_reviews', null);
    if (r) return r;
    r = [
      { id: 'r1', productId: 'p1', name: 'Amina K.', rating: 5, text: 'The silk is beautiful, drapes perfectly.', status: 'approved', date: Date.now() - 86400000 * 9 },
      { id: 'r2', productId: 'p4', name: 'Sara B.', rating: 4, text: 'Elegant abaya, runs slightly long.', status: 'pending', date: Date.now() - 86400000 * 4 },
      { id: 'r3', productId: 'p10', name: 'Yasmin R.', rating: 5, text: 'Gorgeous bridal tulle, arrived quickly.', status: 'pending', date: Date.now() - 86400000 * 2 }
    ];
    write('mh_reviews', r); return r;
  }
  function saveReviews(v) { write('mh_reviews', v); }
  function addReview(v) { var a = reviews(); a.unshift(v); saveReviews(a); }

  /* ----- coupons ----- */
  function coupons() {
    var c = read('mh_coupons', null);
    if (c) return c;
    c = [
      { id: 'cp1', code: 'WELCOME10', type: 'percent', value: 10, expiry: '', usageLimit: 100, used: 12, active: true },
      { id: 'cp2', code: 'EID15', type: 'fixed', value: 15, expiry: '', usageLimit: 50, used: 5, active: true }
    ];
    write('mh_coupons', c); return c;
  }
  function saveCoupons(c) { write('mh_coupons', c); }

  /* ----- banners ----- */
  function banners() {
    var b = read('mh_banners', null);
    if (b) return b;
    b = [{
      id: 'bn1', title: 'Ramadan Edit', subtitle: 'Soft neutrals for the season of light',
      btnText: 'Shop the edit', btnLink: 'pages/shop.html', image: '', active: true
    }];
    write('mh_banners', b); return b;
  }
  function saveBanners(b) { write('mh_banners', b); }

  /* ----- settings ----- */
  var DEFAULT_SETTINGS = {
    siteName: 'Maison Haya', tagline: 'Modest elegance, every day',
    email: 'hello@maisonhaya.com', phone: '+212 6 00 00 00 00',
    address: '12 Boulevard des Roses, Casablanca', currency: 'USD', symbol: '$',
    freeShippingFrom: 75, shippingFee: 6,
    paymentCard: true, paymentCod: true,
    instagram: 'https://instagram.com/maisonhaya', tiktok: 'https://tiktok.com/@maisonhaya', pinterest: ''
  };
  function settings() { return Object.assign({}, DEFAULT_SETTINGS, read('mh_settings', {})); }
  function saveSettings(s) { write('mh_settings', Object.assign({}, DEFAULT_SETTINGS, s)); }

  window.DB2 = {
    reviews: reviews, saveReviews: saveReviews, addReview: addReview,
    coupons: coupons, saveCoupons: saveCoupons,
    banners: banners, saveBanners: saveBanners,
    settings: settings, saveSettings: saveSettings
  };
})();