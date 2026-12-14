/* ============================================================
   Maison Haya — seed data (demo catalogue)
   Everything here is editable live from the admin dashboard;
   edited copies are persisted to localStorage by store.js.
   ============================================================ */
'use strict';

/* Deterministic string hash — drives the generated artwork */
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/* Original generated artwork: elegant modest-fashion silhouettes
   drawn in the brand palette. Replace with licensed photography
   by setting an "img" URL on a product/post in the admin panel. */
function art(seed) {
  const h = hashStr(String(seed));
  const bgs = [['#F7F2E9', '#EADDCB'], ['#F5E9E4', '#E8C8C3'], ['#F1EADB', '#DCC9A6'], ['#F6EFE7', '#E2CFC2'], ['#EFE9DE', '#D9C6B2']];
  const gowns = ['#3A2A21', '#54402F', '#6E5138', '#82614A', '#2E211A'];
  const scarves = ['#E8C8C3', '#D9A5A0', '#C6A15B', '#EADCC9', '#B98D5E', '#D8B7A8'];
  const bg = bgs[h % bgs.length];
  const gown = gowns[(h >> 3) % gowns.length];
  const sc = scarves[(h >> 6) % scarves.length];
  const v = (h >> 9) % 3;
  const deco = "<circle cx='300' cy='320' r='215' fill='" + bg[1] + "'/>" +
    "<path d='M60 700 Q300 560 540 700' fill='none' stroke='#C6A15B' stroke-opacity='.35' stroke-width='2'/>" +
    "<circle cx='" + (120 + (h >> 4) % 360) + "' cy='" + (140 + (h >> 7) % 200) + "' r='5' fill='#C6A15B' fill-opacity='.5'/>";
  let fig = '';
  if (v === 0) {
    fig = "<path d='M300 238 C238 262 214 344 206 462 C198 606 206 706 212 790 L388 790 C394 706 402 606 394 462 C386 344 362 262 300 238 Z' fill='" + gown + "'/>" +
      "<path d='M300 118 C256 118 234 158 238 202 C242 250 262 274 300 278 C338 274 358 250 362 202 C366 158 344 118 300 118 Z' fill='" + sc + "'/>" +
      "<path d='M238 202 C230 264 236 308 254 342 L346 342 C364 308 370 264 362 202 C352 254 330 278 300 278 C270 278 248 254 238 202 Z' fill='" + sc + "' opacity='.88'/>" +
      "<path d='M212 790 L388 790 L384 806 L216 806 Z' fill='" + gown + "' opacity='.7'/>";
  } else if (v === 1) {
    fig = "<path d='M-30 640 C150 560 236 400 300 236 C364 400 450 560 630 640 L630 800 L-30 800 Z' fill='" + gown + "' opacity='.92'/>" +
      "<path d='M300 236 C262 236 240 268 244 306 C248 348 268 368 300 372 C332 368 352 348 356 306 C360 268 338 236 300 236 Z' fill='" + sc + "'/>" +
      "<path d='M244 306 C210 380 220 470 268 540 C300 584 340 600 380 596 L372 540 C330 520 300 470 296 400 C294 364 288 330 276 312 Z' fill='" + sc + "' opacity='.85'/>";
  } else {
    fig = "<path d='M300 244 C246 266 224 342 218 452 C212 590 220 700 226 790 L374 790 C380 700 388 590 382 452 C376 342 354 266 300 244 Z' fill='" + gown + "'/>" +
      "<path d='M300 122 C260 122 240 158 244 198 C248 244 266 268 300 272 C334 268 352 244 356 198 C360 158 340 122 300 122 Z' fill='" + sc + "'/>" +
      "<path d='M352 168 C436 200 474 306 446 424 C436 472 408 504 386 524 L368 462 C402 386 404 286 342 224 Z' fill='" + sc + "' opacity='.9'/>" +
      "<path d='M244 198 C238 252 244 292 260 322 L340 322 C356 292 362 252 356 198 C346 246 328 268 300 268 C272 268 254 246 244 198 Z' fill='" + sc + "' opacity='.85'/>";
  }
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 800'>" +
    "<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'>" +
    "<stop offset='0' stop-color='" + bg[0] + "'/><stop offset='1' stop-color='" + bg[1] + "'/>" +
    "</linearGradient></defs><rect width='600' height='800' fill='url(#g)'/>" + deco + fig + "</svg>";
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

const CATEGORIES = [
  { id: 'hijab', name: 'Hijabs' },
  { id: 'abaya', name: 'Abayas' },
  { id: 'dress', name: 'Modest Dresses' },
  { id: 'accessory', name: 'Accessories' }
];

const PRODUCTS = [
  { id: 'p1', slug: 'silk-touch-chiffon-hijab', name: 'Silk Touch Chiffon Hijab', cat: 'hijab', price: 39, old: 0, rating: 4.9, reviews: 214, badge: 'Bestseller', colors: ['Ivory', 'Blush', 'Champagne'], fabric: 'Silk-touch chiffon', desc: 'A whisper-light chiffon with a soft pearl sheen that drapes beautifully and holds its shape all day without pins.', art: 'hijab-silk-ivory', featured: true, trend: true, collection: 'ivory-minimal', img: '' },
  { id: 'p2', slug: 'premium-jersey-hijab-blush', name: 'Premium Jersey Hijab', cat: 'hijab', price: 29, old: 0, rating: 4.8, reviews: 186, badge: '', colors: ['Blush', 'Mocha', 'Ivory'], fabric: 'Brushed premium jersey', desc: 'Stretchy, breathable and completely slip-free — the everyday hijab our stylists reach for first.', art: 'hijab-jersey-blush', featured: true, trend: false, collection: 'ivory-minimal', img: '' },
  { id: 'p3', slug: 'shimmer-chiffon-hijab-champagne', name: 'Shimmer Chiffon Hijab', cat: 'hijab', price: 45, old: 52, rating: 4.7, reviews: 92, badge: 'New', colors: ['Champagne', 'Pearl'], fabric: 'Lurex-threaded chiffon', desc: 'A fine champagne lurex thread catches the evening light — made for Eid dinners and wedding season.', art: 'hijab-shimmer-champagne', featured: false, trend: true, collection: 'evening-lustre', img: '' },
  { id: 'p4', slug: 'crinkle-cotton-hijab-sand', name: 'Crinkle Cotton Hijab', cat: 'hijab', price: 25, old: 0, rating: 4.6, reviews: 141, badge: '', colors: ['Sand', 'Ivory', 'Cocoa'], fabric: 'Crimped breathable cotton', desc: 'Beautifully textured crinkle cotton that stays put with a single wrap — ideal for warm climates.', art: 'hijab-crinkle-sand', featured: false, trend: false, collection: 'ivory-minimal', img: '' },
  { id: 'p5', slug: 'satin-edge-hijab-rosewood', name: 'Satin Edge Hijab', cat: 'hijab', price: 42, old: 0, rating: 4.8, reviews: 77, badge: '', colors: ['Rosewood', 'Champagne'], fabric: 'Matte weave, satin border', desc: 'A matte body with a hand-finished satin border that frames the face with a quiet lustre.', art: 'hijab-satin-rosewood', featured: false, trend: true, collection: 'evening-lustre', img: '' },
  { id: 'p6', slug: 'modal-breeze-hijab-mocha', name: 'Modal Breeze Hijab', cat: 'hijab', price: 35, old: 0, rating: 4.9, reviews: 163, badge: '', colors: ['Mocha', 'Ivory', 'Blush'], fabric: 'Tencel modal', desc: 'Featherweight modal with a fluid fall and a cool touch — our lightest hijab for long summer days.', art: 'hijab-modal-mocha', featured: true, trend: true, collection: 'spring-dawn', img: '' },
  { id: 'p7', slug: 'nour-open-abaya-espresso', name: 'Nour Open Abaya', cat: 'abaya', price: 189, old: 0, rating: 4.9, reviews: 128, badge: 'Bestseller', colors: ['Espresso', 'Ivory'], fabric: 'Flowy nida crepe', desc: 'A floor-sweeping open abaya with a concealed tie belt and tonal stitch — tailoring made effortless.', art: 'abaya-nour-espresso', featured: true, trend: false, collection: 'ramadan-elegance', img: '' },
  { id: 'p8', slug: 'layla-butterfly-abaya-champagne', name: 'Layla Butterfly Abaya', cat: 'abaya', price: 225, old: 0, rating: 4.8, reviews: 64, badge: 'New', colors: ['Champagne', 'Blush'], fabric: 'Double-layer chiffon', desc: 'Butterfly sleeves fall like wings in double-layer chiffon, lined to the elbow for graceful movement.', art: 'abaya-layla-champagne', featured: true, trend: true, collection: 'evening-lustre', img: '' },
  { id: 'p9', slug: 'aisha-everyday-abaya-charcoal', name: 'Aisha Everyday Abaya', cat: 'abaya', price: 139, old: 0, rating: 4.7, reviews: 203, badge: '', colors: ['Charcoal Brown', 'Sand'], fabric: 'Wrinkle-resistant nida', desc: 'The one you will live in: pockets, a hidden snap front and fabric that travels without a crease.', art: 'abaya-aisha-charcoal', featured: false, trend: false, collection: 'ivory-minimal', img: '' },
  { id: 'p10', slug: 'zahra-embellished-abaya-blush', name: 'Zahra Embellished Abaya', cat: 'abaya', price: 259, old: 289, rating: 5.0, reviews: 51, badge: 'Limited', colors: ['Blush', 'Champagne'], fabric: 'Hand-beaded crepe', desc: 'Hand-set pearl and bead work along the cuffs and placket — a collector piece for your most treasured evenings.', art: 'abaya-zahra-blush', featured: true, trend: true, collection: 'ramadan-elegance', img: '' },
  { id: 'p11', slug: 'riyadh-pleated-abaya-ivory', name: 'Riyadh Pleated Abaya', cat: 'abaya', price: 175, old: 0, rating: 4.6, reviews: 88, badge: '', colors: ['Ivory', 'Dune'], fabric: 'Sunray-pleated georgette', desc: 'Sunray pleats from waist to hem catch every step — pressed permanently into the georgette.', art: 'abaya-riyadh-ivory', featured: false, trend: true, collection: 'spring-dawn', img: '' },
  { id: 'p12', slug: 'noorah-kimono-abaya-taupe', name: 'Noorah Kimono Abaya', cat: 'abaya', price: 159, old: 0, rating: 4.7, reviews: 96, badge: '', colors: ['Taupe', 'Ivory'], fabric: 'Linen-blend weave', desc: 'A relaxed kimono cut in breathable linen blend — layer it over dresses from desk to dinner.', art: 'abaya-noorah-taupe', featured: false, trend: true, collection: 'spring-dawn', img: '' },
  { id: 'p13', slug: 'amira-maxi-dress-rose', name: 'Amira Maxi Dress', cat: 'dress', price: 119, old: 0, rating: 4.8, reviews: 112, badge: '', colors: ['Dusty Rose', 'Ivory'], fabric: 'Ribbed knit maxi', desc: 'A high-neck, long-sleeve ribbed maxi that skims without clinging — modesty with a modern line.', art: 'dress-amira-rose', featured: true, trend: false, collection: 'spring-dawn', img: '' },
  { id: 'p14', slug: 'salem-wrap-dress-olive', name: 'Salem Wrap Dress', cat: 'dress', price: 135, old: 0, rating: 4.7, reviews: 58, badge: 'New', colors: ['Olive Beige', 'Espresso'], fabric: 'Tencel twill', desc: 'A true wrap dress with a full-length hem and a self-tie waist — fluid, flattering, fully covered.', art: 'dress-salem-olive', featured: false, trend: true, collection: 'ivory-minimal', img: '' },
  { id: 'p15', slug: 'hana-pleated-midi-champagne', name: 'Hana Pleated Midi', cat: 'dress', price: 98, old: 0, rating: 4.6, reviews: 84, badge: '', colors: ['Champagne', 'Blush'], fabric: 'Pleated satin-touch', desc: 'Fine accordion pleats in a satin-touch midi with a detachable matching sash.', art: 'dress-hana-champagne', featured: false, trend: false, collection: 'evening-lustre', img: '' },
  { id: 'p16', slug: 'magnetic-hijab-pins-gold', name: 'Magnetic Hijab Pin Set', cat: 'accessory', price: 19, old: 0, rating: 4.9, reviews: 268, badge: 'Bestseller', colors: ['Champagne Gold'], fabric: 'Gold-plated brass', desc: 'Six strong magnetic pins that never pierce the fabric — presented in a velvet travel pouch.', art: 'acc-pins-gold', featured: true, trend: false, collection: 'ivory-minimal', img: '' },
  { id: 'p17', slug: 'silk-undercap-ivory', name: 'Silk Undercap', cat: 'accessory', price: 15, old: 0, rating: 4.8, reviews: 174, badge: '', colors: ['Ivory', 'Blush', 'Mocha'], fabric: 'Mulberry silk blend', desc: 'A breathable silk-blend undercap that protects hair and keeps every wrap smooth and secure.', art: 'acc-undercap-ivory', featured: false, trend: false, collection: 'ivory-minimal', img: '' },
  { id: 'p18', slug: 'ayla-tassel-scarf-dune', name: 'Ayla Tassel Scarf', cat: 'accessory', price: 27, old: 0, rating: 4.5, reviews: 66, badge: '', colors: ['Dune', 'Rosewood'], fabric: 'Hand-loomed cotton', desc: 'A hand-loomed scarf with weighted tassels — wear it as a wrap, a belt or a bag ribbon.', art: 'acc-ayla-dune', featured: false, trend: true, collection: 'spring-dawn', img: '' }
];

const COLLECTIONS = [
  { id: 'ramadan-elegance', name: 'Ramadan & Eid', season: 'Festive', desc: 'Deep espresso tones, hand-beaded detail and silk-touch layers for the holdest nights of the year.', art: 'col-ramadan' },
  { id: 'spring-dawn', name: 'Spring Dawn', season: 'Spring 2025', desc: 'Pleats, linen blends and petal blush — lightness you can move in from fajr walks to brunch.', art: 'col-spring' },
  { id: 'ivory-minimal', name: 'Everyday Ivory', season: 'Permanent', desc: 'Our permanent capsule: ivory, sand and mocha pieces designed to pair with everything you own.', art: 'col-ivory' },
  { id: 'evening-lustre', name: 'Evening Lustre', season: 'Occasion', desc: 'Champagne shimmer, satin borders and butterfly sleeves for weddings and walimah evenings.', art: 'col-evening' }
];

const HIJAB_STYLES = [
  { name: 'The Classic Wrap', occasion: 'Everyday', face: 'Suits all face shapes', desc: 'The foundation every hijabi learns first — balanced, secure and beautiful in any fabric.', steps: ['Place the scarf on your head with one side a hand-width longer.', 'Bring both ends under your chin and cross them over at the opposite side.', 'Drape the longer end over your shoulder and smooth the crown.', 'Pin once behind your ear with a magnetic pin — done in under a minute.'] },
  { name: 'Soft Side Drape', occasion: 'Everyday', face: 'Flatters round faces', desc: 'A loose, romantic drape that softens the jawline with vertical folds of fabric.', steps: ['Wrap the scarf once around the crown, leaving both ends long.', 'Take the longer end across your chest to the opposite shoulder.', 'Let it fall in a soft cascade rather than pinning it flat.', 'Loosen the fabric at the sides with two fingers for volume.'] },
  { name: 'Turban Tuck', occasion: 'Work', face: 'Highlights oval faces', desc: 'A clean, architectural line for the office — sharp with blazers and structured coats.', steps: ['Fold the scarf into a wide band and centre it at your crown.', 'Cross the ends at the nape and bring them back to the front.', 'Twist the ends together and tuck them neatly at the side.', 'Smooth the top with your palm for a sculpted finish.'] },
  { name: 'Layered Veil', occasion: 'Evening', face: 'Suits longer faces', desc: 'Two sheer layers create depth and movement — stunning with the Shimmer Chiffon.', steps: ['Start with a solid under-scarf wrapped snugly.', 'Drape a sheer chiffon layer over it, longer at the back.', 'Bring the sheer ends forward and pin them high on one side.', 'Fan the front layer gently so both layers show.'] },
  { name: 'Shawl Cascade', occasion: 'Evening', face: 'Flatters square faces', desc: 'An oversized shawl worn like couture — dramatic volume that frames the décolletage.', steps: ['Drape a large shawl over your head with one end much longer.', 'Pin the shorter end at your cheek.', 'Sweep the long end across and let it spill over the opposite arm.', 'Add a champagne pin where the fabric crosses.'] },
  { name: 'Khimar Straight Fall', occasion: 'Work', face: 'Suits all face shapes', desc: 'A one-piece straight fall that needs no pins — modest, minimal and effortless.', steps: ['Slip the khimar over your head, seam centred.', 'Bring both panels forward over the shoulders.', 'Check the fall is even on both sides in the mirror.', 'Secure invisibly at the chin with the inner band.'] }
];

const TUTORIALS = [
  { slug: 'everyday-wrap-90-seconds', title: 'The Everyday Wrap in 90 Seconds', level: 'Beginner', minutes: 2, art: 'tut-everyday', steps: ['Choose a jersey hijab — it grips without pins.', 'Place it slightly off-centre, one side longer.', 'Wrap once around and cross under the chin.', 'Take the long end over the opposite shoulder.', 'Pin once and pull a soft frame around your face.'] },
  { slug: 'silk-drape-evening', title: 'Silk Draping for Evening', level: 'Intermediate', minutes: 6, art: 'tut-silk', steps: ['Start with a silk undercap for grip.', 'Drape the satin-edge hijab high on the crown.', 'Cross the ends low, below the collarbone.', 'Twist once and bring both ends to one side.', 'Let the satin border catch the light — pin discreetly.'] },
  { slug: 'volume-crown-styling', title: 'Volume at the Crown', level: 'Beginner', minutes: 4, art: 'tut-volume', steps: ['Use a volumizing undercap, not cotton.', 'Loosely wrap the first layer, leaving air at the crown.', 'Add a second sheer layer from the back.', 'Pin above the ear, never at the top.', 'Tease the fabric forward with two fingers.'] },
  { slug: 'wide-face-balance', title: 'Balancing a Wider Face', level: 'Beginner', minutes: 3, art: 'tut-balance', steps: ['Choose matte fabrics over shiny ones.', 'Keep volume vertical, not at the cheeks.', 'Drape the ends low to elongate the line.', 'Avoid tight horizontal wraps at the jaw.', 'Finish with a side part at the forehead.'] },
  { slug: 'layering-winter-hijab', title: 'Winter Layering Without Bulk', level: 'Intermediate', minutes: 5, art: 'tut-winter', steps: ['Start with a thin wool undercap.', 'Wrap a fine merino hijab snugly.', 'Add an oversized shawl only at the neck.', 'Keep the crown smooth — volume goes below.', 'Match tonal browns for an editorial finish.'] },
  { slug: 'sport-active-hijab', title: 'The Secure Sport Wrap', level: 'Beginner', minutes: 3, art: 'tut-sport', steps: ['Braid or tuck hair into a low undercap.', 'Use a breathable crinkle hijab.', 'Cross twice at the nape for tension.', 'Tuck the ends into the collar.', 'Test with a jump — it should not shift.'] }
];

const LOOKS = [
  { title: 'Monday Meetings', vibe: 'Polished workwear', art: 'look-monday', cat: 'abaya', pieces: ['Aisha Everyday Abaya', 'Modal Breeze Hijab in Mocha', 'Magnetic Pin Set', 'Structured tote'] },
  { title: 'Eid Morning', vibe: 'Festive and soft', art: 'look-eid', cat: 'abaya', pieces: ['Zahra Embellished Abaya', 'Shimmer Chiffon Hijab', 'Silk Undercap', 'Champagne heels'] },
  { title: 'Spring Promenade', vibe: 'Light and airy', art: 'look-spring', cat: 'dress', pieces: ['Amira Maxi Dress', 'Crinkle Cotton Hijab in Sand', 'Ayla Tassel Scarf', 'Woven flats'] },
  { title: 'Walimah Evening', vibe: 'Quiet luxury', art: 'look-walimah', cat: 'abaya', pieces: ['Layla Butterfly Abaya', 'Satin Edge Hijab in Rosewood', 'Gold Pin Set', 'Clutch in espresso'] },
  { title: 'Campus Casual', vibe: 'Easy layers', art: 'look-campus', cat: 'hijab', pieces: ['Premium Jersey Hijab in Blush', 'Hana Pleated Midi', 'Noorah Kimono Abaya', 'White sneakers'] },
  { title: 'Travel Day', vibe: 'Comfort first', art: 'look-travel', cat: 'abaya', pieces: ['Nour Open Abaya', 'Jersey Hijab in Ivory', 'Silk Undercap', 'Slip-on loafers'] }
];

const POSTS = [
  { slug: 'five-hijab-styles-round-faces', title: '5 Hijab Styles That Flatter Round Faces', category: 'Styling', date: '2025-03-02', read: 5, art: 'post-round-faces', img: '', excerpt: 'Volume placement is everything. Our stylists share the wraps that lengthen and balance softer face shapes.', body: ['If you have a rounder face, the goal is never to hide it — it is to create gentle vertical lines that let your features lead.', 'Keep volume high at the crown and low at the jaw. A soft side drape with the ends falling past the collarbone elongates beautifully, while tight horizontal wraps at the cheeks do the opposite.', 'Fabric matters as much as technique. Matte jersey and crinkle cotton absorb light and read as structure, while glossy satins reflect it and add roundness.', 'Try the Classic Wrap with a low cross, the Soft Side Drape, and the Khimar Straight Fall — each takes under two minutes once practised.', 'Finally, resist over-pinning. Two magnetic pins are enough; tension should come from the wrap itself, not from grip.'] },
  { slug: 'art-of-layering-abayas', title: 'The Art of Layering: Abayas Between Seasons', category: 'Editorial', date: '2025-02-18', read: 6, art: 'post-layering', img: '', excerpt: 'Transitional weather asks for layers that breathe. Here is how our editors style the kimono abaya.', body: ['Between seasons, the kimono abaya earns its place as the hardest-working piece in your wardrobe.', 'Layer it over the Amira Maxi Dress for a tonal column, or belt the Nour Open Abaya over a pleated midi for structure.', 'The rule we follow: one fluid layer, one structured layer, never two of the same. Fluid over fluid disappears; structure over structure feels heavy.', 'Colour-wise, stay within a family — mocha over ivory, taupe over sand — and let one champagne accessory do the talking.', 'Photographed from the atelier this week: three looks, six pieces, eleven distinct outfits.'] },
  { slug: 'chiffon-vs-jersey-everyday-hijab', title: 'Chiffon vs Jersey: Choosing Your Everyday Hijab', category: 'Guides', date: '2025-02-04', read: 4, art: 'post-chiffon-jersey', img: '', excerpt: 'Both are beautiful — but they behave very differently. A honest comparison from 500 hours of wear.', body: ['Jersey stretches, grips and forgets. Chiffon floats, slips and remembers every pin.', 'For humid climates and long days, brushed premium jersey is unmatched: no undercap drama, no re-wrapping after wudu.', 'For occasion wear, silk-touch chiffon drapes in a way jersey simply cannot — those soft cascades over the shoulder are chiffon magic.', 'Our advice after five hundred hours of wear testing: own two of each. Ivory and mocha jersey for weekdays, champagne and blush chiffon for evenings.', 'Care is simple for both: cool hand wash, roll in a towel, hang dry. Never wring chiffon.'] },
  { slug: 'eid-capsule-wardrobe', title: 'An Eid Capsule Wardrobe: 8 Pieces, 15 Looks', category: 'Guides', date: '2025-01-21', read: 7, art: 'post-eid-capsule', img: '', excerpt: 'Pack light, dress rich. The exact eight pieces our stylists packed for a ten-day Eid trip.', body: ['The capsule begins with a palette: espresso, ivory, blush and champagne. Every piece must pair with at least three others.', 'The eight: Nour Open Abaya, Zahra Embellished Abaya, Amira Maxi Dress, Hana Pleated Midi, two hijabs (jersey and shimmer chiffon), a silk undercap and the gold pin set.', 'Morning prayers call for the jersey column; the walimah evening belongs to the beaded Zahra over champagne.', 'The trick is the third layer — the Ayla scarf worn as a belt, a wrap or a bag ribbon multiplies outfits without adding weight to your case.', 'Fifteen looks, one carry-on, zero repeats photographed side by side.'] },
  { slug: 'caring-for-silk-and-chiffon', title: 'Caring for Silk and Chiffon So They Last Decades', category: 'Care', date: '2025-01-07', read: 4, art: 'post-care-silk', img: '', excerpt: 'Hand wash, cool water, towel roll — and the one mistake that ruins a drape forever.', body: ['Fine fabric does not ask for much, only for consistency.', 'Cool water, a drop of pH-neutral soap, three minutes of gentle swishing — never scrub or twist.', 'The unforgivable mistake is wringing. Roll the piece in a clean towel, press, then hang from the short edge so gravity smooths the drape.', 'Iron chiffon on the lowest setting through a cotton cloth while barely damp, always on the reverse.', 'Store folded with acid-free tissue, never hung on thin straps that stretch the shoulder line.'] },
  { slug: 'modest-fashion-budget', title: 'Modest Fashion on a Budget: Where to Spend, Where to Save', category: 'Editorial', date: '2024-12-12', read: 5, art: 'post-budget', img: '', excerpt: 'Spend on the three pieces you wear weekly; save cleverly on everything else.', body: ['A modest wardrobe is built on ratios, not price tags.', 'Spend on what you wear more than twice a week: the everyday abaya, the jersey hijab in your best neutral, and proper undercaps that save every other piece.', 'Save on occasion wear by choosing one embellished hero piece per season instead of several mediocre ones — the Zahra earns its keep across a full wedding season.', 'Accessories are the cheapest way to reset a look: a champagne pin set transforms the same ivory hijab into evening territory.', 'Buy less, choose well, and let fabric quality — not logos — make the decision.'] }
];

function productBySlug(slug) {
  return PRODUCTS.find(function (p) { return p.slug === slug; }) || null;
}

const DATA = { categories: CATEGORIES, products: PRODUCTS, posts: POSTS };