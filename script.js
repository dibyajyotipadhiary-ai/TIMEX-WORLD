/* ============================================================
   TIMEX WORLD — ULTRA-PREMIUM CINEMATIC JAVASCRIPT
   GSAP + ScrollTrigger + Lenis Smooth Scroll + Full Interactivity
   ============================================================ */

'use strict';

/* ── PRODUCT DATA ── */
const PRODUCTS = [
  {
    id: 'tw001',
    name: 'Titan Edge Elegance',
    brand: 'Titan',
    model: 'NE1648SM01',
    category: ['titan','men','formal'],
    price: 12995,
    priceOld: 15995,
    image: 'images/hero_watch_titan.jpg',
    description: 'The Titan Edge Elegance is a masterpiece of slim design, featuring a razor-thin case crafted from premium stainless steel with a sophisticated black dial.',
    specs: {
      'Case Material': 'Stainless Steel',
      'Strap Material': 'Metal Bracelet',
      'Dial Color': 'Black with Gold',
      'Movement': 'Quartz',
      'Water Resistance': '50M',
      'Warranty': '2 Years',
      'Case Size': '42mm',
    },
    badge: 'Best Seller',
  },
  {
    id: 'tw002',
    name: 'Timex Classic Legacy',
    brand: 'Timex',
    model: 'TW2V49500',
    category: ['timex','men','formal'],
    price: 6495,
    priceOld: 8000,
    image: 'images/timex_classic_watch.jpg',
    description: 'An American legend reimagined. The Timex Classic Legacy pays homage to decades of craftsmanship with Roman numeral indices and a genuine leather strap.',
    specs: {
      'Case Material': 'Brass Gold-Tone',
      'Strap Material': 'Genuine Leather',
      'Dial Color': 'Ivory',
      'Movement': 'Quartz',
      'Water Resistance': '30M',
      'Warranty': '2 Years',
      'Case Size': '40mm',
    },
    badge: 'New Arrival',
  },
  {
    id: 'tw003',
    name: 'Titan Raga Prisma',
    brand: 'Titan',
    model: 'NF95063SM02',
    category: ['titan','women','premium'],
    price: 16995,
    priceOld: 19995,
    image: 'images/raga_watch.jpg',
    description: 'The Titan Raga Prisma is a celebration of femininity. Rose gold interlace bracelet with a mother-of-pearl dial adorned with diamond-set hour markers.',
    specs: {
      'Case Material': 'Rose Gold Plated Steel',
      'Strap Material': 'Metal Bracelet',
      'Dial Color': 'Mother of Pearl',
      'Movement': 'Quartz',
      'Water Resistance': '30M',
      'Warranty': '2 Years',
      'Case Size': '26mm',
    },
    badge: 'Premium',
  },
  {
    id: 'tw004',
    name: 'Fastrack Hybrid Pro',
    brand: 'Fastrack',
    model: 'FS38038PP05',
    category: ['fastrack','men','sport'],
    price: 3995,
    priceOld: 5495,
    image: 'images/fastrack_watch.jpg',
    description: 'The Fastrack Hybrid Pro fuses analog precision with digital intelligence. Featuring a bold sport design with neon blue accents on a carbon-fiber textured dial.',
    specs: {
      'Case Material': 'Carbon Fiber Composite',
      'Strap Material': 'Silicone',
      'Dial Color': 'Black/Blue',
      'Movement': 'Analog-Digital',
      'Water Resistance': '100M',
      'Warranty': '1 Year',
      'Case Size': '50mm',
    },
    badge: 'Youth Pick',
  },
  {
    id: 'tw005',
    name: 'Timex Sport Voyager',
    brand: 'Timex',
    model: 'TW2R45900',
    category: ['timex','men','sport'],
    price: 4995,
    priceOld: 6500,
    image: 'images/timex_sport_watch.jpg',
    description: 'Built for explorers. The Timex Sport Voyager features INDIGLO night-light technology, chronograph function, and military-grade durability.',
    specs: {
      'Case Material': 'Resin',
      'Strap Material': 'Nylon',
      'Dial Color': 'Black',
      'Movement': 'Quartz Chronograph',
      'Water Resistance': '100M',
      'Warranty': '2 Years',
      'Case Size': '44mm',
    },
    badge: null,
  },
  {
    id: 'tw006',
    name: 'Titan Ladies Collection',
    brand: 'Titan',
    model: 'NF2480SL01',
    category: ['titan','women','formal'],
    price: 8495,
    priceOld: 9995,
    image: 'images/timex_ladies_watch.jpg',
    description: 'Delicate yet impactful, the Titan Ladies Collection features a slim stainless steel case with a sunray brushed dial and jewel-set bezel for every occasion.',
    specs: {
      'Case Material': 'Stainless Steel',
      'Strap Material': 'Leather',
      'Dial Color': 'Silver Sunray',
      'Movement': 'Quartz',
      'Water Resistance': '30M',
      'Warranty': '2 Years',
      'Case Size': '32mm',
    },
    badge: null,
  },
  {
    id: 'tw007',
    name: 'Timex Heritage Banner',
    brand: 'Timex',
    model: 'TW2T71700',
    category: ['timex','men','premium','formal'],
    price: 9995,
    priceOld: 12000,
    image: 'images/timex_hero_banner.jpg',
    description: 'The Timex Heritage Banner captures the essence of timeless American watchmaking with a classic three-hand design and premium Italian leather.',
    specs: {
      'Case Material': 'Brass',
      'Strap Material': 'Italian Leather',
      'Dial Color': 'Gunmetal',
      'Movement': 'Quartz',
      'Water Resistance': '50M',
      'Warranty': '2 Years',
      'Case Size': '38mm',
    },
    badge: 'Premium',
  },
  {
    id: 'tw008',
    name: 'Titan Watch Collection',
    brand: 'Titan',
    model: 'NE1840SM01',
    category: ['titan','couple','formal'],
    price: 14995,
    priceOld: 17000,
    image: 'images/watch_collection.jpg',
    description: 'A statement of togetherness. The Titan Couple Collection arrives as a perfect pair — his and her matching timepieces in elegant stainless steel.',
    specs: {
      'Case Material': 'Stainless Steel',
      'Strap Material': 'Metal Bracelet',
      'Dial Color': 'Silver/Gold Dual-tone',
      'Movement': 'Quartz',
      'Water Resistance': '50M',
      'Warranty': '2 Years',
      'Case Size': '40mm / 34mm',
    },
    badge: 'Couple Set',
  },
];

