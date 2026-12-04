/* ==========================================================
   Uttara Cleanova Services — main.js
   WhatsApp-based booking site
   ========================================================== */
(() => {
  'use strict';

  // ---- Business config (edit here) ----
  const WA_NUMBER = '8801893459466';
  const BRAND = 'Uttara Cleanova Services';

  const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

  // ---- Services ----
  const SERVICES = [
    { name: 'Full Home Deep Cleaning', bn: 'সম্পূর্ণ বাসা ডিপ ক্লিনিং', img: 'assets/img/svc/living.jpg', icon: 'ri-home-heart-fill', tag: 'Residential', desc: 'Room-by-room deep cleaning for bedrooms, living areas, floors, glass, fans and fittings.' },
    { name: 'Kitchen Deep Cleaning', bn: 'কিচেন ডিপ ক্লিনিং', img: 'assets/img/svc/kitchen.jpg', icon: 'ri-restaurant-2-fill', tag: 'Grease removal', desc: 'Cabinets, countertops, sink, stove, tiles, walls and exhaust fan — grease and stains removed.' },
    { name: 'Washroom Deep Cleaning', bn: 'ওয়াশরুম ডিপ ক্লিনিং', img: 'assets/img/svc/washroom.jpg', icon: 'ri-drop-fill', tag: 'Hygiene', desc: 'Toilet, tiles, grout, basin, fittings, mirror and stubborn stain removal with germ-kill.' },
    { name: 'Floor Deep Cleaning', bn: 'ফ্লোর ডিপ ক্লিনিং', img: 'assets/img/svc/floor.jpg', icon: 'ri-layout-grid-fill', tag: 'Machine scrub', desc: 'Machine scrubbing for tiles and marble — removes paint marks, dirt and dull patches.' },
    { name: 'Glass & Window Cleaning', bn: 'গ্লাস ডিপ ক্লিনিং', img: 'assets/img/svc/glass.jpg', icon: 'ri-window-fill', tag: 'Streak-free', desc: 'Glass partitions, windows, grills and accessible glass surfaces cleaned to a clear shine.' },
    { name: 'Sofa & Upholstery Cleaning', bn: 'সোফা ডিপ ক্লিনিং', img: 'assets/img/svc/sofa.jpg', icon: 'ri-sofa-fill', tag: 'Fabric care', desc: 'Shampoo and extraction cleaning for sofas, chairs and upholstered furniture.' },
    { name: 'Fan & AC Cleaning', bn: 'ফ্যান ও এসি ক্লিনিং', img: 'assets/img/svc/fan.jpg', icon: 'ri-windy-fill', tag: 'Dust removal', desc: 'Ceiling fans, exhaust fans and AC covers cleaned of built-up dust and grime.' },
    { name: 'Staircase & Common Area', bn: 'সিঁড়ি ডিপ ক্লিনিং', img: 'assets/img/svc/stairs.jpg', icon: 'ri-building-4-fill', tag: 'Buildings', desc: 'Stairs, lobbies, corridors and shared areas of apartment buildings and offices.' },
    { name: 'Pest Control & Fumigation', bn: 'সম্পূর্ণ বাসা ফেমিগেশন', img: 'assets/img/svc/pest.jpg', icon: 'ri-bug-fill', tag: 'Pest care', desc: 'Cockroach, ant, mosquito, bedbug, termite and insect control for homes and offices.' },
    { name: 'Office & Commercial Cleaning', bn: 'অফিস ও কমার্শিয়াল ক্লিনিং', img: 'assets/img/ba/hall-after.jpg', icon: 'ri-building-2-fill', tag: 'Commercial', desc: 'Workstations, meeting rooms, floors, reception and washrooms for offices and shops.' },
    { name: 'Move-in / Move-out Cleaning', bn: 'নতুন বাসা ক্লিনিং', img: 'assets/img/ba/room-after.jpg', pos: '80% 30%', icon: 'ri-key-2-fill', tag: 'New flat', desc: 'Make an empty flat ready to live in — floors, walls, windows, kitchen and baths.' },
    { name: 'Dusting, Carpet & Curtain', bn: 'ডাস্টিং, কার্পেট ও কার্টেন', img: 'assets/img/svc/dusting.jpg', icon: 'ri-brush-3-fill', tag: 'Detailing', desc: 'Furniture dusting, shelves, carpets, mattresses and curtains cleaned with care.' },
  ];

  // ---- Before / After pairs ----
  const PAIRS = {
    kitchen:  { tag: 'Kitchen deep cleaning', title: 'Grease, stains & grime — gone.', service: 'Kitchen Deep Cleaning',
                list: ['Cabinet & shelf cleaning', 'Countertop & sink cleaning', 'Tiles & wall cleaning', 'Stove & exhaust fan cleaning'] },
    room:     { tag: 'Flat floor deep cleaning', title: 'From dusty to mirror-shine floors.', service: 'Floor Deep Cleaning',
                list: ['Machine floor scrubbing', 'Paint & cement mark removal', 'Window & grill cleaning', 'Ready-to-move-in finish'] },
    sofa:     { tag: 'Sofa cleaning', title: 'Fresh, stain-free upholstery.', service: 'Sofa & Upholstery Cleaning',
                list: ['Deep shampoo & extraction', 'Spot & stain treatment', 'Odour removal', 'Safe for fabric'] },
    kitchen2: { tag: 'Modern kitchen cleaning', title: 'A kitchen that shines again.', service: 'Kitchen Deep Cleaning',
                list: ['Oil, grease & hard stain removal', 'Tiles & wall cleaning', 'Stove, sink & countertop', 'Cabinets inside & out'] },
    hall:     { tag: 'Apartment deep cleaning', title: 'Spotless, germ-free living spaces.', service: 'Full Home Deep Cleaning',
                list: ['Full floor scrubbing & polish', 'Doors, switches & fittings', 'Trained housekeeping team', 'Quality cleaning chemicals'] },
  };

  const AREAS = [
    'Uttara Sector 1','Sector 3','Sector 4','Sector 5','Sector 6','Sector 7','Sector 9','Sector 10','Sector 11','Sector 12','Sector 13','Sector 14','Sector 15','Sector 16','Sector 17','Sector 18',
    'Airport','Uttarkhan','Dakkhinkhan','Diabari','Abdullahpur','Tongi','Khilkhet','Nikunja','Bashundhara','Baridhara','Gulshan','Banani','Mohakhali','Mirpur','Pallabi','Badda','Rampura','Dhanmondi','Mohammadpur','Tejgaon','Motijheel'
  ];

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Loader ---------- */
  window.addEventListener('load', () => setTimeout(() => $('#loader')?.classList.add('is-done'), 300));
  setTimeout(() => $('#loader')?.classList.add('is-done'), 3000); // fail-safe

  /* ---------- Year ---------- */
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Language (English / বাংলা) ---------- */
  const BN = window.UCS_BN || {};
  const BN_DATA = window.UCS_BN_DATA || { services: {}, pairs: {}, areas: {} };
  const EN_TITLE = document.title;
  let lang = 'en';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    lang = q === 'bn' || q === 'en' ? q : (localStorage.getItem('ucs-lang') || 'en');
  } catch (e) { /* storage blocked */ }

  const t = (en) => (lang === 'bn' && en in BN ? BN[en] : en);
  const bnDigits = (s) => String(s).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
  const areaName = (a) => {
    if (lang !== 'bn') return a;
    const m = a.match(/^(.*?)(?:\s(\d+))?$/);
    const base = BN_DATA.areas[m[1]] || m[1];
    return m[2] ? `${base} ${bnDigits(m[2])}` : base;
  };

  /* ---------- Render services ---------- */
  const grid = $('#servicesGrid');
  let servicesRendered = false;
  const renderServices = () => {
    const revealCls = servicesRendered ? 'reveal is-in' : 'reveal';
    grid.innerHTML = SERVICES.map((s) => {
      const bn = BN_DATA.services[s.name] || {};
      const isBn = lang === 'bn';
      return `
    <article class="svc ${revealCls}">
      <div class="svc__media"${s.pos ? ` style="--op:${s.pos}"` : ''}>
        <img src="${s.img}" alt="${s.name}" loading="lazy" />
      </div>
      <div class="svc__body">
        <span class="svc__icon"><i class="${s.icon}"></i></span>
        <h3>${isBn ? s.bn : s.name}</h3>
        <div class="svc__bn">${isBn ? s.name : s.bn}</div>
        <p>${isBn && bn.desc ? bn.desc : s.desc}</p>
        <div class="svc__foot">
          <span>${isBn && bn.tag ? bn.tag : s.tag}</span>
          <a class="svc__book" target="_blank" rel="noopener"
             href="${waLink(`Hello ${BRAND}! I want to book: ${s.name}. Please share the price and available time.`)}">
            <i class="ri-whatsapp-line"></i> ${t('Book')}
          </a>
        </div>
      </div>
    </article>`;
    }).join('');
    servicesRendered = true;
  };

  // Fill service selects (values stay English so WhatsApp messages are consistent)
  const fillSelects = () => {
    $$('select[data-services]').forEach((sel) => {
      const keep = sel.value;
      sel.innerHTML = '';
      sel.add(new Option(t('Choose service'), ''));
      SERVICES.forEach((s) => sel.add(new Option(lang === 'bn' ? s.bn : s.name, s.name)));
      sel.add(new Option(t('Other / Multiple services'), 'Other / Multiple services'));
      sel.value = keep;
    });
  };

  /* ---------- Render areas ---------- */
  const renderAreas = () => {
    $('#areas-list').innerHTML = AREAS.map((a, i) =>
      `<span class="area${i === 0 ? ' area--main' : ''}"><i class="ri-map-pin-2-fill"></i>${areaName(a)}</span>`).join('');
  };

  /* ---------- Translate static text ---------- */
  const originals = new WeakMap();
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  const translateStatic = () => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest('script,style,svg,#servicesGrid,#areas-list,#baList,#baTag,#baTitle,select')
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    let node;
    while ((node = walker.nextNode())) {
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const orig = originals.get(node);
      const key = norm(orig);
      if (!key) continue;
      if (lang === 'bn' && key in BN) {
        const lead = orig.match(/^\s*/)[0];
        const trail = orig.match(/\s*$/)[0];
        node.nodeValue = lead + BN[key] + trail;
      } else {
        node.nodeValue = orig;
      }
    }
    $$('[placeholder]').forEach((el) => {
      if (!el.dataset.phEn) el.dataset.phEn = el.placeholder;
      el.placeholder = t(el.dataset.phEn);
    });
  };

  let renderPairCurrent = () => {};
  const applyLang = (next, initial = false) => {
    lang = next;
    try { localStorage.setItem('ucs-lang', lang); } catch (e) { /* ignore */ }
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
    document.body.classList.toggle('lang-bn', lang === 'bn');
    document.title = lang === 'bn' && BN_DATA.title ? BN_DATA.title : EN_TITLE;
    $$('[data-lang]').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (!initial) {
      renderServices();
      fillSelects();
      renderAreas();
      renderPairCurrent();
    }
    translateStatic();
  };
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang !== lang) applyLang(b.dataset.lang);
  }));

  renderServices();
  fillSelects();
  renderAreas();

  /* ---------- Header: scroll state + active link ---------- */
  const header = $('#header');
  const toTop = $('#toTop');
  const navLinks = $$('.nav a[href^="#"]:not(.btn)');
  const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    toTop.classList.toggle('is-visible', y > 700);
    let current = null;
    sections.forEach((sec) => { if (sec.getBoundingClientRect().top < 140) current = sec.id; });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${current}`));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Mobile menu ---------- */
  const burger = $('#burger');
  const nav = $('#nav');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !burger.contains(e.target)) setMenu(false);
  });

  /* ---------- Hero word rotator ---------- */
  const words = $$('#rotator span');
  let wi = 0;
  setInterval(() => {
    const cur = words[wi];
    cur.classList.remove('is-active');
    cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 500);
    wi = (wi + 1) % words.length;
    words[wi].classList.add('is-active');
  }, 2200);

  /* ---------- Bubbles ---------- */
  const bubbles = $('#bubbles');
  const isMobile = window.matchMedia('(max-width: 640px)').matches;
  const count = isMobile ? 10 : 20;
  for (let i = 0; i < count; i++) {
    const b = document.createElement('span');
    const size = 8 + Math.random() * 38;
    b.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;` +
      `animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s;`;
    bubbles.appendChild(b);
  }

  /* ---------- Before/After sliders ---------- */
  const initBA = (el) => {
    const range = $('.ba__range', el);
    const set = (v) => el.style.setProperty('--pos', `${v}%`);
    range.addEventListener('input', () => { el.dataset.touched = '1'; set(range.value); });
    set(range.value);

    if (el.hasAttribute('data-autoplay')) {
      // Gentle sweep to show the effect until the user interacts
      let t = 0, raf;
      const tick = () => {
        if (el.dataset.touched) return cancelAnimationFrame(raf);
        t += 0.012;
        const v = 50 + Math.sin(t) * 32;
        range.value = v; set(v);
        raf = requestAnimationFrame(tick);
      };
      setTimeout(() => { raf = requestAnimationFrame(tick); }, 900);
      ['pointerdown', 'touchstart'].forEach((ev) => el.addEventListener(ev, () => { el.dataset.touched = '1'; }, { passive: true }));
    }
  };
  $$('[data-ba]').forEach(initBA);

  /* ---------- Before/After tabs ---------- */
  const baBig = $('#baBig');
  let currentPair = 'kitchen';
  const renderPair = (key) => {
    currentPair = key;
    const p = PAIRS[key];
    const v = lang === 'bn' && BN_DATA.pairs[key] ? BN_DATA.pairs[key] : p;
    $('#baTag').textContent = v.tag;
    $('#baTitle').textContent = v.title;
    $('#baList').innerHTML = v.list.map((li) => `<li>${li}</li>`).join('');
    $('#baBook').href = waLink(`Hello ${BRAND}! I saw your ${p.tag} result and want to book: ${p.service}.`);
  };
  renderPairCurrent = () => renderPair(currentPair);
  $$('#baTabs .tab').forEach((tab) => tab.addEventListener('click', () => {
    if (tab.classList.contains('is-active')) return;
    $$('#baTabs .tab').forEach((t) => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    const key = tab.dataset.pair;
    baBig.classList.add('is-swapping');
    setTimeout(() => {
      $('.ba__img', baBig).src = `assets/img/ba/${key}-after.jpg`;
      $('.ba__before img', baBig).src = `assets/img/ba/${key}-before.jpg`;
      const r = $('.ba__range', baBig); r.value = 50; baBig.style.setProperty('--pos', '50%');
      renderPair(key);
      setTimeout(() => baBig.classList.remove('is-swapping'), 60);
    }, 250);
  }));
  renderPair('kitchen');
  applyLang(lang, true);

  /* ---------- Modal (videos + lightbox) ---------- */
  const modal = $('#modal');
  const modalBody = $('#modalBody');
  const openModal = (html) => {
    modalBody.innerHTML = html;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { modalBody.innerHTML = ''; }, 300);
  };
  $('#modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  $$('[data-video]').forEach((card) => card.addEventListener('click', () =>
    openModal(`<video src="${card.dataset.video}" controls autoplay playsinline></video>`)));
  $$('[data-lightbox]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(`<img src="${a.getAttribute('href')}" alt="${$('img', a).alt}" />`);
  }));

  // Hover-preview videos on desktop
  if (window.matchMedia('(hover: hover)').matches) {
    $$('.video-card').forEach((card) => {
      const v = $('video', card);
      card.addEventListener('mouseenter', () => { v.play().catch(() => {}); });
      card.addEventListener('mouseleave', () => { v.pause(); });
    });
  }

  /* ---------- WhatsApp forms ---------- */
  const validate = (form) => {
    let ok = true;
    $$('[required]', form).forEach((input) => {
      const field = input.closest('.field');
      const bad = !input.value.trim();
      field.classList.toggle('is-invalid', bad);
      if (bad && ok) { input.focus(); ok = false; }
    });
    return ok;
  };
  $$('.field input, .field select').forEach((i) =>
    i.addEventListener('input', () => i.closest('.field').classList.remove('is-invalid')));

  const line = (label, v) => (v && v.trim() ? `• ${label}: ${v.trim()}\n` : '');

  $('#quoteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    if (!validate(f)) return;
    const d = Object.fromEntries(new FormData(f));
    const msg = `Hello ${BRAND}! I'd like a price quotation.\n\n` +
      line('Service', d.service) + line('Size', d.size ? `${d.size} sq ft` : '') +
      line('Rooms/units', d.rooms) + line('Area', d.area) + line('Phone', d.phone) +
      `\nPlease share the price. Thank you!`;
    window.open(waLink(msg), '_blank', 'noopener');
  });

  $('#bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    if (!validate(f)) return;
    const d = Object.fromEntries(new FormData(f));
    const msg = `Hello ${BRAND}! I want to book a cleaning service.\n\n` +
      line('Name', d.name) + line('Phone', d.phone) + line('Service', d.service) +
      line('Area', d.area) + line('Preferred date', d.date) + line('Size/rooms', d.size) +
      line('Details', d.notes) + `\nPlease confirm availability and price.`;
    window.open(waLink(msg), '_blank', 'noopener');
  });

  // Don't allow past dates
  const dateInput = $('#bookingForm input[type="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => {
    // stagger siblings
    const sibs = el.parentElement ? $$(':scope > .reveal', el.parentElement) : [];
    const idx = sibs.indexOf(el);
    if (idx > 0) el.style.transitionDelay = `${Math.min(idx, 6) * 70}ms`;
    io.observe(el);
  });

  /* ---------- WhatsApp tip nudge ---------- */
  const wa = $('.wa-float');
  setTimeout(() => { wa.classList.add('show-tip'); setTimeout(() => wa.classList.remove('show-tip'), 4000); }, 6000);
})();
