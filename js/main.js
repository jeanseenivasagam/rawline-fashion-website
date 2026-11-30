/* RAWLINE — page interactions (no dependencies) */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     1. Image placeholders
     A missing file turns its .media box into a labelled placeholder
     (filename · ratio · size from data-label). Optional images
     (data-optional, e.g. the hero cutout) are simply hidden.
     ------------------------------------------------------------------ */
  // data-fallback="other.jpg": try that file before giving up (used by the hero).
  // data-remove-missing: drop the whole .media box instead of showing a placeholder
  // (used for optional product-gallery angles).
  const bindMedia = (root = document) => {
    $$('img', root).forEach((img) => {
      if (img.dataset.bound) return;
      img.dataset.bound = '1';
      const box = img.hasAttribute('data-optional') ? img : img.closest('.media');
      if (!box) return;
      const fail = () => {
        if (img.dataset.fallback && !img.dataset.fellBack) {
          img.dataset.fellBack = '1';
          if (img.dataset.fallbackAlt) img.alt = img.dataset.fallbackAlt;
          img.src = img.dataset.fallback;
          return;
        }
        if (img.hasAttribute('data-remove-missing')) {
          box.dispatchEvent(new CustomEvent('media:removed', { bubbles: true }));
          box.remove();
          return;
        }
        box.classList.add('is-missing');
      };
      const ok = () => box.classList.remove('is-missing');
      img.addEventListener('error', fail);
      img.addEventListener('load', ok);
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
    });
  };
  bindMedia();

  /* ------------------------------------------------------------------
     2. Mobile navigation
     ------------------------------------------------------------------ */
  const nav = $('.nav');
  const toggle = $('.nav__toggle');
  if (nav && toggle) {
    const setMenu = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      $('use', toggle).setAttribute('href', open ? '#i-close' : '#i-menu');
    };
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    $$('.nav__links a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  }

  // Inner pages: add a hairline under the sticky header once the page scrolls
  const siteHeader = $('.site-header');
  if (siteHeader) {
    const onScroll = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------
     3. Toast + bag counter
     ------------------------------------------------------------------ */
  const toast = $('.toast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2200);
  };

  // The bag persists across pages in localStorage (per browser). If storage is
  // blocked it still works for the current page.
  const BAG_KEY = 'rawline-bag';
  const readBag = () => { try { return JSON.parse(localStorage.getItem(BAG_KEY)) || []; } catch { return []; } };
  let bag = readBag();
  const bagBtn = $('.bag-btn');
  const bagCount = $('.bag-count');
  const renderBag = () => {
    const n = bag.reduce((sum, item) => sum + (item.qty || 1), 0);
    if (bagCount) { bagCount.hidden = false; bagCount.textContent = n; }
    bagBtn?.setAttribute('aria-label', `Bag, ${n} item${n === 1 ? '' : 's'}`);
    if (bagCount && n) { bagCount.classList.remove('is-bump'); void bagCount.offsetWidth; bagCount.classList.add('is-bump'); }
  };
  const addToBag = (item) => {
    bag.push({ ...item, qty: 1 });
    try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch { /* storage unavailable */ }
    renderBag();
    showToast(`${item.name}${item.size ? ` (${item.size})` : ''} added to bag`);
  };
  renderBag();
  if (bagCount) bagCount.classList.remove('is-bump');

  // Quick-add buttons on product cards (works for cards rendered later too)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.product__add');
    if (!btn) return;
    const card = btn.closest('.product');
    addToBag({ id: card?.dataset.id || null, name: $('h3', card)?.textContent.trim() ?? 'Item' });
  });

  /* ------------------------------------------------------------------
     4. Curved 3D carousel ("Upgrade Your Wardrobe")
     Each slide's offset from the centre drives translate + rotateY,
     so the strip bends like the inside of a cylinder.
     ------------------------------------------------------------------ */
  const curve = $('.curve');
  if (curve) {
    const stage = $('.curve__stage', curve);
    const slides = $$('.curve__slide', curve);
    const dotsWrap = $('.curve__dots', curve);
    const N = slides.length;
    let pos = 0;          // current (animated) position
    let target = 0;       // where we're easing to
    let cardW = slides[0].offsetWidth;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startPos = 0;
    let paused = false;
    let visible = true;
    let autoTimer;

    const wrap = (o) => ((o + N / 2) % N + N) % N - N / 2;

    const dots = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', `Slide ${i + 1}`);
      b.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(b);
      return b;
    });

    const goTo = (i) => { target = pos + wrap(i - pos); };

    const render = () => {
      const spacing = cardW * 1.12;
      slides.forEach((s, i) => {
        const o = wrap(i - pos);
        const a = Math.abs(o);
        const x = o * spacing * (1 + a * 0.05);
        const z = Math.min(a, 4) * cardW * 0.22;
        const ry = Math.max(-55, Math.min(55, -o * 13));
        s.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${ry}deg)`;
        s.style.opacity = a > 3.4 ? Math.max(0, 1 - (a - 3.4) * 1.6) : 1;
        s.style.visibility = a > 4.1 ? 'hidden' : 'visible';
      });
      const active = ((Math.round(pos) % N) + N) % N;
      dots.forEach((d, i) => d.setAttribute('aria-selected', String(i === active)));
    };

    const tick = () => {
      if (!dragging) pos += (target - pos) * 0.085;
      if (Math.abs(target - pos) < 0.0005) pos = target;
      render();
      requestAnimationFrame(tick);
    };

    const startAuto = () => {
      if (reduceMotion) return;
      clearInterval(autoTimer);
      autoTimer = setInterval(() => { if (!paused && visible && !dragging) target += 1; }, 3200);
    };

    stage.addEventListener('pointerdown', (e) => {
      dragging = true; moved = false;
      startX = e.clientX; startPos = pos;
      stage.setPointerCapture(e.pointerId);
      stage.classList.add('is-dragging');
    });
    stage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      pos = startPos - dx / (cardW * 1.12);
      target = pos;
    });
    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      target = Math.round(pos);
      stage.classList.remove('is-dragging');
      // a tap (no drag) on a side card brings it to the centre
      if (!moved && e.type === 'pointerup') {
        const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest('.curve__slide');
        if (hit) goTo(slides.indexOf(hit));
      }
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    curve.addEventListener('mouseenter', () => { paused = true; });
    curve.addEventListener('mouseleave', () => { paused = false; });
    curve.addEventListener('focusin', () => { paused = true; });
    curve.addEventListener('focusout', () => { paused = false; });
    curve.tabIndex = 0;
    curve.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { target = Math.round(target) + 1; e.preventDefault(); }
      if (e.key === 'ArrowLeft') { target = Math.round(target) - 1; e.preventDefault(); }
    });

    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(curve);
    window.addEventListener('resize', () => { cardW = slides[0].offsetWidth; });

    render();
    requestAnimationFrame(tick);
    startAuto();
  }

  /* ------------------------------------------------------------------
     5. Testimonials
     ------------------------------------------------------------------ */
  const quotes = $$('.quote');
  let q = 0;
  const showQuote = (i) => {
    quotes[q].classList.remove('is-active');
    q = (i + quotes.length) % quotes.length;
    quotes[q].classList.add('is-active');
  };
  $('[data-quote="prev"]')?.addEventListener('click', () => showQuote(q - 1));
  $('[data-quote="next"]')?.addEventListener('click', () => showQuote(q + 1));

  /* ------------------------------------------------------------------
     6. Newsletter
     ------------------------------------------------------------------ */
  const form = $('.news__form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('input', form);
    const msg = $('.news__msg');
    if (!input.checkValidity() || !input.value.trim()) {
      msg.textContent = 'Please enter a valid email address.';
      input.focus();
      return;
    }
    // TODO: send input.value to your email provider here.
    msg.textContent = "You're in. Watch your inbox for the next drop.";
    form.reset();
  });

  /* 7. (The footer image is a static still: no click handler by design.) */

  /* ------------------------------------------------------------------
     7b. STOREFRONT — catalogue data + shop / new / collections / product
     Product data lives here so every page renders the same cards.
     Images reuse the generated assets. Optional extra gallery angles
     live in assets/products/<id>-2.jpg and <id>-3.jpg.
     ------------------------------------------------------------------ */
  const CATS = { hoodies: 'Hoodies & Sweats', tees: 'Shirts & Tees', bottoms: 'Bottoms', accessories: 'Accessories' };
  // 'sale' shows the real markdown, e.g. "13% off", worked out from price and was.
  const BADGES = { new: ['New', ''], hot: ['Selling fast', 'badge--hot'], sale: ['Sale', 'badge--dark'], best: ['Best seller', 'badge--lilac'] };
  const badgeFor = (p) => {
    const [label, cls] = BADGES[p.badge] || [];
    if (p.badge === 'sale' && p.was) return [`${Math.round((1 - p.price / p.was) * 100)}% off`, cls];
    return [label, cls];
  };

  // Care copy shared by fabric family
  const CARE = {
    fleece: 'Wash at 30°C, inside out, with similar colours. Garment-dyed pieces can release a little colour in the first two washes. Dry flat or on a hanger. The tumble dryer shrinks the rib cuffs.',
    jersey: 'Wash at 30°C, inside out, with similar colours. Hang to dry. Pre-shrunk, so expect less than 3% movement in length after the first wash.',
    print: 'Wash at 30°C, inside out. Hang to dry. Don\'t iron directly over the print.',
    bottoms: 'Wash at 30°C, inside out, with snaps and zips closed. Hang to dry. Skip the tumble dryer, which takes length off the leg.',
  };

  // P(id, name, category, price, was, badge, image, date added, drop, card line, extra)
  // extra: about (product page copy), fabric, fit, care
  const P = (id, name, cat, price, was, badge, img, added, drop, desc, extra = {}) =>
    ({ id, name, cat, price, was, badge, img: `assets/${img}.jpg`, added, drop, desc, angles: cat !== 'accessories', ...extra });
  const PRODUCTS = [
    P('urban-street-hoodie', '420 Hoodie — Heather Grey', 'hoodies', 98, null, 'new', 'arrivals-01', '2026-11-20', 'essentials',
      '420gsm brushed fleece, garment-dyed. Our heaviest hoodie.', {
      about: 'Our heaviest hoodie, and the one we get asked about most. The hood is double-layered with no drawcords, so it sits up on its own, and the kangaroo pocket is bar-tacked at both ends so it won\'t tear away from the body.',
      fabric: '420gsm loopback cotton fleece, brushed on the inside. 100% cotton body; the cuffs and hem are a 95/5 cotton-elastane rib so they spring back. Garment-dyed after sewing, which gives the marl its slightly uneven, worn-in tone.',
      fit: 'Oversized, with a dropped shoulder and a longer body. A size M measures 124 cm around the chest. Model is 185 cm (6\'1") and wears L. Between sizes, or want it closer to the body? Size down.',
      care: CARE.fleece }),
    P('heavyweight-boxy-tee', 'Boxy Tee — Stone', 'tees', 42, null, 'best', 'arrivals-02', '2026-11-18', 'essentials',
      'Dense 240gsm jersey with a collar that stays flat.', {
      about: 'The tee we wear most ourselves. It\'s cut short and wide, with a thick ribbed collar that lies flat and doesn\'t ripple after a summer of washing.',
      fabric: '240gsm combed cotton jersey, compact-knitted so the surface stays smooth. 2.5 cm 2×2 rib collar, side seams and a twin-needle hem.',
      fit: 'Boxy and slightly short; the hem sits at the top of the hip. Shoulder seam drops about 5 cm. Model is 183 cm (6\'0") and wears M. True to size.',
      care: CARE.jersey }),
    P('utility-cargo-pants', 'Ripstop Cargo — Black', 'bottoms', 98, null, 'new', 'arrivals-03', '2026-11-22', 'streets',
      'Cotton ripstop, six pockets, tapered from the knee.', {
      about: 'Six pockets, a gusseted crotch and a leg that tapers from the knee. The cargo pockets sit just below your hand, where you can actually use them, and the flaps close with matte snaps that don\'t rattle.',
      fabric: '280gsm cotton ripstop. Bar-tacks on every pocket corner, double-stitched belt loops, YKK zip fly and matte black hardware throughout.',
      fit: 'Mid rise, relaxed through the seat and thigh, tapered below the knee. 30" inseam on every size, so they stack slightly over a sneaker. M fits a 31–32" waist. Model is 185 cm and wears M.',
      care: CARE.bottoms + ' Black ripstop slowly fades to a soft charcoal. That\'s the cotton, not a fault.' }),
    P('urban-hoodie-black', 'Loopback Hoodie — Black', 'hoodies', 85, 98, 'sale', 'collection-01', '2026-10-30', 'essentials',
      'Midweight loopback, double-layer hood, no drawcords.', {
      about: 'A midweight hoodie for the months between coats. It\'s lighter than our 420, breathes better on the bus, and has the same double-layer hood that holds its shape without drawcords.',
      fabric: '360gsm loopback cotton, left unbrushed so it doesn\'t pill. 100% cotton, pigment-dyed black.',
      fit: 'Regular fit, with room for a tee or a shirt underneath. The hem sits just below the belt. Model is 180 cm (5\'11") and wears M. True to size.',
      care: CARE.fleece }),
    P('wide-cargo-pants', 'Wide Cargo — Black', 'bottoms', 105, null, 'hot', 'collection-02', '2026-11-05', 'streets',
      'Wide straight leg, bellow pockets, drawcord hems.', {
      about: 'A straight, wide leg with bellow pockets on both thighs and a drawcord at each hem. Leave the cords loose so the hem pools over your shoes, or pull them in for a cleaner break.',
      fabric: '300gsm cotton twill with tonal triple-stitching on the outseam. The pockets are box-pleated so a phone doesn\'t make them sag. Elasticated back waist with belt loops.',
      fit: 'High-mid rise and a wide straight leg, with a 32" inseam on every size. M fits a 30–32" waist. Model is 178 cm (5\'10") and wears M with the hems drawn in.',
      care: CARE.bottoms }),
    P('essential-tee-white', 'Everyday Tee — White', 'tees', 38, null, 'new', 'collection-03', '2026-11-24', 'essentials',
      'Heavy, opaque white with a small tonal chest print.', {
      about: 'A white tee you can wear on its own without an undershirt. The small grey print on the chest is the only branding on it.',
      fabric: '220gsm combed cotton jersey, enzyme-washed for a soft hand. Grey water-based print on the left chest.',
      fit: 'Oversized. Hits mid-hip, with a wide sleeve that ends above the elbow. Model is 172 cm (5\'8") and wears S. Size down for a regular fit.',
      care: 'Wash at 40°C with whites, inside out. Hang to dry. No bleach on the print.' }),
    P('relaxed-sweatshirt-slate', 'Raglan Crew — Slate', 'hoodies', 78, 92, 'sale', 'collection-04', '2026-10-12', 'essentials',
      'Brushed loopback crew with raglan sleeves.', {
      about: 'A crewneck with raglan sleeves, so there\'s no shoulder seam for a bag strap to rub against. Roomy through the chest, with a small V-insert at the neck.',
      fabric: '340gsm brushed loopback cotton. Raglan seams are flatlocked inside. Cuffs and hem in a heavier 1×1 rib.',
      fit: 'Relaxed, with a dropped armhole. The hem sits at the hip. Model is 183 cm and wears M. True to size.',
      care: CARE.fleece }),
    P('striped-shirt-sage', 'Poplin Shirt — Sage Stripe', 'tees', 88, null, 'best', 'collection-05', '2026-09-28', 'essentials',
      'Yarn-dyed poplin. Wear it buttoned or open over a tee.', {
      about: 'A relaxed shirt in a sage and white stripe. Wear it buttoned with the sleeves rolled, or open over a tee as a light overshirt.',
      fabric: '120gsm cotton poplin, yarn-dyed so the stripe fades evenly. Corozo buttons, a box pleat at the back yoke and one chest pocket.',
      fit: 'Relaxed, with a slightly dropped shoulder and a curved hem long enough to tuck in. Model is 170 cm (5\'7") and wears S. True to size.',
      care: 'Wash at 30°C. Hang it straight from the machine and most of the creases drop out; iron on medium if you want it crisp.' }),
    P('graphic-tee-white', 'Back Print Tee — White', 'tees', 45, null, 'hot', 'collection-06', '2026-11-10', 'streets',
      'Heavy white tee with the Drop 07 back print.', {
      about: 'The Drop 07 graphic, drawn in the studio and printed large across the back in one pass of black ink. The front is left plain.',
      fabric: '260gsm cotton jersey. Water-based ink soaks into the cotton instead of sitting on top, so the print softens with washing instead of cracking.',
      fit: 'Boxy and oversized, with a wide sleeve. Model is 175 cm (5\'9") and wears M. True to size for the intended fit; size down for a closer cut.',
      care: CARE.print }),
    P('geo-graphic-tee-black', 'Front Print Tee — Black', 'tees', 45, null, 'new', 'wardrobe-01', '2026-11-26', 'streets',
      'Heavy black tee with a raised off-white chest print.', {
      about: 'Our heavy black tee with an off-white geometric print across the chest. The print uses puff ink, so it sits slightly raised to the touch.',
      fabric: '260gsm cotton jersey, reactive-dyed black. Off-white puff print, cured twice so it holds its height.',
      fit: 'Boxy and oversized. True to size.',
      care: CARE.print, angles: false }),
    P('oversized-tee-black', 'Oversized Tee — Black', 'tees', 38, null, null, 'wardrobe-05', '2026-08-14', 'essentials',
      'Matte, heavy and plain. The black tee we wear most.', {
      about: 'No print, no outside label, no fuss. A matte black tee heavy enough that it doesn\'t cling, with a printed neck label instead of a tag that scratches.',
      fabric: '240gsm combed cotton jersey, reactive-dyed for a deep black that fades slowly.',
      fit: 'Oversized, with a dropped shoulder. True to size.',
      care: CARE.jersey, angles: false }),
    P('pebbled-leather-tote', 'Pebbled Leather Tote — Black', 'accessories', 185, null, 'best', 'wardrobe-02', '2026-09-02', 'essentials',
      'Full-grain leather with a laptop sleeve and zip pocket.', {
      about: 'A structured everyday tote. The flat handles are long enough to go over the shoulder in a coat, and inside there\'s a zip pocket and a padded sleeve that fits a 14" laptop.',
      fabric: 'Full-grain pebbled cowhide with a cotton twill lining. Painted, burnished edges and brushed nickel feet on the base.',
      fit: '38 × 32 × 12 cm. Handle drop 24 cm. Weighs 0.9 kg empty.',
      care: 'Wipe clean with a damp cloth. Condition the leather a couple of times a year and store it stuffed so it keeps its shape.' }),
    P('brushed-steel-watch', 'Field Watch 38 — Steel', 'accessories', 160, null, null, 'wardrobe-04', '2026-07-20', 'streets',
      '38 mm, matte black dial, brushed steel bracelet.', {
      about: 'A 38 mm field watch with a matte black dial, luminous hands and a brushed steel bracelet. Small enough for a slim wrist and plain enough to wear every day.',
      fabric: '316L stainless steel case and bracelet, Japanese quartz movement, sapphire-coated mineral crystal. Water-resistant to 50 m.',
      fit: '38 mm case, 10 mm thick. The bracelet fits 15–20 cm wrists, and spare links are in the box.',
      care: 'Fine in rain and splashes, but don\'t swim in it. Wipe the bracelet with a soft cloth. The battery lasts about three years.' }),
    P('six-panel-cap', 'Washed Six-Panel Cap — Sage', 'accessories', 34, 38, 'sale', 'wardrobe-03', '2026-10-02', 'streets',
      'Garment-washed cotton twill with a brass clasp.', {
      about: 'An unstructured six-panel cap, washed after sewing so it\'s soft from the first wear. Pre-curved brim and a brass slide clasp at the back.',
      fabric: '100% cotton twill, garment-washed. Cotton sweatband, solid brass buckle.',
      fit: 'One size. Adjusts from 54 to 61 cm.',
      care: 'Hand wash cold and reshape the brim while it\'s damp. Keep it out of the dryer.' }),
    P('ribbed-beanie', 'Rib Beanie — Charcoal', 'accessories', 32, null, 'new', 'wardrobe-07', '2026-11-21', 'essentials',
      'Chunky rib, deep turn-up, merino blend.', {
      about: 'A chunky 2×2 rib beanie with a deep turn-up, long enough to wear slouched or folded twice.',
      fabric: '50% merino wool, 50% recycled acrylic. Soft against the forehead, with no itch.',
      fit: 'One size. 28 cm long unfolded.',
      care: 'Hand wash cool and dry flat.' }),
    P('tech-crossbody', 'Nylon Crossbody — Black', 'accessories', 58, null, 'hot', 'wardrobe-08', '2026-11-01', 'streets',
      'Flat crossbody for phone, wallet and keys.', {
      about: 'A flat crossbody that takes a phone, wallet, keys and earphones without bulging. The quick-release buckle means you can take it off without lifting it over your head.',
      fabric: '420D nylon with a water-resistant coating, YKK zips, matte metal and acetal hardware.',
      fit: '24 × 15 × 7 cm. The webbing strap adjusts from 70 to 130 cm.',
      care: 'Spot clean with mild soap and water. Don\'t machine wash.' }),
  ];
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const money = (n) => `$${n}`;

  const cardHTML = (p) => {
    const [label, cls] = badgeFor(p);
    return `<article class="product" data-id="${p.id}">
      <div class="product__frame">
        <a class="product__media media" style="--ar:4/5" href="product.html?id=${p.id}" data-label="${p.img.replace('assets/', '')}" aria-label="${p.name}">
          <img src="${p.img}" width="1200" height="1500" loading="lazy" alt="${p.name}" />
          ${label ? `<span class="badge ${cls}">${label}</span>` : ''}
        </a>
        <button class="product__add" type="button" aria-label="Add ${p.name} to bag"><svg><use href="#i-plus"/></svg></button>
      </div>
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <p>${p.desc}</p>
      <div class="price"><span>${money(p.price)}</span>${p.was ? `<s>${money(p.was)}</s>` : ''}</div>
    </article>`;
  };
  const renderInto = (el, list) => {
    el.innerHTML = list.length ? list.map(cardHTML).join('') : '<p class="empty">Nothing in this category right now. Restocks go out to the mailing list first.</p>';
    bindMedia(el);
  };
  const newest = (a, b) => b.added.localeCompare(a.added);

  // Static lists: data-products="new" | "drop:essentials" | "drop:streets", with optional data-limit
  $$('[data-products]').forEach((el) => {
    const [kind, arg] = el.dataset.products.split(':');
    let list = PRODUCTS;
    if (kind === 'new') list = PRODUCTS.filter((p) => p.badge === 'new' || p.added >= '2026-11-15').sort(newest);
    if (kind === 'drop') list = PRODUCTS.filter((p) => p.drop === arg);
    if (el.dataset.limit) list = list.slice(0, +el.dataset.limit);
    renderInto(el, list);
  });

  // Shop page: category filter + sort, synced with ?cat= in the URL
  const shop = $('[data-shop]');
  if (shop) {
    const grid = $('[data-shop-grid]', shop);
    const count = $('[data-shop-count]', shop);
    const sortSel = $('[data-shop-sort]', shop);
    const pills = $$('[data-cat]', shop);
    const params = new URLSearchParams(location.search);
    let cat = CATS[params.get('cat')] ? params.get('cat') : 'all';
    const draw = () => {
      let list = PRODUCTS.filter((p) => cat === 'all' || p.cat === cat);
      const s = sortSel.value;
      if (s === 'new') list = [...list].sort(newest);
      if (s === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
      if (s === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
      renderInto(grid, list);
      count.textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
      pills.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === cat)));
    };
    pills.forEach((b) => b.addEventListener('click', () => {
      cat = b.dataset.cat;
      const url = new URL(location.href);
      if (cat === 'all') url.searchParams.delete('cat'); else url.searchParams.set('cat', cat);
      history.replaceState(null, '', url);
      draw();
    }));
    sortSel.addEventListener('change', draw);
    draw();
  }

  // Product detail page
  const pdp = $('[data-pdp]');
  if (pdp) {
    const p = byId(new URLSearchParams(location.search).get('id')) || PRODUCTS[0];
    const [label, cls] = badgeFor(p);
    document.title = `${p.name} — RAWLINE`;
    $('[data-pdp-crumb]').textContent = p.name;
    $('[data-pdp-cat]').textContent = CATS[p.cat];
    $('[data-pdp-cat]').href = `shop.html?cat=${p.cat}`;

    // Gallery: main shot + optional angles (removed automatically if the file is missing)
    const shots = [p.img];
    if (p.angles) shots.push(`assets/products/${p.id}-2.jpg`, `assets/products/${p.id}-3.jpg`);
    const gallery = $('[data-pdp-gallery]');
    gallery.innerHTML = shots.map((src, i) => `
      <figure class="pdp__shot media" style="--ar:4/5" data-label="${src.replace('assets/', '')}">
        <img src="${src}" width="1200" height="1500" ${i ? 'loading="lazy" data-remove-missing' : ''} alt="${p.name}, view ${i + 1}" />
        ${i === 0 && label ? `<span class="badge ${cls}">${label}</span>` : ''}
      </figure>`).join('');
    const syncGallery = () => gallery.classList.toggle('is-single', $$('.pdp__shot', gallery).length === 1);
    gallery.addEventListener('media:removed', () => requestAnimationFrame(syncGallery));
    syncGallery();
    bindMedia(gallery);

    $('[data-pdp-name]').textContent = p.name;
    $('[data-pdp-price]').innerHTML = `<span>${money(p.price)}</span>${p.was ? `<s>${money(p.was)}</s>` : ''}`;
    $('[data-pdp-desc]').textContent = p.about || p.desc;
    $('[data-pdp-fabric]').textContent = p.fabric;
    $('[data-pdp-fit]').textContent = p.fit;
    const careEl = $('[data-pdp-care]');
    if (careEl && p.care) careEl.textContent = p.care;

    const sizes = $('[data-pdp-sizes]');
    const oneSize = p.cat === 'accessories';
    sizes.innerHTML = (oneSize ? ['One size'] : ['S', 'M', 'L', 'XL']).map((s) =>
      `<label class="size"><input type="radio" name="size" value="${s}" ${oneSize ? 'checked' : ''} /><span>${s}</span></label>`).join('');
    const msg = $('[data-pdp-msg]');
    const addBtn = $('[data-pdp-add]');
    addBtn.addEventListener('click', () => {
      const chosen = $('input[name="size"]:checked', sizes);
      if (!chosen) {
        msg.textContent = 'Choose a size first.';
        sizes.classList.remove('is-shake'); void sizes.offsetWidth; sizes.classList.add('is-shake');
        return;
      }
      msg.textContent = '';
      addToBag({ id: p.id, name: p.name, size: oneSize ? null : chosen.value });
      addBtn.classList.add('is-added');
      $('[data-pdp-add-label]').textContent = 'Added to bag';
      setTimeout(() => { addBtn.classList.remove('is-added'); $('[data-pdp-add-label]').textContent = 'Add to Bag'; }, 1800);
    });
    sizes.addEventListener('change', () => { msg.textContent = ''; });

    // Complete the look: same drop, other categories first
    const related = PRODUCTS.filter((x) => x.id !== p.id && x.cat !== p.cat)
      .sort((a, b) => (b.drop === p.drop) - (a.drop === p.drop)).slice(0, 4);
    renderInto($('[data-pdp-related]'), related);
  }

  // Contact form (front-end only)
  const contactForm = $('[data-contact-form]');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const out = $('[data-contact-msg]');
    if (!contactForm.checkValidity()) { out.textContent = 'Please fill in your name, a valid email and a message.'; contactForm.reportValidity(); return; }
    // TODO: send the form to your helpdesk / email service here.
    out.textContent = "Thanks — we'll reply within one working day.";
    contactForm.reset();
  });

  /* ------------------------------------------------------------------
     8. Scroll reveal (staggered per group)
     ------------------------------------------------------------------ */
  const reveals = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
        el.style.transitionDelay = `${(siblings.indexOf(el) % 3) * 90}ms`;
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------
     9. Footer year
     ------------------------------------------------------------------ */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