/* ── UTILITY FUNCTIONS ── */
function qs(sel, ctx = document) { return ctx.querySelector(sel); }
function qsa(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }
function fmt(n) { return '₹' + n.toLocaleString('en-IN'); }
function pct(orig, disc) { return Math.round((1 - disc / orig) * 100) + '% OFF'; }

/* ── DEVICE DETECTION ── */
const isMobile = () => window.matchMedia('(max-width: 768px)').matches;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = () => window.matchMedia('(hover: none)').matches;

/* ── GSAP REGISTRATION ── */
gsap.registerPlugin(ScrollTrigger);

/* ==============================================
   1. LENIS SMOOTH SCROLL
   ============================================== */
let lenis;
function initLenis() {
  lenis = new Lenis({
    duration: 1.2,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    smoothTouch: false,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add(time => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

/* ==============================================
   2. PARTICLE CANVAS (homepage ambient)
   ============================================== */
function initParticles() {
  const canvas = qs('#particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  const COUNT = isMobile() ? 30 : 70;

  const particles = Array.from({ length: COUNT }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.5 + 0.3,
    dx: (Math.random() - 0.5) * 0.3,
    dy: (Math.random() - 0.5) * 0.3,
    a: Math.random() * 0.5 + 0.1,
    color: Math.random() > 0.6
      ? `rgba(201,168,76,${(Math.random() * 0.3 + 0.1).toFixed(2)})`
      : `rgba(255,255,255,${(Math.random() * 0.12 + 0.03).toFixed(2)})`,
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
    });
    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });
}

/* ==============================================
   3. INTRO PARTICLE CANVAS
   ============================================== */
function initIntroParticles() {
  const canvas = qs('#introCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  const COUNT = isMobile() ? 40 : 100;

  const particles = Array.from({ length: COUNT }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 2 + 0.5,
    dx: (Math.random() - 0.5) * 0.4,
    dy: (Math.random() - 0.5) * 0.4,
    a: Math.random(),
    life: 0,
    maxLife: Math.random() * 200 + 100,
  }));

  let running = true;
  function draw() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.life++;
      if (p.life > p.maxLife) {
        p.x = Math.random() * W;
        p.y = Math.random() * H;
        p.life = 0;
      }
      const progress = Math.sin((p.life / p.maxLife) * Math.PI);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201,168,76,${(progress * 0.4).toFixed(2)})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    });
    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  return () => { running = false; };
}

