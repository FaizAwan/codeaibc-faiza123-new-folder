/* ============================================================
   Maison Haya — Seed catalogue & original SVG artwork generator
   All imagery is generated in-house (SVG data URIs) in the brand
   palette. Replace the art() calls with licensed photography
   URLs when available — every <img> keeps its alt text.
   ============================================================ */

/** Build an elegant branded SVG illustration as a data URI. */
function art(type, c1, c2, c3){
  c1 = c1 || '#f3ece1'; c2 = c2 || '#dcc9ab'; c3 = c3 || '#8a6a45';
  const fig = {
    hijab:
      '<path d="M200 92 C132 92 108 168 116 244 C122 306 152 352 200 362 C248 352 278 306 284 244 C292 168 268 92 200 92 Z" fill="' + c3 + '" opacity="0.85"/>' +
      '<ellipse cx="200" cy="196" rx="40" ry="52" fill="' + c1 + '"/>' +
      '<path d="M158 258 C148 324 140 384 128 436 L272 436 C260 384 252 324 242 258 C230 292 170 292 158 258 Z" fill="' + c3 + '" opacity="0.65"/>',
    abaya:
      '<circle cx="200" cy="118" r="34" fill="' + c3 + '" opacity="0.85"/>' +
      '<path d="M200 158 C168 158 150 186 144 240 C134 330 126 420 116 500 L284 500 C274 420 266 330 256 240 C250 186 232 158 200 158 Z" fill="' + c3 + '" opacity="0.85"/>' +
      '<path d="M200 158 L200 500" stroke="' + c1 + '" stroke-width="2" opacity="0.35"/>',
    outfit:
      '<circle cx="200" cy="108" r="30" fill="' + c3 + '" opacity="0.85"/>' +
      '<path d="M200 142 C172 142 156 170 152 218 C146 300 140 400 132 500 L268 500 C260 400 254 300 248 218 C244 170 228 142 200 142 Z" fill="' + c3 + '" opacity="0.8"/>' +
      '<path d="M152 300 C190 322 210 322 248 300 L252 362 C210 384 190 384 148 362 Z" fill="' + c2 + '" opacity="0.9"/>',
    tutorial:
      '<path d="M120 200 C160 140 240 140 280 200 C302 242 280 282 240 282 C272 302 292 342 270 382 C240 432 160 432 130 382 C110 342 130 302 160 282 C120 282 100 242 120 200 Z" fill="none" stroke="' + c3 + '" stroke-width="10" opacity="0.7" stroke-linecap="round"/>' +
      '<circle cx="200" cy="290" r="26" fill="' + c3 + '" opacity="0.5"/>',
    post:
      '<path d="M110 500 V232 A90 90 0 0 1 290 232 V500 Z" fill="' + c3 + '" opacity="0.18"/>' +
      '<circle cx="200" cy="204" r="40" fill="' + c3 + '" opacity="0.5"/>' +
      '<path d="M142 500 C152 384 162 304 200 246 C238 304 248 384 258 500" fill="none" stroke="' + c3 + '" stroke-width="6" opacity="0.6"/>',
    collection:
      '<path d="M84 500 V248 A116 116 0 0 1 316 248 V500 Z" fill="' + c3 + '" opacity="0.16"/>' +
      '<path d="M140 500 C150 380 165 300 200 250 C235 300 250 380 260 500" fill="none" stroke="' + c3 + '" stroke-width="7" opacity="0.55"/>' +
      '<circle cx="200" cy="212" r="34" fill="' + c3 + '" opacity="0.45"/>'
  };
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/>' +
    '</linearGradient></defs>' +
    '<rect width="400" height="500" fill="url(#g)"/>' +
    '<path d="M70 500 V240 A130 130 0 0 1 330 240 V500 Z" fill="rgba(255,255,255,0.35)"/>' +
    (fig[type] || fig.hijab) +
    '<circle cx="332" cy="86" r="32" fill="none" stroke="' + c3 + '" stroke-width="1.5" opacity="0.55"/>' +
    '</svg>';
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

const DATA = {
  categories: [
    { id: 'hijabs', name: 'Hijabs' },
    { id: 'abayas', name: 'Abayas' },
    { id: 'sets', name: 'Modest Sets' },
    { id: 'accessories', name: 'Accessories' }
  ],

  products: [
    { id:'p01', slug:'cloud-chiffon-hijab', name:'Cloud Chiffon Hijab', cat:'hijabs', price:28, old:0, rating:4.8, reviews:214, badge:'Bestseller', colors:['Ivory','Blush','Champagne'], stock:24, featured:true, trend:true, art:'hijab', c1:'#f5efe6', c2:'#dcc9ab', desc:'Feather-light premium chiffon with a soft matte finish that drapes beautifully and stays put all day without pins.' },
    { id:'p02', slug:'silk-route-satin-hijab', name:'Silk Route Satin Hijab', cat:'hijabs', price:46, old:58, rating:4.9, reviews:167, badge:'New', colors:['Champagne','Pearl','Cocoa'], stock:15, featured:true, trend:false, art:'hijab', c1:'#f6e7e2', c2:'#d9c6a5', desc:'Lustrous satin-woven silk blend with a fluid, luminous drape — our most requested evening hijab.' },
    { id:'p03', slug:'everyday-jersey-wrap', name:'Everyday Jersey Wrap', cat:'hijabs', price:32, old:0, rating:4.7, reviews:342, badge:'', colors:['Sand','Mocha','Sage'], stock:40, featured:false, trend:true, art:'hijab', c1:'#efe6d8', c2:'#c9b394', desc:'Stretch cotton-modal jersey with gentle grip — the effortless everyday wrap that needs no undercap.' },
    { id:'p04', slug:'champagne-shimmer-chiffon', name:'Champagne Shimmer Chiffon', cat:'hijabs', price:38, old:0, rating:4.6, reviews:98, badge:'', colors:['Champagne','Rose','Ivory'], stock:22, featured:false, trend:true, art:'hijab', c1:'#f3ecdf', c2:'#d9c6a5', desc:'A whisper of gold thread woven through airy chiffon for quiet evening shimmer.' },
    { id:'p05', slug:'blush-crinkle-georgette', name:'Blush Crinkle Georgette', cat:'hijabs', price:30, old:0, rating:4.5, reviews:76, badge:'', colors:['Blush','Dusty Rose','Cream'], stock:28, featured:false, trend:false, art:'hijab', c1:'#f6e7e2', c2:'#e8c8c0', desc:'Textured crinkle georgette with beautiful volume and a romantic blush tone.' },
    { id:'p06', slug:'ivory-modal-essential', name:'Ivory Modal Essential', cat:'hijabs', price:34, old:0, rating:4.8, reviews:189, badge:'', colors:['Ivory','Oat','Stone'], stock:31, featured:true, trend:false, art:'hijab', c1:'#faf6ef', c2:'#e4d8c6', desc:'Breathable modal in our signature ivory — the essential neutral every wardrobe is built on.' },
    { id:'p07', slug:'desert-dune-chiffon', name:'Desert Dune Premium Chiffon', cat:'hijabs', price:29, old:0, rating:4.4, reviews:64, badge:'', colors:['Dune','Camel','Sand'], stock:26, featured:false, trend:false, art:'hijab', c1:'#f0e7d6', c2:'#cbb391', desc:'Warm desert tones in breezy premium chiffon, perfect for sunlit days.' },
    { id:'p08', slug:'nour-open-abaya', name:'Nour Open Abaya', cat:'abayas', price:189, old:0, rating:4.9, reviews:132, badge:'New', colors:['Ivory','Champagne','Brown'], stock:12, featured:true, trend:true, art:'abaya', c1:'#f3ece1', c2:'#c9ad83', desc:'A flowing open-front abaya in fluid nida crepe with tonal champagne trim and side slits.' },
    { id:'p09', slug:'zahra-embellished-abaya', name:'Zahra Embellished Abaya', cat:'abayas', price:245, old:0, rating:5.0, reviews:87, badge:'Limited', colors:['Noir','Bronze'], stock:6, featured:true, trend:true, art:'abaya', c1:'#e9dcc7', c2:'#5c4433', desc:'Hand-finished cuff and hem embellishment on heavyweight nida — a true occasion piece.' },
    { id:'p10', slug:'layla-belted-abaya', name:'Layla Belted Abaya', cat:'abayas', price:165, old:198, rating:4.7, reviews:113, badge:'Sale', colors:['Taupe','Mocha','Ivory'], stock:18, featured:false, trend:false, art:'abaya', c1:'#efe6d8', c2:'#a98d68', desc:'A defined silhouette with a matching fabric belt and pleated skirt detail.' },
    { id:'p11', slug:'amira-butterfly-abaya', name:'Amira Butterfly Abaya', cat:'abayas', price:210, old:0, rating:4.8, reviews:95, badge:'', colors:['Blush','Champagne'], stock:9, featured:false, trend:true, art:'abaya', c1:'#f6e7e2', c2:'#d9b3a8', desc:'Dramatic butterfly sleeves in soft-flow crepe that catch the light with every step.' },
    { id:'p12', slug:'noor-everyday-abaya', name:'Noor Everyday Abaya', cat:'abayas', price:139, old:0, rating:4.6, reviews:204, badge:'', colors:['Sand','Grey','Brown'], stock:25, featured:true, trend:false, art:'abaya', c1:'#f0e7d6', c2:'#b99f7d', desc:'Our comfortable closed abaya with hidden pockets — cut for school runs and workdays alike.' },
    { id:'p13', slug:'rania-kaftan-abaya', name:'Rania Kaftan Abaya', cat:'abayas', price:198, old:0, rating:4.7, reviews:71, badge:'', colors:['Ivory','Sage','Rose'], stock:11, featured:false, trend:false, art:'abaya', c1:'#f5efe6', c2:'#cdb592', desc:'A relaxed kaftan cut with delicate gold-thread embroidery along the placket.' },
    { id:'p14', slug:'serenity-two-piece-set', name:'Serenity Two-Piece Set', cat:'sets', price:118, old:0, rating:4.8, reviews:88, badge:'', colors:['Ivory','Blush'], stock:16, featured:true, trend:false, art:'outfit', c1:'#faf6ef', c2:'#e4cfc6', desc:'A matching flowing top and wide-leg trouser set in breathable premium linen blend.' },
    { id:'p15', slug:'haya-modest-coord-set', name:'Haya Modest Co-ord Set', cat:'sets', price:96, old:120, rating:4.5, reviews:59, badge:'Sale', colors:['Camel','Olive'], stock:20, featured:false, trend:true, art:'outfit', c1:'#f0e7d6', c2:'#c2a37c', desc:'A relaxed co-ord with a longline shirt and matching palazzo — polished with zero effort.' },
    { id:'p16', slug:'peace-linen-set', name:'Peace Linen Set', cat:'sets', price:104, old:0, rating:4.6, reviews:47, badge:'', colors:['Oat','Stone','Sage'], stock:14, featured:false, trend:false, art:'outfit', c1:'#f3ecdf', c2:'#d3c3a6', desc:'Garment-washed linen that softens with every wear, in calm earthy tones.' },
    { id:'p17', slug:'gold-thread-hijab-pins', name:'Gold Thread Hijab Pins (Set of 6)', cat:'accessories', price:19, old:0, rating:4.7, reviews:231, badge:'Bestseller', colors:['Gold'], stock:60, featured:false, trend:false, art:'tutorial', c1:'#f3ecdf', c2:'#d9c6a5', desc:'Six finely crafted pins with a soft-gold finish that never snag delicate fabrics.' },
    { id:'p18', slug:'underscarf-cap', name:'Underscarf Cap', cat:'accessories', price:16, old:0, rating:4.5, reviews:156, badge:'', colors:['Ivory','Noir','Blush'], stock:48, featured:false, trend:false, art:'tutorial', c1:'#faf6ef', c2:'#e0d2bd', desc:'A seamless breathable cap that keeps everything smooth and secure underneath.' }
  ],

  collections: [
    { id:'c1', name:'Ramadan Radiance', season:'Spring', desc:'Luminous layers and champagne shimmer made for blessed evenings.', art:'collection', c1:'#f3ecdf', c2:'#d9c6a5' },
    { id:'c2', name:'Summer Breeze', season:'Summer', desc:'Weightless chiffons and breathable linens in sun-washed neutrals.', art:'collection', c1:'#faf6ef', c2:'#e4d8c6' },
    { id:'c3', name:'Autumn Atelier', season:'Autumn', desc:'Warm dunes, camel and cocoa — tailoring with a quiet richness.', art:'collection', c1:'#efe6d8', c2:'#b99f7d' },
    { id:'c4', name:'Bridal Blanc', season:'All Year', desc:'Ivory-on-ivory occasion dressing for the most treasured days.', art:'collection', c1:'#f6e7e2', c2:'#e8c8c0' }
  ],

  styles: [
    { id:'s1', name:'The Classic Wrap', level:'Beginner', faces:'All face shapes', art:'hijab', c1:'#f5efe6', c2:'#dcc9ab', desc:'The timeless everyday wrap: smooth over the crown, pinned softly under the chin, draped evenly over the shoulders.' },
    { id:'s2', name:'The Loose Drape', level:'Beginner', faces:'Round, Oval', art:'hijab', c1:'#f6e7e2', c2:'#d9c6a5', desc:'An unfussy, modern drape left open at the sides for an elongated, effortless silhouette.' },
    { id:'s3', name:'The Turban', level:'Intermediate', faces:'Oval, Heart', art:'tutorial', c1:'#f3ecdf', c2:'#cbb391', desc:'A sculptural twist at the crown with clean lines — bold, editorial and beautiful with statement earrings.' },
    { id:'s4', name:'The Layered Shawl', level:'Intermediate', faces:'Square, Round', art:'hijab', c1:'#f0e7d6', c2:'#b99f7d', desc:'Two complementary layers add soft volume around the shoulders — perfect for wider face shapes.' },
    { id:'s5', name:'The Side Knot', level:'Beginner', faces:'Oval, Heart', art:'hijab', c1:'#faf6ef', c2:'#e0d2bd', desc:'A low side knot keeps the drape secure through long days while adding gentle asymmetry.' },
    { id:'s6', name:'The Pleated Crown', level:'Advanced', faces:'All face shapes', art:'post', c1:'#f6e7e2', c2:'#e8c8c0', desc:'Fine pleats fanned across the crown for formal occasions — our most requested bridal style.' }
  ],

  tutorials: [
    { id:'t1', title:'The Classic Wrap in 4 Steps', level:'Beginner', mins:3, art:'tutorial', c1:'#f5efe6', c2:'#dcc9ab', steps:['Place the midpoint of your hijab on top of your head with one side longer.','Wrap the longer side under your chin and up over the opposite ear.','Take it around the back of your head and over the crown, covering the edge.','Pin discreetly at your cheek and let the remaining fabric drape over your shoulder.'] },
    { id:'t2', title:'Effortless Loose Drape', level:'Beginner', mins:2, art:'hijab', c1:'#f6e7e2', c2:'#d9c6a5', steps:['Position the hijab with both sides fairly even.','Pin once under your chin — keep it relaxed, not tight.','Bring both sides back and over the opposite shoulders.','Leave the ends open in front for the elongated drape.'] },
    { id:'t3', title:'The Sculptural Turban', level:'Intermediate', mins:5, art:'tutorial', c1:'#f3ecdf', c2:'#cbb391', steps:['Start with an underscarf cap for a smooth base.','Cross the hijab at your nape and bring both ends to the crown.','Twist the two ends around each other once.','Tuck the tails in and smooth the sides — add a pin if needed.'] },
    { id:'t4', title:'Layered Volume Shawl', level:'Intermediate', mins:6, art:'hijab', c1:'#f0e7d6', c2:'#b99f7d', steps:['Wear a fitted base layer in a matching tone.','Drape the first shal loosely and pin at the cheek.','Add the second, lighter shawl slightly offset.','Fan the top layer across the crown for soft volume.'] },
    { id:'t5', title:'The Secure Side Knot', level:'Beginner', mins:3, art:'hijab', c1:'#faf6ef', c2:'#e0d2bd', steps:['Wrap the hijab fully around your head once.','Gather both ends on one side at ear level.','Knot once, then tie a soft bow or tuck the tails.','Adjust the crown for gentle height and you are done.'] },
    { id:'t6', title:'The Formal Pleated Crown', level:'Advanced', mins:9, art:'post', c1:'#f6e7e2', c2:'#e8c8c0', steps:['Create 2 cm pleats along one edge of a stiff satin hijab.','Pin the first pleat above your ear, fanning toward the crown.','Continue pinning each pleat in a sunburst pattern.','Cross the remaining fabric at the nape and drape over one shoulder.'] }
  ],

  outfits: [
    { id:'o1', title:'Brunch With Friends', occasion:'Weekend', art:'outfit', c1:'#faf6ef', c2:'#e4cfc6', items:['p03','p14','p17'] },
    { id:'o2', title:'Office Modest Chic', occasion:'Work', art:'outfit', c1:'#f3ecdf', c2:'#d3c3a6', items:['p06','p15','p18'] },
    { id:'o3', title:'Evening Occasion', occasion:'Events', art:'outfit', c1:'#f6e7e2', c2:'#d9c6a5', items:['p02','p09','p17'] },
    { id:'o4', title:'Travel Day Comfort', occasion:'Travel', art:'outfit', c1:'#f0e7d6', c2:'#b99f7d', items:['p03','p12','p18'] },
    { id:'o5', title:'University Everyday', occasion:'Study', art:'outfit', c1:'#f5efe6', c2:'#cdb592', items:['p01','p16','p17'] },
    { id:'o6', title:'Winter Layers', occasion:'Seasonal', art:'outfit', c1:'#efe6d8', c2:'#a98d68', items:['p05','p10','p18'] }
  ],

  posts: [
    { id:'b1', slug:'five-ways-to-wrap-chiffon', title:'Five Ways to Wrap a Chiffon Hijab This Season', cat:'Styling', date:'2025-11-02', read:5, art:'hijab', c1:'#f5efe6', c2:'#dcc9ab', excerpt:'One airy chiffon, five completely different moods — our stylists share their favourite wraps of the season.', body:['Chiffon is the hardest-working fabric in any modest wardrobe: light enough for long days, elegant enough for evenings. The secret is in the wrap.','Start with the classic smooth wrap for workdays, then move to the loose drape when you want something softer. For occasions, try the pleated crown over a fitted underscarf.','Our favourite trick this season: warm your chiffon between your palms for a few seconds before draping — it relaxes the fibres and the fabric falls beautifully.','Whichever wrap you choose, finish with a whisper of our gold-thread pins at the cheek. Understated, always.'] },
    { id:'b2', slug:'quiet-luxury-of-modest-fashion', title:'The Quiet Luxury of Modest Fashion', cat:'Editorial', date:'2025-10-18', read:6, art:'post', c1:'#f3ecdf', c2:'#cbb391', excerpt:'Luxury is not loudness. On drape, restraint and why modest dressing is the truest form of quiet luxury.', body:['Quiet luxury is usually described in suits and logos removed. But modest fashion has practised it for centuries — coverage itself is restraint, and restraint is elegance.','A single ivory abaya in fluid nida crepe says more than a wardrobe of noise. The eye reads line, drape and proportion long before it reads brand.','This is why we design in a tight palette: ivory, beige, blush, champagne, brown. Colour becomes an accent, never a shout.','Invest in fabric first. A thirty-dollar chiffon that drapes like silk will outlast a hundred-dollar piece that fights you every morning.'] },
    { id:'b3', slug:'abaya-fabrics-explained', title:'Abaya Fabrics Explained: Nida, Crepe and Silk', cat:'Guide', date:'2025-09-30', read:7, art:'abaya', c1:'#f0e7d6', c2:'#b99f7d', excerpt:'The three fabrics every abaya lover should know — how they move, breathe and age.', body:['Nida crepe is the modern standard: matte, fluid and wonderfully resistant to creasing. It is what we cut most of our abayas from.','Korean crepe is slightly heavier with a beautiful fall — ideal for belted silhouettes that need structure.','Silk blends sit at the top of the pyramid: luminous, breathable and best reserved for occasion pieces. Dry clean, always.','Care tip for all three: wash cool, hang dry, and steam rather than iron. Your abaya will look new for years.'] },
    { id:'b4', slug:'capsule-modest-wardrobe', title:'Building a Capsule Modest Wardrobe', cat:'Guide', date:'2025-09-12', read:8, art:'outfit', c1:'#faf6ef', c2:'#e0d2bd', excerpt:'Twelve pieces, thirty outfits. A practical capsule built entirely in our signature neutrals.', body:['A capsule wardrobe is not about owning less — it is about every piece earning its place.','Begin with foundations: two everyday jersey wraps, one ivory modal, one champagne shimmer for evenings.','Add one open abaya, one belted abaya and one two-piece set. That is already fifteen combinations.','Finish with accessories that multiply outfits: a quality underscarf, gold-thread pins and one statement shawl. Done.'] },
    { id:'b5', slug:'hijab-friendly-workout-outfits', title:'Hijab-Friendly Workout Outfits That Work', cat:'Styling', date:'2025-08-25', read:5, art:'tutorial', c1:'#f6e7e2', c2:'#d9b3a8', excerpt:'Breathable, secure and genuinely sporty — activewear that respects your coverage and your training.', body:['The biggest mistake in modest activewear is treating it as regular clothing plus a hijab. Movement demands different engineering.','Choose a lightweight sport jersey wrap — it wicks and stays put through a full session.','High-neck, longline tops with tapered sleeves keep coverage without catching on equipment.','And always, always train in a seamless underscarf cap. It changes everything.'] },
    { id:'b6', slug:'colour-stories-dressing-in-neutrals', title:'Colour Stories: Dressing in Neutrals', cat:'Editorial', date:'2025-08-05', read:4, art:'collection', c1:'#efe6d8', c2:'#cdb592', excerpt:'Ivory on beige on champagne: how to layer tone-on-tone without disappearing.', body:['Tone-on-tone dressing works because the eye reads texture before colour. Crinkle against satin, matte against shimmer.','Keep at least two tones of difference between layers — ivory against camel, blush against champagne.','One metallic accent is enough. Our gold-thread pins or a champagne shimmer hijab carry an entire neutral look.','Neutrals are not the absence of colour. They are the presence of every colour, quietly.'] }
  ]
};

/** Look up a product by slug. */
function productBySlug(slug){
  return DATA.products.find(function(p){ return p.slug === slug; }) || null;
}