/* ==============================================
   4. CINEMATIC INTRO SEQUENCE
   ============================================== */
function runCinematicIntro(onComplete) {
  const intro      = qs('#cinematic-intro');
  const watchCont  = qs('#introWatchContainer');
  const hourHand   = qs('#introHourHand');
  const minHand    = qs('#introMinuteHand');
  const secHand    = qs('#introSecondHand');
  const centerCap  = qs('#introCenterCap');
  const centerInner= qs('#introCenterInner');
  const wristScene = qs('#introWristScene');
  const strapTop   = qs('#strapPathTop');
  const strapBot   = qs('#strapPathBottom');
  const brandReveal= qs('#introBrandReveal');
  const logoChars  = qs('#brandLogoChars');
  const taglineEl  = qs('#brandTagline');
  const subheading = qs('#brandSubheading');
  const ctaRow     = qs('#brandCtaRow');
  const glassWipe  = qs('#introGlassWipe');
  const skipBtn    = qs('#skip-intro');

  /* Build letter spans for "TIMEX WORLD" */
  const text = 'TIMEX WORLD';
  logoChars.innerHTML = text.split('').map((ch, i) =>
    `<span class="char" style="display:inline-block">${ch === ' ' ? '&nbsp;' : ch}</span>`
  ).join('');
  const chars = qsa('.char', logoChars);

  /* Real-time watch hands */
  function getHandAngles() {
    const now = new Date();
    const s = now.getSeconds() + now.getMilliseconds() / 1000;
    const m = now.getMinutes() + s / 60;
    const h = (now.getHours() % 12) + m / 60;
    return { h: h * 30, m: m * 6, s: s * 6 };
  }

  function setHands(ang) {
    const cx = 200, cy = 200;
    const setLine = (el, angle, len) => {
      const rad = (angle - 90) * (Math.PI / 180);
      el.setAttribute('x2', cx + len * Math.cos(rad));
      el.setAttribute('y2', cy + len * Math.sin(rad));
      el.setAttribute('x1', cx - (len * 0.2) * Math.cos(rad));
      el.setAttribute('y1', cy - (len * 0.2) * Math.sin(rad));
    };
    setLine(hourHand, ang.h, 60);
    setLine(minHand, ang.m, 80);
    setLine(secHand, ang.s, 90);
  }

  /* Start hand animation loop */
  let handRAF;
  function animateHands() {
    setHands(getHandAngles());
    handRAF = requestAnimationFrame(animateHands);
  }

  /* Master timeline */
  const tl = gsap.timeline({
    onComplete: () => {
      cancelAnimationFrame(handRAF);
    }
  });

  // SCENE 1 — Watch fade + bloom (0–2s)
  tl.set(intro, { opacity: 1 })
    .to(watchCont, {
      opacity: 1,
      scale: 1,
      duration: 1.8,
      ease: 'power3.out',
    })
    // Slow dolly-in on scene container
    .to(qs('#introScene'), {
      scale: 1.05,
      duration: 6,
      ease: 'none',
    }, '<')

    // SCENE 2 — Reveal watch hands (1.5s in)
    .call(() => {
      animateHands();
    }, [], 1.5)
    .to([hourHand, minHand, secHand, centerCap, centerInner], {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.15,
    }, 1.5)

    // SCENE 3 — Cinematic animated person silhouette build-up (3.2–5.2s)
    .to(qs('#introScene'), {
      opacity: 0,
      filter: 'blur(10px)',
      duration: 0.6,
      ease: 'power2.in',
    }, 3.2)
    .to(wristScene, {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out',
    }, 3.6)

    /* Spotlight fade in */
    .to(qs('#personSpotlight'), {
      opacity: 1,
      duration: 1.0,
      ease: 'power2.out',
    }, 3.6)

    /* BUILD PERSON — bottom up: body first, then up to head */
    .to(['#figBody', '#figLapelL', '#figLapelR', '#figTie',
         '#figBtn1', '#figBtn2', '#figBtn3', '#figPocket'], {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.04,
    }, 3.8)
    .to(['#figNeck', '#figEarL', '#figEarR'], {
      opacity: 1,
      duration: 0.35,
      ease: 'power2.out',
      stagger: 0.05,
    }, 4.1)
    .to('#figHead', {
      opacity: 1,
      scale: 1,
      duration: 0.5,
      ease: 'power3.out',
      transformOrigin: 'center bottom',
    }, 4.2)
    .to('#figHair', {
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out',
    }, 4.5)
    .to(['#figEyeL', '#figEyeR', '#figPupilL', '#figPupilR',
         '#figBrowL', '#figBrowR', '#figNose', '#figMouth'], {
      opacity: 1,
      duration: 0.25,
      ease: 'power2.out',
      stagger: 0.04,
    }, 4.65)

    /* Left arm falls into place */
    .to(['#figArmL', '#figHandL'], {
      opacity: 1,
      duration: 0.4,
      ease: 'power2.out',
      stagger: 0.06,
    }, 4.3)

    /* Right arm extends forward */
    .fromTo('#figArmRUpper', {
      opacity: 0,
      x: -30,
    }, {
      opacity: 1,
      x: 0,
      duration: 0.5,
      ease: 'power3.out',
    }, 4.4)
    .fromTo('#figArmRFore', {
      opacity: 0,
      x: -40,
    }, {
      opacity: 1,
      x: 0,
      duration: 0.5,
      ease: 'power3.out',
    }, 4.55)
    .to(['#figHandR', '#figCuffR'], {
      opacity: 1,
      duration: 0.35,
      ease: 'power2.out',
      stagger: 0.05,
    }, 4.8)

    /* WATCH FLIES IN — from upper right, spins, snaps onto wrist */
    .fromTo('#watchGroup', {
      opacity: 0,
      x: 220,
      y: -220,
      rotation: -120,
      scale: 0.3,
      transformOrigin: '0 0',
    }, {
      opacity: 1,
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      duration: 0.75,
      ease: 'power4.out',
    }, 5.05)

    /* Snap impact: quick scale bump */
    .to('#watchGroup', {
      scale: 1.06,
      duration: 0.1,
      ease: 'power2.out',
    }, 5.8)
    .to('#watchGroup', {
      scale: 1,
      duration: 0.25,
      ease: 'elastic.out(1.2, 0.5)',
    }, 5.9)

    /* Strap segments draw in (stroke-dashoffset) */
    .to(['#strapTopPath', '#strapBotPath'], {
      strokeDashoffset: 0,
      duration: 0.45,
      ease: 'power2.out',
      stagger: 0.08,
    }, 5.82)

    /* Gold light rays burst */
    .to('#lightRays', {
      opacity: 1,
      scale: 1,
      duration: 0.2,
      ease: 'power2.out',
    }, 5.85)
    .to('#lightRays', {
      opacity: 0,
      scale: 1.4,
      duration: 0.5,
      ease: 'power2.in',
    }, 6.05)

    /* Sparkles pop */
    .to('#snapSparkles', {
      opacity: 1,
      scale: 1.4,
      duration: 0.2,
      ease: 'power2.out',
    }, 5.86)
    .to('#snapSparkles circle', {
      y: -20,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.06,
    }, 5.96)

    /* Cinematic label fades in */
    .to('#personSceneLabel', {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power3.out',
    }, 6.1)

    /* Fade person scene out */
    .to(wristScene, {
      opacity: 0,
      filter: 'blur(8px)',
      duration: 0.5,
      ease: 'power2.in',
    }, 6.7)

    // SCENE 4 — Brand reveal (7.2s+)
    .to(brandReveal, {
      opacity: 1,
      pointerEvents: 'all',
      duration: 0.4,
    }, 7.2)
    // Stagger letters
    .to(chars, {
      opacity: 1,
      y: 0,
      duration: 0.06,
      ease: 'power3.out',
      stagger: 0.04,
    }, 7.3)
    // Tagline mask reveal
    .to(taglineEl, {
      clipPath: 'inset(0 0 0% 0)',
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, 7.9)
    // Subheading fade
    .to(subheading, {
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out',
    }, 8.5)
    // CTA row
    .to(ctaRow, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out',
    }, 9.0)

    // SCENE 5 — Glass wipe transition (10s)
    .to(glassWipe, {
      x: '110%',
      duration: 0.7,
      ease: 'power3.inOut',
    }, 10.0)
    .to(intro, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut',
      onComplete: () => {
        intro.style.display = 'none';
        intro.classList.add('hidden');
        if (onComplete) onComplete();
      }
    }, 10.3);

  // Initialise tagline clip-path
  gsap.set(taglineEl, { clipPath: 'inset(0 0 100% 0)', y: 0 });

  /* Skip intro */
  function skipIntro() {
    tl.progress(1);
    intro.style.opacity = '0';
    setTimeout(() => {
      intro.style.display = 'none';
      intro.classList.add('hidden');
      cancelAnimationFrame(handRAF);
      if (onComplete) onComplete();
    }, 400);
  }
  skipBtn.addEventListener('click', skipIntro);
  skipBtn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') skipIntro(); });
}

/* ==============================================
   5. SHORT (RETURNING VISITOR) INTRO
   ============================================== */
function runShortIntro(onComplete) {
  const intro = qs('#cinematic-intro');
  const brandReveal = qs('#introBrandReveal');
  const logoChars = qs('#brandLogoChars');
  const taglineEl = qs('#brandTagline');
  const subheading = qs('#brandSubheading');
  const ctaRow = qs('#brandCtaRow');
  const skipBtn = qs('#skip-intro');

  const text = 'TIMEX WORLD';
  logoChars.innerHTML = text.split('').map(ch =>
    `<span class="char" style="display:inline-block">${ch === ' ' ? '&nbsp;' : ch}</span>`
  ).join('');
  const chars = qsa('.char', logoChars);

  gsap.set(taglineEl, { clipPath: 'inset(0 0 100% 0)', y: 0 });

  const tl = gsap.timeline();
  tl.to(brandReveal, { opacity: 1, pointerEvents: 'all', duration: 0.3 })
    .to(chars, { opacity: 1, y: 0, duration: 0.05, stagger: 0.03, ease: 'power2.out' }, 0.2)
    .to(taglineEl, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.5, ease: 'power3.out' }, 0.6)
    .to(subheading, { opacity: 1, duration: 0.4 }, 1.0)
    .to(ctaRow, { opacity: 1, y: 0, duration: 0.4 }, 1.3)
    .to(intro, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      delay: 0.5,
      onComplete: () => {
        intro.style.display = 'none';
        intro.classList.add('hidden');
        if (onComplete) onComplete();
      }
    }, 1.8);

  function skipIntro() {
    tl.progress(1);
    intro.style.opacity = '0';
    setTimeout(() => {
      intro.style.display = 'none';
      intro.classList.add('hidden');
      if (onComplete) onComplete();
    }, 300);
  }
  skipBtn.addEventListener('click', skipIntro);
}

/* ==============================================
   6. HOMEPAGE ANIMATIONS (post-intro)
   ============================================== */
function initHomeAnimations() {
  /* Hero parallax on scroll */
  const heroBgImg = qs('#heroBgImg');
  if (heroBgImg) {
    gsap.to(heroBgImg, {
      yPercent: 25,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });
  }

  /* Hero content entrance */
  const heroTl = gsap.timeline({ delay: 0.2 });
  heroTl
    .to('#heroEyebrow', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    .fromTo('#heroLine1', { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'power3.out' }, 0.3)
    .fromTo('#heroLine2', { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'power3.out' }, 0.45)
    .to('#heroSubtitle', { opacity: 1, duration: 0.7, ease: 'power2.out' }, 0.9)
    .to('#heroActions', { opacity: 1, duration: 0.6, ease: 'power2.out' }, 1.1)
    .to('#scrollIndicator', { opacity: 1, duration: 0.6 }, 1.5);

  /* Stats count-up */
  qsa('.stat-item').forEach((item, idx) => {
    const numEl = item.querySelector('.stat-number');
    if (!numEl) return;
    const target = +numEl.dataset.target || 0;
    ScrollTrigger.create({
      trigger: item,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo(numEl,
          { textContent: 0 },
          {
            textContent: target,
            duration: 1.8,
            delay: idx * 0.1,
            ease: 'power2.out',
            snap: { textContent: 1 },
            onUpdate() { numEl.textContent = Math.ceil(+numEl.textContent).toLocaleString('en-IN'); }
          }
        );
      }
    });

    gsap.from(item, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out',
      delay: idx * 0.12,
      scrollTrigger: {
        trigger: item,
        start: 'top 88%',
        once: true,
      }
    });
  });

  /* Section headers */
  qsa('.section-header').forEach(el => {
    gsap.from(el.children, {
      opacity: 0,
      y: 50,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      }
    });
  });

  /* Brand cards stagger */
  gsap.from(qsa('.brand-card'), {
    opacity: 0,
    y: 80,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.1,
    scrollTrigger: {
      trigger: '#brandsGrid',
      start: 'top 85%',
      once: true,
    }
  });

  /* Product cards */
  function animateProductCards() {
    gsap.from(qsa('.product-card'), {
      opacity: 0,
      y: 60,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.06,
      scrollTrigger: {
        trigger: '#productsGrid',
        start: 'top 88%',
        once: true,
      }
    });
  }
  setTimeout(animateProductCards, 100);

  /* Premium section parallax */
  gsap.from('#premiumImgWrap', {
    scale: 0.88,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#premium-section',
      start: 'top 80%',
      once: true,
    }
  });
  gsap.from('#premiumTextCol > *', {
    opacity: 0,
    x: 50,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.12,
    scrollTrigger: {
      trigger: '#premium-section',
      start: 'top 75%',
      once: true,
    }
  });

  /* Premium scale on scroll */
  gsap.to('#premiumImgWrap img', {
    scale: 1.08,
    ease: 'none',
    scrollTrigger: {
      trigger: '#premium-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    }
  });

  /* Categories */
  gsap.from(qsa('.cat-tile'), {
    opacity: 0,
    scale: 0.92,
    duration: 0.7,
    ease: 'power3.out',
    stagger: 0.07,
    scrollTrigger: {
      trigger: '#catsGrid',
      start: 'top 88%',
      once: true,
    }
  });

  /* About section */
  gsap.from('#aboutImgCol', {
    opacity: 0,
    x: -60,
    duration: 1.0,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top 80%',
      once: true,
    }
  });
  gsap.from('#aboutTextCol > *', {
    opacity: 0,
    x: 50,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.1,
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top 75%',
      once: true,
    }
  });

  /* Instagram gallery */
  gsap.from(qsa('.ig-tile'), {
    opacity: 0,
    scale: 0.88,
    duration: 0.6,
    ease: 'power3.out',
    stagger: 0.06,
    scrollTrigger: {
      trigger: '#igGallery',
      start: 'top 85%',
      once: true,
    }
  });

  /* Contact section */
  gsap.from('#contactInfoCol > *', {
    opacity: 0,
    x: -40,
    duration: 0.7,
    ease: 'power3.out',
    stagger: 0.1,
    scrollTrigger: {
      trigger: '.contact-section',
      start: 'top 80%',
      once: true,
    }
  });
  gsap.from('#contactMapCol', {
    opacity: 0,
    x: 60,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact-section',
      start: 'top 80%',
      once: true,
    }
  });

  /* Footer glow */
  gsap.from('.footer-brand, .footer-nav-col', {
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: 'power3.out',
    stagger: 0.1,
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 90%',
      once: true,
    }
  });
}

/* ==============================================
   7. NAVBAR
   ============================================== */
function initNavbar() {
  const navbar = qs('#navbar');
  const hamburger = qs('#hamburger');
  const navLinks = qs('#navLinks');
  const links = qsa('.nav-link');

  /* Scroll opacity */
  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: self => {
      if (self.progress > 0) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  /* Active link highlight on scroll */
  const sections = qsa('section[id]');
  sections.forEach(sec => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 60%',
      end: 'bottom 40%',
      onEnter: () => updateActiveLink(sec.id),
      onEnterBack: () => updateActiveLink(sec.id),
    });
  });

  function updateActiveLink(id) {
    links.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + id);
    });
  }

  /* Mobile hamburger */
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.addEventListener('click', e => {
    if (e.target.classList.contains('nav-link')) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* ==============================================
   8. SEARCH
   ============================================== */
function initSearch() {
  const searchToggle = qs('#searchToggle');
  const searchClose  = qs('#searchClose');
  const searchPanel  = qs('#searchPanel');
  const searchOverlay= qs('#searchOverlay');
  const searchInput  = qs('#searchInput');
  const searchResults= qs('#searchResults');

  function openSearch() {
    searchPanel.classList.add('open');
    searchOverlay.classList.add('active');
    searchToggle.setAttribute('aria-expanded', 'true');
    setTimeout(() => searchInput.focus(), 300);
  }
  function closeSearch() {
    searchPanel.classList.remove('open');
    searchOverlay.classList.remove('active');
    searchToggle.setAttribute('aria-expanded', 'false');
    searchInput.value = '';
    searchResults.innerHTML = '';
  }

  searchToggle.addEventListener('click', openSearch);
  searchClose.addEventListener('click', closeSearch);
  searchOverlay.addEventListener('click', closeSearch);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { searchResults.innerHTML = ''; return; }
    const found = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.model.toLowerCase().includes(q) ||
      p.category.some(c => c.includes(q))
    );
    if (!found.length) {
      searchResults.innerHTML = `<div style="color:var(--text-muted);font-size:0.8rem;padding:12px">No results found for "${q}"</div>`;
      return;
    }
    searchResults.innerHTML = found.map(p => `
      <div class="search-result-item" data-id="${p.id}" role="button" tabindex="0">
        <img src="${p.image}" alt="${p.name}" class="search-result-img"/>
        <div>
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-brand">${p.brand} · ${fmt(p.price)}</div>
        </div>
      </div>
    `).join('');

    qsa('.search-result-item', searchResults).forEach(el => {
      el.addEventListener('click', () => {
        const prod = PRODUCTS.find(p => p.id === el.dataset.id);
        if (prod) { closeSearch(); openProductModal(prod); }
      });
    });
  });
}

/* ==============================================
   9. PRODUCTS GRID
   ============================================== */
function buildProductCard(p) {
  const disc = p.priceOld ? pct(p.priceOld, p.price) : '';
  return `
    <article class="product-card" data-id="${p.id}" data-cats='${JSON.stringify(p.category)}' role="listitem" tabindex="0" aria-label="${p.name} by ${p.brand}">
      <div class="product-card-img-wrap">
        ${p.badge ? `<div class="product-card-badge">${p.badge}</div>` : ''}
        <img src="${p.image}" alt="${p.name}" class="product-card-img" loading="lazy"/>
        <div class="product-card-sweep" aria-hidden="true"></div>
        <div class="product-card-info-overlay">
          <div class="pci-quick-view">Quick View →</div>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-brand">${p.brand}</div>
        <div class="product-card-name">${p.name}</div>
        <div class="product-card-desc">${p.description}</div>
        <div class="product-card-price-row">
          <div class="product-card-price">${fmt(p.price)}</div>
          ${p.priceOld ? `<div class="product-card-price-old">${fmt(p.priceOld)}</div>` : ''}
          ${disc ? `<div class="product-card-discount">${disc}</div>` : ''}
        </div>
      </div>
    </article>
  `;
}

function buildModal(p) {
  const specsHtml = Object.entries(p.specs).map(([k, v]) =>
    `<div class="modal-spec-row"><div class="modal-spec-key">${k}</div><div class="modal-spec-val">${v}</div></div>`
  ).join('');

  return `
    <div class="modal-img-side">
      <img src="${p.image}" alt="${p.name}" loading="eager"/>
    </div>
    <div class="modal-detail-side">
      <div class="modal-brand">${p.brand}</div>
      <div class="modal-name">${p.name}</div>
      <div class="modal-price">${fmt(p.price)}${p.priceOld ? ` <span style="font-size:1rem;color:var(--text-muted);text-decoration:line-through">${fmt(p.priceOld)}</span>` : ''}</div>
      <div class="modal-desc">${p.description}</div>
      <div class="modal-specs">
        <div style="font-size:0.6rem;letter-spacing:0.2em;color:var(--gold);text-transform:uppercase;margin-bottom:12px">Specifications</div>
        ${specsHtml}
      </div>
      <div class="modal-actions">
        <a href="https://wa.me/917436823410?text=Hi%2C%20I%27m%20interested%20in%20${encodeURIComponent(p.name)}" target="_blank" rel="noopener" class="modal-btn modal-btn-primary">ENQUIRE NOW (WhatsApp)</a>
        <a href="tel:7436823410" class="modal-btn modal-btn-secondary">CALL STORE</a>
        <a href="https://maps.google.com/?q=Saheed+Nagar+Bhubaneswar+Odisha" target="_blank" rel="noopener" class="modal-btn modal-btn-secondary">GET DIRECTIONS</a>
      </div>
    </div>
  `;
}

function openProductModal(p) {
  const modal   = qs('#productModal');
  const content = qs('#modalContent');
  content.innerHTML = buildModal(p);
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  gsap.fromTo(qs('.modal-inner'), { opacity: 0, scale: 0.92, y: 20 }, {
    opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'power3.out'
  });
}

function closeProductModal() {
  const modal = qs('#productModal');
  gsap.to(qs('.modal-inner'), {
    opacity: 0, scale: 0.92, y: 20, duration: 0.25, ease: 'power2.in',
    onComplete: () => {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  });
}

function initProductsGrid() {
  const grid = qs('#productsGrid');
  if (!grid) return;

  function render(filter = 'all') {
    const filtered = filter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category.includes(filter));

    grid.innerHTML = filtered.map(buildProductCard).join('');

    /* Bind click & keyboard open */
    qsa('.product-card', grid).forEach(card => {
      const open = () => {
        const p = PRODUCTS.find(x => x.id === card.dataset.id);
        if (p) openProductModal(p);
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') open(); });
    });

    /* Re-animate on filter */
    gsap.fromTo(qsa('.product-card', grid),
      { opacity: 0, y: 30, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'power3.out', stagger: 0.05 }
    );
  }

  render();

  /* Filter buttons */
  qsa('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    });
  });

  /* Modal close */
  qs('#modalClose').addEventListener('click', closeProductModal);
  qs('#modalOverlay').addEventListener('click', closeProductModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && qs('#productModal').style.display !== 'none') closeProductModal();
  });
}

/* ==============================================
   10. CATEGORY TILES → filter collection
   ============================================== */
function initCategoryTiles() {
  qsa('.cat-tile').forEach(tile => {
    const activate = () => {
      const filter = tile.dataset.filter;
      const target = qs('#collection-section');
      if (!target) return;

      /* Activate filter button */
      qsa('.filter-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === filter);
      });

      /* Re-render */
      const allBtn = qsa('.filter-btn').find(b => b.dataset.filter === filter);
      if (allBtn) allBtn.click();

      /* Smooth scroll */
      lenis?.scrollTo(target, { offset: -80, duration: 1.4 });
    };

    tile.addEventListener('click', activate);
    tile.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') activate(); });
  });
}

/* ==============================================
   11. CUSTOM CURSOR
   ============================================== */
function initCursor() {
  if (isTouch()) return;

  const cursor    = qs('#cursor');
  const cursorDot = qs('#cursorDot');
  if (!cursor || !cursorDot) return;

  let mx = 0, my = 0;
  let cx = 0, cy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    gsap.set(cursorDot, { x: mx, y: my });
  });

  /* Lag for ring cursor */
  function moveCursor() {
    cx += (mx - cx) * 0.12;
    cy += (my - cy) * 0.12;
    gsap.set(cursor, { x: cx, y: cy });
    requestAnimationFrame(moveCursor);
  }
  moveCursor();

  /* Hover states */
  const hoverEls = 'a, button, .product-card, .brand-card, .cat-tile, .ig-tile, .contact-card, .filter-btn';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverEls)) cursor.classList.add('hovering');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverEls)) cursor.classList.remove('hovering');
  });
}

/* ==============================================
   12. MAGNETIC BUTTONS
   ============================================== */
function initMagneticButtons() {
  if (isTouch() || isMobile()) return;

  qsa('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const bx = e.clientX - rect.left - rect.width / 2;
      const by = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, {
        x: bx * 0.25,
        y: by * 0.25,
        duration: 0.3,
        ease: 'power2.out',
      });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

/* ==============================================
   13. 3D TILT CARDS
   ============================================== */
function initTiltCards() {
  if (isTouch() || isMobile()) return;

  qsa('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const maxTilt = 6;
      gsap.to(card, {
        rotationY: x * maxTilt,
        rotationX: -y * maxTilt,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 1000,
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotationY: 0,
        rotationX: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.4)',
      });
    });
  });
}

/* ==============================================
   14. SMOOTH SCROLL FOR NAV LINKS
   ============================================== */
function initSmoothScroll() {
  qsa('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = qs(href);
      if (!target) return;
      e.preventDefault();
      lenis?.scrollTo(target, { offset: -70, duration: 1.4, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    });
  });
}

/* ==============================================
   15. NAVBAR QUICK SCROLL TO TOP
   ============================================== */
function initLogoClick() {
  qs('#navLogo')?.addEventListener('click', e => {
    e.preventDefault();
    lenis?.scrollTo(0, { duration: 1.5 });
  });
}

/* ==============================================
   MAIN INIT
   ============================================== */
document.addEventListener('DOMContentLoaded', () => {
  /* Check session for returning visitor */
  const hasSeenIntro = sessionStorage.getItem('timexworld_intro_seen');

  /* Always init particles for intro */
  const stopIntroParticles = initIntroParticles();

  function afterIntro() {
    /* Mark seen */
    sessionStorage.setItem('timexworld_intro_seen', '1');

    /* Init all homepage functionality */
    initLenis();
    initParticles();
    initNavbar();
    initSearch();
    initProductsGrid();
    initCategoryTiles();
    initCursor();
    initHomeAnimations();
    initMagneticButtons();
    initTiltCards();
    initSmoothScroll();
    initLogoClick();

    /* Refresh ScrollTrigger after a moment */
    setTimeout(() => ScrollTrigger.refresh(), 300);
  }

  if (hasSeenIntro) {
    runShortIntro(afterIntro);
  } else {
    runCinematicIntro(afterIntro);
  }
});
