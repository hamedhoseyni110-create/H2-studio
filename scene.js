import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Clock,
  Color,
  DoubleSide,
  EdgesGeometry,
  ExtrudeGeometry,
  FrontSide,
  Group,
  IcosahedronGeometry,
  LatheGeometry,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshMatcapMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  Shape,
  SRGBColorSpace,
  TextureLoader,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/* ==========================================================================
   1. Project Catalog (Lazy-loaded cover images — zero bloat in JS bundle)
   ========================================================================== */
const TABS = {
  projects: [
    {
      id: 'hyperhelz',
      poster: 'assets/images/sample-hyperhelz-v2.webp',
      video: 'assets/videos/sample-hyperhelz-scroll.mp4',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/interactive-brochure-samples/hyper-helz-site/',
      glowRgb: '34, 232, 138',
      tint: [0.14, 0.92, 0.56],
    },
    {
      id: 'aria',
      poster: 'assets/images/sample-tasisat-aria.webp',
      video: 'assets/videos/sample-tasisat-aria.mp4',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/interactive-brochure-samples/tasisat-aria-demo/',
      glowRgb: '56, 214, 255',
      tint: [0.22, 0.86, 1.00],
    },
    {
      id: 'ramin',
      poster: 'assets/images/sample-ramin-cover.webp',
      video: 'assets/videos/sample-ramin.mp4',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/ramin-berger/',
      glowRgb: '255, 172, 54',
      tint: [1.00, 0.68, 0.22],
    },
    {
      id: 'coffeenozhe',
      poster: 'assets/images/sample-nozhe.webp',
      video: 'assets/videos/sample-nozhe.mp4',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/coffee-nozhe/',
      glowRgb: '251, 146, 60',
      tint: [0.98, 0.57, 0.24],
    },
    {
      id: 'noir',
      poster: 'assets/images/sample-noir.webp',
      video: 'assets/videos/sample-noir.mp4',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/interactive-brochure-samples/noir/',
      glowRgb: '212, 175, 55',
      tint: [0.83, 0.69, 0.22],
    },
    {
      id: 'gym',
      poster: 'assets/images/sample-gym.webp',
      video: 'assets/videos/sample-gym.mp4',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/gym-site-demo/',
      glowRgb: '52, 211, 153',
      tint: [0.20, 0.83, 0.60],
    },
    {
      id: 'satpa',
      poster: 'assets/images/sample-satpa.webp',
      video: '',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/interactive-brochure-samples/satpa-hero/',
      glowRgb: '251, 191, 36',
      tint: [0.98, 0.75, 0.14],
    },
    {
      id: 'parsgold',
      poster: 'assets/images/sample-pars-gold.webp',
      video: 'assets/videos/sample-pars-gold.mp4',
      preload: 'none',
      live: '',
      glowRgb: '245, 158, 11',
      tint: [0.96, 0.62, 0.04],
    },
  ],
  webapps: [
    {
      id: 'loyalty',
      poster: 'assets/images/sample-loyalty.webp',
      video: 'assets/videos/sample-loyalty.mp4',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/interactive-brochure-samples/loyalty-club/',
      glowRgb: '176, 98, 255',
      tint: [0.69, 0.38, 1.00],
    },
    {
      id: 'hala',
      poster: 'assets/images/sample-hala.webp',
      video: 'assets/videos/sample-hala.mp4',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/hala-football-analytics/',
      glowRgb: '129, 140, 248',
      tint: [0.51, 0.55, 0.97],
    },
    {
      id: 'nozheapp',
      poster: 'assets/images/sample-nozhe-app.webp',
      video: '',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/interactive-brochure-samples/nozhe-app/',
      glowRgb: '45, 212, 191',
      tint: [0.18, 0.83, 0.75],
    },
    {
      id: 'ramiclub',
      poster: 'assets/images/sample-rami-club.webp',
      video: '',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/interactive-brochure-samples/rami-burger-club-demo/',
      glowRgb: '251, 146, 60',
      tint: [0.98, 0.57, 0.24],
    },
    {
      id: 'rakht',
      poster: 'assets/images/sample-rakht.jpg',
      video: '',
      preload: 'none',
      live: 'https://hamedhoseyni110-create.github.io/interactive-brochure-samples/rakht-v2/',
      glowRgb: '232, 163, 61',
      tint: [0.91, 0.64, 0.24],
    },
  ],
  motion: [
    { id: 'qatre', poster: 'assets/images/sample-qatre.webp', video: 'assets/videos/sample-qatre-full.mp4', preload: 'none', live: '', glowRgb: '34, 211, 238', tint: [0.13, 0.83, 0.93] },
    { id: 'banger', poster: 'assets/images/sample-banger.webp', video: 'assets/videos/sample-banger-full.mp4', preload: 'none', live: '', glowRgb: '244, 114, 182', tint: [0.96, 0.45, 0.71] },
    { id: 'nozhe', poster: 'assets/images/sample-nozhe.webp', video: 'assets/videos/sample-nozhe-full.mp4', preload: 'none', live: 'https://hamedhoseyni110-create.github.io/coffee-nozhe/', glowRgb: '251, 146, 60', tint: [0.98, 0.57, 0.24] },
    { id: 'parfum', poster: 'assets/images/sample-parfum.webp', video: 'assets/videos/sample-parfum-full.mp4', preload: 'none', live: '', glowRgb: '212, 175, 55', tint: [0.83, 0.69, 0.22] },
    { id: 'prism', poster: 'assets/images/sample-prism.webp', video: 'assets/videos/sample-prism-full.mp4', preload: 'none', live: '', glowRgb: '56, 189, 248', tint: [0.22, 0.74, 0.97] },
    { id: 'gta', poster: 'assets/images/sample-gta.webp', video: 'assets/videos/sample-gta-full.mp4', preload: 'none', live: '', glowRgb: '232, 121, 249', tint: [0.91, 0.47, 0.98] },
    { id: 'wpadmin', poster: 'assets/images/sample-wp-admin.jpg', video: 'assets/videos/sample-wp-admin.mp4', preload: 'none', live: '', glowRgb: '96, 165, 250', tint: [0.38, 0.65, 0.98] },
  ],
};

function getLocalizedItem(tabKey, idx) {
  const list = TABS[tabKey] || TABS.projects;
  const base = list[idx] || list[0];
  const lang = typeof window.H2GetLang === 'function' ? window.H2GetLang() : 'fa';
  const dict = window.H2I18N?.[lang] || window.H2I18N?.fa || {};
  const meta = dict?.items?.[tabKey]?.[base.id] || {};
  return {
    id: base.id,
    title: meta.title || base.id,
    short: meta.short || meta.title || base.id,
    tag: meta.tag || '',
    desc: meta.desc || '',
    poster: base.poster,
    video: base.video,
    preload: base.preload,
    live: base.live,
    glowRgb: base.glowRgb || '117, 217, 199',
    tint: base.tint || [0.46, 0.85, 0.78],
  };
}

/* ==========================================================================
   2. Lenis Smooth Scroll + GSAP ScrollTrigger
   ========================================================================== */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;

if (!reducedMotion) {
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.2,
  });
  window.H2Lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href && href.length > 1) {
      if (href === '#projects') hydrateOrbitImages();
      if (href === '#top') {
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(target, { offset: href === '#projects' ? 0 : -88 });
        } else {
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      }
    }
  });
});

/* ==========================================================================
   3. 3D Orbital Glass Project Cards + Central Focus + Per-Project Color Auras
   ========================================================================== */
let activeTab = 'projects';
let orbitTrigger = null;
let orbitMediaHydrated = false;

function hydrateOrbitImages() {
  orbitMediaHydrated = true;
  document.querySelectorAll('.orbit-card-media img[data-src]').forEach((img) => {
    img.src = img.dataset.src;
    img.removeAttribute('data-src');
  });
}

const orbitState = {
  targetProgress: 0,
  currentProgress: 0,
  activeIndex: 0,
  activeTint: new Color(0.14, 0.92, 0.56),
  targetTint: new Color(0.14, 0.92, 0.56),
  orbitPresence: 0,
  cards: [],
  pills: [],
  items: [],
};

function scrollToOrbitIndex(idx) {
  hydrateOrbitImages();
  const runway = document.getElementById('orbit-runway');
  if (!runway) return;
  const count = orbitState.items.length;
  const maxScrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
  const ratio = count > 1 ? idx / (count - 1) : 0;
  const targetY = runway.getBoundingClientRect().top + window.scrollY + maxScrollable * ratio;
  if (lenis) {
    lenis.scrollTo(targetY, { duration: 1.0 });
  } else {
    window.scrollTo({ top: targetY, behavior: reducedMotion ? 'auto' : 'smooth' });
  }
}

function renderCurvedCards(tabKey) {
  const track = document.getElementById('curved-cards-track');
  const pillsWrap = document.getElementById('orbit-nav-pills');
  const runway = document.getElementById('orbit-runway');
  if (!track) return;

  if (orbitTrigger) {
    orbitTrigger.kill();
    orbitTrigger = null;
  }

  const list = TABS[tabKey] || TABS.projects;
  const lang = typeof window.H2GetLang === 'function' ? window.H2GetLang() : 'fa';
  const dict = window.H2I18N?.[lang] || window.H2I18N?.fa || {};
  const playLabel = dict['orbit.play'] || 'پخش پیش‌نمایش';
  const liveLabel = dict['orbit.live'] || 'مشاهده سایت زنده ↗';

  track.textContent = '';
  if (pillsWrap) pillsWrap.textContent = '';

  orbitState.cards = [];
  orbitState.pills = [];
  orbitState.items = [];
  orbitState.targetProgress = 0;
  orbitState.currentProgress = 0;
  orbitState.activeIndex = 0;

  list.forEach((_, idx) => {
    const item = getLocalizedItem(tabKey, idx);
    orbitState.items.push(item);

    const card = document.createElement('article');
    card.className = 'orbit-glass-card';
    card.style.setProperty('--card-glow-rgb', item.glowRgb);
    card.dataset.orbitIndex = String(idx);

    const shell = document.createElement('div');
    shell.className = 'orbit-card-shell';

    const media = document.createElement('div');
    media.className = 'orbit-card-media';
    const img = document.createElement('img');
    img.alt = item.title;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.fetchPriority = 'low';
    if (orbitMediaHydrated) {
      img.src = item.poster;
    } else {
      img.dataset.src = item.poster;
    }
    media.appendChild(img);

    const body = document.createElement('div');
    body.className = 'orbit-card-body';

    const num = document.createElement('span');
    num.className = 'orbit-card-num';
    num.dir = 'ltr';
    num.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;

    const h3 = document.createElement('h3');
    h3.className = 'orbit-card-title';
    h3.textContent = item.title;

    const desc = document.createElement('p');
    desc.className = 'orbit-card-desc';
    desc.textContent = item.desc;

    body.append(num, h3, desc);

    const actions = document.createElement('div');
    actions.className = 'orbit-card-actions';

    if (item.video) {
      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'btn btn-prism btn-sm';
      playBtn.textContent = playLabel;
      playBtn.addEventListener('click', () => {
        if (typeof window.H2OpenLightbox === 'function') window.H2OpenLightbox(item);
      });
      actions.appendChild(playBtn);
    }

    if (item.live) {
      const liveLink = document.createElement('a');
      liveLink.href = item.live;
      liveLink.className = item.video ? 'btn btn-glass btn-sm' : 'btn btn-prism btn-sm';
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.textContent = tabKey === 'webapps' ? (dict['orbit.openApp'] || liveLabel) : liveLabel;
      actions.appendChild(liveLink);
    }

    shell.append(media, body, actions);
    card.appendChild(shell);

    card.addEventListener('click', (e) => {
      if (e.target.closest('button, a')) return;
      const focusVal = parseFloat(card.style.getPropertyValue('--focus') || '0');
      if (focusVal < 0.78) scrollToOrbitIndex(idx);
    });

    track.appendChild(card);
    orbitState.cards.push(card);

    if (pillsWrap) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `orbit-nav-pill${idx === 0 ? ' is-active' : ''}`;
      pill.style.setProperty('--pill-rgb', item.glowRgb);
      pill.textContent = item.short;
      pill.addEventListener('click', () => scrollToOrbitIndex(idx));
      pillsWrap.appendChild(pill);
      orbitState.pills.push(pill);
    }
  });

  if (orbitState.items[0]) {
    const t0 = orbitState.items[0].tint;
    orbitState.targetTint.setRGB(t0[0], t0[1], t0[2]);
    orbitState.activeTint.copy(orbitState.targetTint);
  }

  if (runway) {
    runway.style.minBlockSize = `${Math.max(240, list.length * 46)}svh`;
    orbitTrigger = ScrollTrigger.create({
      trigger: runway,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate(self) {
        orbitState.targetProgress = self.progress * Math.max(0, list.length - 1);
      },
    });
  }

  updateOrbitCards(0, 0, 1);
  ScrollTrigger.refresh();
}

function updateOrbitCards(px, py, dt) {
  const cards = orbitState.cards;
  const count = cards.length;
  if (!count) return;

  const isMob = window.innerWidth <= 768;
  const smooth = dt >= 1 ? 1 : 1 - Math.exp(-dt * (isMob ? 12.0 : 7.5));
  orbitState.currentProgress = MathUtils.lerp(
    orbitState.currentProgress,
    orbitState.targetProgress,
    smooth
  );

  const isRtl = document.documentElement.dir === 'rtl';
  const rx = isMob ? Math.max(window.innerWidth * 0.98, 360) : Math.min(window.innerWidth * 0.36, 480);
  const rz = isMob ? 150 : 360;
  const yStep = 152;

  let bestIdx = 0;
  let bestFocus = -1;

  for (let i = 0; i < count; i++) {
    const delta = i - orbitState.currentProgress;
    let focus;
    let x;
    let y;
    let z;
    let rotY;
    let rotX;
    let rotZ;
    let scale;
    let opacity;

    if (isMob) {
      const absD = Math.abs(delta);
      const dir = isRtl ? -1 : 1;
      focus = Math.max(0, 1 - absD * 1.9);
      x = delta * dir * rx;
      y = absD * 14;
      z = -absD * rz;
      rotY = Math.max(-18, Math.min(18, -delta * dir * 20));
      rotX = 0;
      rotZ = 0;
      scale = 0.88 + focus * 0.12;
      if (absD <= 0.24) {
        opacity = 1;
      } else if (absD < 0.70) {
        const t = (absD - 0.24) / 0.46;
        opacity = Math.pow(1 - t, 1.6);
      } else {
        opacity = 0;
      }
    } else {
      const angle = delta * 0.94;
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);
      focus = Math.exp(-delta * delta * 1.35);

      x = sinA * rx + px * 26 * focus;
      y = -delta * yStep - 12 * focus + py * 14 * focus;
      z = (cosA - 1) * rz - Math.abs(delta) * 115 + focus * 42;

      rotY = -sinA * 50 + px * 11 * focus;
      rotX = delta * 10 - py * 7 * focus;
      rotZ = -sinA * 7.5;
      scale = 0.50 + Math.pow(focus, 1.25) * 0.54;
      opacity =
        Math.abs(delta) > 2.35
          ? 0
          : Math.min(1, 0.22 + Math.pow(focus, 1.15) * 0.78);
    }

    const card = cards[i];
    card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    card.style.opacity = opacity.toFixed(3);
    card.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
    card.style.pointerEvents = opacity < 0.08 ? 'none' : 'auto';
    card.style.zIndex = String(Math.round(focus * 100));
    card.style.setProperty('--focus', focus.toFixed(3));
    card.style.setProperty('--mx', `${(50 + px * 26).toFixed(1)}%`);
    card.style.setProperty('--my', `${(38 - py * 24).toFixed(1)}%`);

    if (focus > bestFocus) {
      bestFocus = focus;
      bestIdx = i;
    }
  }

  if (bestIdx !== orbitState.activeIndex) {
    orbitState.activeIndex = bestIdx;
    const activeItem = orbitState.items[bestIdx];
    if (activeItem) {
      orbitState.targetTint.setRGB(activeItem.tint[0], activeItem.tint[1], activeItem.tint[2]);
    }
    const activePill = orbitState.pills[bestIdx];
    const pillsWrap = document.getElementById('orbit-nav-pills');
    if (activePill && pillsWrap && pillsWrap.scrollWidth > pillsWrap.clientWidth) {
      const wrapRect = pillsWrap.getBoundingClientRect();
      const pillRect = activePill.getBoundingClientRect();
      const deltaX = (pillRect.left + pillRect.width / 2) - (wrapRect.left + wrapRect.width / 2);
      pillsWrap.scrollBy({ left: deltaX, behavior: 'smooth' });
    }
  }

  orbitState.activeTint.lerp(orbitState.targetTint, Math.min(1, dt * 5.5));

  for (let i = 0; i < count; i++) {
    cards[i].classList.toggle('is-focused', i === bestIdx);
    if (orbitState.pills[i]) {
      orbitState.pills[i].classList.toggle('is-active', i === bestIdx);
    }
  }
}

ScrollTrigger.create({
  trigger: '#projects',
  start: 'top 85%',
  end: 'bottom 20%',
  scrub: true,
  onUpdate(self) {
    const p = self.progress;
    if (p < 0.10) {
      orbitState.orbitPresence = p / 0.10;
    } else if (p > 0.86) {
      orbitState.orbitPresence = Math.max(0, 1.0 - (p - 0.86) / 0.14);
    } else {
      orbitState.orbitPresence = 1.0;
    }
  },
  onLeave() {
    orbitState.orbitPresence = 0;
  },
  onLeaveBack() {
    orbitState.orbitPresence = 0;
  },
});

function setActiveTab(tabKey) {
  hydrateOrbitImages();
  const runway = document.getElementById('orbit-runway');
  const wasScrolledInside = Boolean(runway && runway.getBoundingClientRect().top < -2);
  activeTab = Object.prototype.hasOwnProperty.call(TABS, tabKey) ? tabKey : 'projects';
  document.querySelectorAll('[data-orbit-tab]').forEach((btn) => {
    btn.setAttribute('aria-selected', btn.dataset.orbitTab === activeTab ? 'true' : 'false');
  });
  renderCurvedCards(activeTab);
  if (wasScrolledInside && runway) {
    const startY = Math.max(0, runway.getBoundingClientRect().top + window.scrollY);
    if (lenis) {
      lenis.scrollTo(startY, { immediate: true });
    } else {
      window.scrollTo({ top: startY, behavior: 'auto' });
    }
    orbitState.targetProgress = 0;
    orbitState.currentProgress = 0;
    updateOrbitCards(0, 0, 1);
    ScrollTrigger.refresh();
  }
}

document.querySelectorAll('[data-orbit-tab]').forEach((btn) => {
  btn.addEventListener('click', () => setActiveTab(btn.dataset.orbitTab));
});

window.addEventListener('h2:switch-tab', (e) => {
  if (e.detail?.tab) setActiveTab(e.detail.tab);
});

window.addEventListener('h2:lang', () => {
  const prevProgress = orbitState.targetProgress;
  renderCurvedCards(activeTab);
  orbitState.targetProgress = prevProgress;
  orbitState.currentProgress = prevProgress;
  updateOrbitCards(0, 0, 1);
});

renderCurvedCards('projects');

const projectsSectionEl = document.getElementById('projects');
if (projectsSectionEl && 'IntersectionObserver' in window) {
  const orbitObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        hydrateOrbitImages();
        orbitObserver.disconnect();
      }
    },
    { rootMargin: '0px 0px', threshold: 0.01 }
  );
  orbitObserver.observe(projectsSectionEl);
} else {
  hydrateOrbitImages();
}

/* ==========================================================================
   4. Photorealistic Diamond-Cut Refractive Crystal "H2" (Chromatic Dispersion)
   ========================================================================== */
const STUDIO_PRISM_ENV_GLSL = /* glsl */ `
  vec3 studioPrismEnv(vec3 dir, float t) {
    vec3 d = normalize(dir);
    float stripCyan = pow(max(0.0, dot(d, normalize(vec3(-0.75, 0.55, 0.35)))), 5.0);
    float stripCyan2 = pow(max(0.0, dot(d, normalize(vec3(0.45, -0.70, 0.55)))), 6.0);
    float stripViolet = pow(max(0.0, dot(d, normalize(vec3(0.75, 0.40, -0.45)))), 4.0);
    float stripMag = pow(max(0.0, dot(d, normalize(vec3(-0.35, -0.78, -0.40)))), 5.0);
    float keyWhite = pow(max(0.0, dot(d, normalize(vec3(0.28, 0.82, 0.50)))), 14.0);

    float wave = 0.5 + 0.5 * sin(d.x * 3.5 + d.y * 2.5 - t * 0.7);
    vec3 col = vec3(0.05, 0.96, 1.00) * (stripCyan * 1.75 + stripCyan2 * 1.25);
    col += vec3(0.46, 0.24, 1.00) * stripViolet * (0.95 + 0.35 * wave);
    col += vec3(0.98, 0.28, 0.88) * stripMag * (1.05 + 0.3 * (1.0 - wave));
    col += vec3(0.92, 0.96, 1.00) * keyWhite * 1.45;
    return col;
  }
`;

function createCrystalH2Materials(texCrystal, texPrismatic, texViolet, shared) {
  const injectVertexLocalPos = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vH2LocalPos;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vH2LocalPos = position;`
      );
  };

  // Pass 1: Internal Back-Face Refraction (3-channel chromatic dispersion + caustics)
  const backMat = new MeshMatcapMaterial({
    matcap: texPrismatic,
    side: BackSide,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  backMat.customProgramCacheKey = () => 'h2-refract-back';

  backMat.onBeforeCompile = (shader) => {
    shader.uniforms.uMatcapPrism = { value: texPrismatic };
    shader.uniforms.uMatcapViolet = { value: texViolet };
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uScroll = shared.uScroll;
    shader.uniforms.uHeroFade = shared.uHeroFade;
    shader.uniforms.uLightMode = shared.uLightMode;
    shader.uniforms.uPointer = shared.uPointer;

    injectVertexLocalPos(shader);

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uMatcapPrism;
        uniform sampler2D uMatcapViolet;
        uniform float uTime;
        uniform float uScroll;
        uniform float uHeroFade;
        uniform float uLightMode;
        uniform vec2 uPointer;
        varying vec3 vH2LocalPos;
        ${STUDIO_PRISM_ENV_GLSL}`
      )
      .replace(
        '#include <dithering_fragment>',
        `
        vec3 bV = normalize(vViewPosition);
        vec3 bN = normalize(normal);
        vec3 bI = -bV;

        // 3-channel Optical Chromatic Dispersion
        vec3 rR = refract(bI, -bN, 1.0 / 1.46);
        vec3 rG = refract(bI, -bN, 1.0 / 1.52);
        vec3 rB = refract(bI, -bN, 1.0 / 1.59);
        if (dot(rG, rG) < 0.001) rG = reflect(bI, -bN);
        if (dot(rR, rR) < 0.001) rR = rG;
        if (dot(rB, rB) < 0.001) rB = rG;

        vec3 envRefract = vec3(
          studioPrismEnv(rR, uTime).r,
          studioPrismEnv(rG, uTime).g,
          studioPrismEnv(rB, uTime).b
        );

        vec3 bX = normalize(vec3(bV.z, 0.0, -bV.x));
        vec3 bY = cross(bV, bX);
        vec2 bUv = vec2(dot(bX, bN), dot(bY, bN)) * 0.49 + 0.5;
        vec2 bShift = vec2(0.038 * sin(uTime * 0.6 + uPointer.x), 0.038 * cos(uTime * 0.5 + uPointer.y));
        vec3 bPrism = vec3(
          texture2D(uMatcapPrism, clamp(bUv + bShift, 0.02, 0.98)).r,
          texture2D(uMatcapPrism, clamp(bUv, 0.02, 0.98)).g,
          texture2D(uMatcapPrism, clamp(bUv - bShift, 0.02, 0.98)).b
        );
        vec3 bViolet = texture2D(uMatcapViolet, clamp(bUv - bShift * 0.6, 0.02, 0.98)).rgb;

        float bNdotV = clamp(abs(dot(bN, bV)), 0.0, 1.0);
        float bFacet = pow(1.0 - bNdotV, 1.35);

        float grad = clamp(0.5 + 0.48 * sin(vH2LocalPos.x * 1.35 - vH2LocalPos.y * 0.9 + bN.x * 1.1 - uTime * 0.5), 0.0, 1.0);
        vec3 causticTint = grad < 0.5
          ? mix(vec3(0.05, 0.96, 1.00), vec3(0.52, 0.28, 1.00), grad * 2.0)
          : mix(vec3(0.52, 0.28, 1.00), vec3(0.98, 0.28, 0.88), (grad - 0.5) * 2.0);

        vec3 backCol = envRefract * 0.68 + mix(bPrism, bViolet, 0.35) * 0.45 + causticTint * (0.28 + bFacet * 0.45);
        float backAlpha = clamp(0.18 + bFacet * 0.62, 0.16, 0.82) * mix(1.0, 0.42, uLightMode) * uHeroFade;
        gl_FragColor = vec4(backCol, backAlpha);
        #include <dithering_fragment>
        `
      );
  };

  // Pass 2: Outer Polished Crystal Shell (Schlick Fresnel + Chromatic Dispersion + Diamond Specular)
  const frontMat = new MeshMatcapMaterial({
    matcap: texCrystal,
    side: FrontSide,
    transparent: true,
    depthWrite: false,
  });
  frontMat.customProgramCacheKey = () => 'h2-refract-front';

  frontMat.onBeforeCompile = (shader) => {
    shader.uniforms.uMatcapCrystal = { value: texCrystal };
    shader.uniforms.uMatcapPrism = { value: texPrismatic };
    shader.uniforms.uMatcapViolet = { value: texViolet };
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uScroll = shared.uScroll;
    shader.uniforms.uHeroFade = shared.uHeroFade;
    shader.uniforms.uLightMode = shared.uLightMode;
    shader.uniforms.uPointer = shared.uPointer;

    injectVertexLocalPos(shader);

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uMatcapCrystal;
        uniform sampler2D uMatcapPrism;
        uniform sampler2D uMatcapViolet;
        uniform float uTime;
        uniform float uScroll;
        uniform float uHeroFade;
        uniform float uLightMode;
        uniform vec2 uPointer;
        varying vec3 vH2LocalPos;
        ${STUDIO_PRISM_ENV_GLSL}`
      )
      .replace(
        '#include <dithering_fragment>',
        `
        vec3 gV = normalize(vViewPosition);
        vec3 gN = normalize(normal);
        vec3 gI = -gV;
        vec3 gX = normalize(vec3(gV.z, 0.0, -gV.x));
        vec3 gY = cross(gV, gX);
        vec2 gUv = vec2(dot(gX, gN), dot(gY, gN)) * 0.49 + 0.5;

        // 3-Channel Chromatic Dispersion (R/G/B refractive indices) + Mirror Reflection
        vec3 reflDir = reflect(gI, gN);
        vec3 refrR = refract(gI, gN, 1.0 / 1.46);
        vec3 refrG = refract(gI, gN, 1.0 / 1.52);
        vec3 refrB = refract(gI, gN, 1.0 / 1.59);
        if (dot(refrG, refrG) < 0.001) refrG = reflDir;
        if (dot(refrR, refrR) < 0.001) refrR = refrG;
        if (dot(refrB, refrB) < 0.001) refrB = refrG;

        vec3 envRefr = vec3(
          studioPrismEnv(refrR, uTime).r,
          studioPrismEnv(refrG, uTime).g,
          studioPrismEnv(refrB, uTime).b
        );
        vec3 envRefl = studioPrismEnv(reflDir, uTime + 0.8);

        vec2 cShift = vec2(0.034 * sin(uTime * 0.65 + uPointer.x), 0.034 * cos(uTime * 0.55 + uPointer.y));
        vec3 prismCol = vec3(
          texture2D(uMatcapPrism, clamp(gUv + cShift, 0.02, 0.98)).r,
          texture2D(uMatcapPrism, clamp(gUv, 0.02, 0.98)).g,
          texture2D(uMatcapPrism, clamp(gUv - cShift, 0.02, 0.98)).b
        );
        vec3 crystalCol = texture2D(uMatcapCrystal, clamp(gUv, 0.02, 0.98)).rgb;
        vec3 violetCol  = texture2D(uMatcapViolet, clamp(gUv - cShift * 0.6, 0.02, 0.98)).rgb;

        float ndotv = clamp(abs(dot(gN, gV)), 0.0, 1.0);
        float schlickF = 0.06 + 0.94 * pow(1.0 - ndotv, 3.2);
        float bevelGlow = smoothstep(0.95, 0.58, ndotv) * smoothstep(0.06, 0.34, ndotv);

        // Multi-light diamond specular glints
        vec3 L1 = normalize(vec3(0.65 + uPointer.x * 0.4, 0.85 + uPointer.y * 0.3, 0.88));
        vec3 L2 = normalize(vec3(-0.75, -0.45, 0.68));
        float spec1 = pow(max(dot(gN, normalize(L1 + gV)), 0.0), 84.0);
        float spec2 = pow(max(dot(gN, normalize(L2 + gV)), 0.0), 56.0);
        float spec = clamp(spec1 + spec2 * 0.78, 0.0, 1.0);

        float gradT = clamp(0.5 + 0.46 * sin(vH2LocalPos.x * 1.15 - vH2LocalPos.y * 0.75 + gN.x * 1.2 - uTime * 0.55 + uPointer.x * 0.6), 0.0, 1.0);
        vec3 flowTint = gradT < 0.5
          ? mix(vec3(0.05, 0.96, 1.00), vec3(0.46, 0.28, 1.00), gradT * 2.0)
          : mix(vec3(0.46, 0.28, 1.00), vec3(0.98, 0.32, 0.90), (gradT - 0.5) * 2.0);

        vec3 refrMix = mix(envRefr, prismCol * 1.15 + flowTint * 0.35, 0.46);
        vec3 reflMix = mix(envRefl, crystalCol * 0.65 + violetCol * 0.55, 0.42);
        vec3 outCol = mix(refrMix, reflMix * 1.35, clamp(schlickF * 0.92 + bevelGlow * 0.35, 0.0, 1.0));
        outCol = mix(outCol, outCol * 0.88, uLightMode * 0.5);
        outCol += vec3(0.95, 0.99, 1.00) * (spec * 1.55 + pow(1.0 - ndotv, 4.2) * mix(0.85, 0.42, uLightMode));

        float glassAlpha = clamp(0.14 + schlickF * 0.82 + bevelGlow * 0.45 + spec * 0.65, 0.14, 0.97) * uHeroFade;
        gl_FragColor = vec4(outCol, glassAlpha);
        #include <dithering_fragment>
        `
      );
  };

  return { backMat, frontMat };
}

const SPARKLE_VERT = /* glsl */ `
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vTwinkle;
  varying float vPhase;

  void main() {
    vPhase = aPhase;
    vTwinkle = 0.55 + 0.45 * sin(uTime * 2.1 + aPhase * 6.28318);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((24.0 + vTwinkle * 18.0) * uPixelRatio * (4.4 / max(-mvPos.z, 1.0)), 12.0, 56.0);
  }
`;

const SPARKLE_FRAG = /* glsl */ `
  precision highp float;
  uniform float uLightMode;
  uniform float uHeroFade;
  varying float vTwinkle;
  varying float vPhase;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float star = exp(-abs(p.x) * 24.0) * exp(-abs(p.y) * 3.4)
               + exp(-abs(p.y) * 24.0) * exp(-abs(p.x) * 3.4)
               + exp(-length(p) * 8.0) * 0.85;
    if (star < 0.03) discard;

    vec3 col = mix(vec3(0.42, 0.98, 1.0), vec3(0.98, 0.58, 0.96), fract(vPhase * 1.7));
    col = mix(col, vec3(1.0), clamp(star * 0.72, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(star * vTwinkle * mix(0.88, 0.42, uLightMode) * uHeroFade, 0.0, 1.0));
  }
`;

function createSculptedH2Group(backMat, frontMat, shared, pixelRatio) {
  // Tall emerald-cut faceted crystal "H"
  const hGeo = new ExtrudeGeometry(
    (() => {
      const s = new Shape();
      s.moveTo(-1.28, -0.82);
      s.lineTo(-0.92, -0.82);
      s.lineTo(-0.92, -0.15);
      s.lineTo(-0.40, -0.15);
      s.lineTo(-0.40, -0.82);
      s.lineTo(-0.06, -0.82);
      s.lineTo(-0.06, 0.82);
      s.lineTo(-0.40, 0.82);
      s.lineTo(-0.40, 0.16);
      s.lineTo(-0.92, 0.16);
      s.lineTo(-0.92, 0.82);
      s.lineTo(-1.28, 0.82);
      s.closePath();
      return s;
    })(),
    {
      depth: 0.56,
      bevelEnabled: true,
      bevelThickness: 0.11,
      bevelSize: 0.085,
      bevelOffset: 0,
      bevelSegments: 1,
      curveSegments: 12,
    }
  ).toNonIndexed();
  hGeo.computeVertexNormals();
  hGeo.translate(0, 0, -0.56 * 0.5 - 0.14);

  // Sleek jewel-sculpted crystal "2" overlapping right stem of "H"
  const twoGeo = new ExtrudeGeometry(
    (() => {
      const s = new Shape();
      s.moveTo(-0.10, 0.34);
      s.bezierCurveTo(0.02, 0.68, 0.44, 0.74, 0.78, 0.64);
      s.bezierCurveTo(1.12, 0.54, 1.22, 0.24, 1.12, -0.02);
      s.bezierCurveTo(1.02, -0.24, 0.76, -0.40, 0.38, -0.64);
      s.lineTo(1.18, -0.64);
      s.lineTo(1.18, -0.88);
      s.lineTo(-0.16, -0.88);
      s.lineTo(-0.16, -0.64);
      s.bezierCurveTo(0.28, -0.32, 0.62, -0.10, 0.72, 0.08);
      s.bezierCurveTo(0.80, 0.22, 0.72, 0.36, 0.56, 0.38);
      s.bezierCurveTo(0.38, 0.40, 0.26, 0.30, 0.20, 0.16);
      s.closePath();
      return s;
    })(),
    {
      depth: 0.54,
      bevelEnabled: true,
      bevelThickness: 0.10,
      bevelSize: 0.075,
      bevelOffset: 0,
      bevelSegments: 2,
      curveSegments: 24,
    }
  );
  twoGeo.translate(0, 0, -0.54 * 0.5 + 0.24);

  const isLight = shared.uLightMode.value > 0.5;
  // Whisper-subtle optical edge glint ONLY (no CAD wireframe box)
  const edgeFrontMat = new LineBasicMaterial({
    color: new Color('#e8ffff'),
    transparent: true,
    opacity: isLight ? 0.10 : 0.24,
    blending: AdditiveBlending,
    depthWrite: false,
    depthTest: true,
  });

  const group = new Group();

  const hBackMesh = new Mesh(hGeo, backMat);
  const twoBackMesh = new Mesh(twoGeo, backMat);
  hBackMesh.renderOrder = 2;
  twoBackMesh.renderOrder = 2;

  const hFrontMesh = new Mesh(hGeo, frontMat);
  const twoFrontMesh = new Mesh(twoGeo, frontMat);
  hFrontMesh.renderOrder = 3;
  twoFrontMesh.renderOrder = 3;

  const hFrontEdges = new LineSegments(new EdgesGeometry(hGeo, 32), edgeFrontMat);
  const twoFrontEdges = new LineSegments(new EdgesGeometry(twoGeo, 32), edgeFrontMat);
  hFrontEdges.renderOrder = 4;
  twoFrontEdges.renderOrder = 4;

  // 5 refined jewel corner sparkles
  const sparklePos = new Float32Array([
    -1.28,  0.82,  0.22,
    -1.28, -0.82,  0.22,
    -0.06,  0.82,  0.22,
     0.84,  0.60,  0.60,
     1.18, -0.88,  0.60,
  ]);
  const sparklePhase = new Float32Array([0.0, 0.26, 0.52, 0.16, 0.74]);
  const sparkleGeo = new BufferGeometry();
  sparkleGeo.setAttribute('position', new BufferAttribute(sparklePos, 3));
  sparkleGeo.setAttribute('aPhase', new BufferAttribute(sparklePhase, 1));

  const sparkleMat = new ShaderMaterial({
    vertexShader: SPARKLE_VERT,
    fragmentShader: SPARKLE_FRAG,
    uniforms: {
      uTime: shared.uTime,
      uPixelRatio: { value: pixelRatio },
      uLightMode: shared.uLightMode,
      uHeroFade: shared.uHeroFade,
    },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const sparkles = new Points(sparkleGeo, sparkleMat);
  sparkles.renderOrder = 5;

  const auraMat = new ShaderMaterial({
    uniforms: { uLightMode: shared.uLightMode, uHeroFade: shared.uHeroFade },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      precision highp float;
      uniform float uLightMode;
      uniform float uHeroFade;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5);
        float edgeFade = smoothstep(0.5, 0.14, d);
        float g = exp(-d * d * 11.5) * edgeFade;
        vec3 c1 = vec3(0.14, 0.92, 0.96);
        vec3 c2 = vec3(0.54, 0.34, 0.98);
        vec3 c3 = vec3(0.95, 0.38, 0.88);
        vec3 col = vUv.x < 0.5 ? mix(c1, c2, vUv.x * 2.0) : mix(c2, c3, (vUv.x - 0.5) * 2.0);
        gl_FragColor = vec4(col, g * mix(0.32, 0.12, uLightMode) * uHeroFade);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const auraMesh = new Mesh(new PlaneGeometry(8.4, 6.2), auraMat);
  auraMesh.position.z = -1.35;
  auraMesh.renderOrder = 0;

  group.add(
    auraMesh,
    hBackMesh,
    twoBackMesh,
    hFrontMesh,
    twoFrontMesh,
    hFrontEdges,
    twoFrontEdges,
    sparkles
  );
  return { group, edgeFrontMat, sparkleMat };
}

/* ==========================================================================
   5. Seamless Gaussian Volumetric Mist Points (Zero Triangles, Zero Seams)
   ========================================================================== */
const TRAIL_VERT = /* glsl */ `
  attribute float aU;
  attribute float aSeed;

  uniform float uTime;
  uniform float uScroll;
  uniform float uPhase;
  uniform float uPixelRatio;
  uniform vec3 uPointer3D;
  uniform float uPointerStrength;

  varying float vU;
  varying float vMistWave;

  void main() {
    vU = aU;
    vec3 pos = position;

    // Gentle curl undulation along the volumetric nebula trail
    float curlA = sin(aU * 12.5663 - uTime * 1.15 + uPhase) * 0.14;
    float curlB = cos(aU * 6.28318 + uTime * 0.85 + uPhase) * 0.12;
    pos.y += curlA;
    pos.z += curlB;

    float expand = 1.0 + uScroll * 0.62;
    pos.xy *= expand;

    // Fluid mouse wave ripple
    vec3 toP = pos - uPointer3D;
    float dist = length(toP);
    float push = smoothstep(2.35, 0.0, dist) * uPointerStrength;
    vec3 dir = dist > 0.001 ? toP / dist : vec3(0.0, 1.0, 0.0);
    pos += dir * push * 0.72;

    vMistWave = 0.5 + 0.5 * sin(aU * 18.8495 - uTime * 1.45 + uPhase);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((58.0 + aSeed * 34.0 + vMistWave * 20.0) * uPixelRatio * (4.6 / max(-mvPos.z, 1.0)), 24.0, 132.0);
  }
`;

const TRAIL_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uPhase;
  uniform float uLightMode;
  uniform float uHeroFade;
  varying float vU;
  varying float vMistWave;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    float g = exp(-d * d * 13.0) * smoothstep(0.5, 0.15, d);

    vec3 cCyan   = vec3(0.10, 0.95, 1.00);
    vec3 cViolet = vec3(0.52, 0.32, 1.00);
    vec3 cMag    = vec3(0.96, 0.32, 0.92);

    float t = fract(vU * 1.4 - uTime * 0.11 + uPhase * 0.25);
    vec3 col = t < 0.5
      ? mix(cCyan, cViolet, t * 2.0)
      : mix(cViolet, cMag, (t - 0.5) * 2.0);

    float alpha = g * (0.055 + vMistWave * 0.025) * mix(1.0, 0.35, uLightMode) * uHeroFade;
    gl_FragColor = vec4(col, alpha);
  }
`;

function createVolumetricTrail(ctrlPts, width, phase, renderOrder, sharedUniforms) {
  const curve = new CatmullRomCurve3(ctrlPts, true, 'centripetal');
  const count = 280;

  const positions = new Float32Array(count * 3);
  const uAttr = new Float32Array(count);
  const seeds = new Float32Array(count);
  const p = new Vector3();

  for (let i = 0; i < count; i++) {
    const u = i / count;
    curve.getPointAt(u, p);
    const spread = width * 0.16;
    positions[i * 3] = p.x + (Math.random() * 2 - 1) * spread;
    positions[i * 3 + 1] = p.y + (Math.random() * 2 - 1) * spread;
    positions[i * 3 + 2] = p.z + (Math.random() * 2 - 1) * spread;
    uAttr[i] = u;
    seeds[i] = Math.random();
  }

  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(positions, 3));
  geo.setAttribute('aU', new BufferAttribute(uAttr, 1));
  geo.setAttribute('aSeed', new BufferAttribute(seeds, 1));

  const mat = new ShaderMaterial({
    vertexShader: TRAIL_VERT,
    fragmentShader: TRAIL_FRAG,
    uniforms: {
      uTime: sharedUniforms.uTime,
      uScroll: sharedUniforms.uScroll,
      uPhase: { value: phase },
      uPixelRatio: sharedUniforms.uPixelRatio,
      uPointer3D: sharedUniforms.uPointer3D,
      uPointerStrength: sharedUniforms.uPointerStrength,
      uLightMode: sharedUniforms.uLightMode,
      uHeroFade: sharedUniforms.uHeroFade,
    },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });

  const points = new Points(geo, mat);
  points.renderOrder = renderOrder;
  return { mesh: points, curve };
}

/* ==========================================================================
   6. Volumetric Galactic Stardust Field (MeshSurfaceSampler + Curl + Mouse)
   ========================================================================== */
const PARTICLE_VERT = /* glsl */ `
  attribute vec3 aTargetB;
  attribute vec3 aTargetC;
  attribute vec3 aSeed;

  uniform float uTime;
  uniform float uScroll;
  uniform float uOrbitActive;
  uniform float uOrbitProgress;
  uniform float uPrismActive;
  uniform float uServicesActive;
  uniform float uMorph1;
  uniform float uMorphPrism;
  uniform float uMorph2;
  uniform float uPixelRatio;
  uniform float uPointScale;
  uniform vec3 uPointer3D;
  uniform float uPointerStrength;
  uniform vec2 uRingMouse;

  attribute vec3 aTargetPrism;

  varying float vHue;
  varying float vAlpha;
  varying float vDisp;
  varying float vStar;

  vec3 fastCurl(vec3 p, float t) {
    float x = p.x * 0.68 + t * 0.34;
    float y = p.y * 0.68 - t * 0.26;
    float z = p.z * 0.68 + t * 0.22;
    return vec3(
      sin(y * 1.65 + cos(z * 1.35)),
      cos(z * 1.55 + sin(x * 1.45)),
      sin(x * 1.60 - cos(y * 1.25))
    );
  }

  void main() {
    vec3 pAB = mix(position, aTargetB, uMorph1);
    vec3 pPrism = mix(pAB, aTargetPrism, uMorphPrism);
    vec3 pos = mix(pPrism, aTargetC, uMorph2);

    // Keep central tornado currents upright, lock concentric rings on fixed XZ plane before single tilt
    float radialXZ = length(pos.xz);
    float coreMask = smoothstep(1.52, 0.45, radialXZ) * uOrbitActive;
    float ringMask = smoothstep(1.42, 1.64, radialXZ) * uOrbitActive;

    float spread = mix(1.0 + sin(uScroll * 3.14159) * 0.14, 1.0, max(ringMask, uPrismActive));
    pos *= spread;

    float vortexAngle = (uTime * 0.46 + pos.y * 0.34 + uScroll * 2.0) * coreMask;
    float vcs = cos(vortexAngle);
    float vsn = sin(vortexAngle);
    pos.xz = mat2(vcs, -vsn, vsn, vcs) * pos.xz;
    pos.y *= 1.0 + coreMask * (0.05 + 0.08 * sin(uScroll * 6.28318));

    // Gentle spiraling rotation around crystal prism during Transition stage
    if (uPrismActive > 0.005) {
      float prismWrap = smoothstep(2.45, 0.72, radialXZ) * uPrismActive;
      float pAng = (uTime * 0.24 + pos.y * 0.16) * prismWrap;
      float pcs = cos(pAng);
      float psn = sin(pAng);
      pos.xz = mat2(pcs, -psn, psn, pcs) * pos.xz;
    }

    // Serene horizontal depth current across Services, About & Footer
    float svcFlow = uServicesActive * (1.0 - uPrismActive);
    if (svcFlow > 0.005) {
      pos.x += sin(uTime * 0.28 + aSeed.y * 6.2831 + pos.z * 0.45) * 0.24 * svcFlow;
      pos.y += cos(uTime * 0.22 + aSeed.x * 6.2831 + pos.x * 0.35) * 0.16 * svcFlow;
    }

    float ringGlow = 0.0;
    if (ringMask > 0.001) {
      // 1) Spin cleanly in-plane in sync with card orbit progress
      float ringSpin = -uTime * 0.10 - uOrbitProgress * 0.72;
      float rcs = cos(ringSpin);
      float rsn = sin(ringSpin);
      pos.xz = mat2(rcs, -rsn, rsn, rcs) * pos.xz;

      // 2) Coherent gentle curve deflection on mouse motion (no chaotic scatter/jitter)
      float mAmp = length(uRingMouse);
      float thetaR = atan(pos.z, pos.x);
      float mouseAng = atan(uRingMouse.y, uRingMouse.x + 0.0001);
      float bend = sin(thetaR - mouseAng) * (mAmp * 0.14) * ringMask;
      pos.y += bend;
      pos.xz *= 1.0 + cos(thetaR - mouseAng) * (mAmp * 0.022) * ringMask;
      ringGlow = mAmp * 0.45 * ringMask;

      // 3) Fixed rock-steady cosmic tilt aligned with the real card orbit diagonal
      float tX = 0.34 * ringMask;
      float cX = cos(tX); float sX = sin(tX);
      pos.yz = mat2(cX, -sX, sX, cX) * pos.yz;
      float tZ = -0.34 * ringMask;
      float cZ = cos(tZ); float sZ = sin(tZ);
      pos.xy = mat2(cZ, -sZ, sZ, cZ) * pos.xy;
    }

    float stageCurl = mix(0.028, 0.045, uPrismActive);
    float calmCurl = mix(0.16 + 0.11 * sin(uTime * 0.55 + aSeed.x * 6.2831), 0.068, uServicesActive);
    float curlAmp = mix(calmCurl, mix(stageCurl, 0.0, ringMask), max(uOrbitActive, uPrismActive));
    pos += fastCurl(pos + aSeed * 1.45, uTime + aSeed.y * 4.0) * curlAmp;

    // Fluid mouse wave ripple + tangential swirl (vortex & prism ribbons; rings use coherent harmonic bend above)
    vec2 toXY = pos.xy - uPointer3D.xy;
    float distXY = length(toXY);
    float zWeight = smoothstep(4.2, 0.0, abs(pos.z - uPointer3D.z));
    float influence = smoothstep(2.35, 0.0, distXY) * mix(0.65, 1.0, zWeight) * uPointerStrength;
    vec2 dirXY = distXY > 0.0001 ? toXY / distXY : vec2(0.0, 1.0);
    vec2 perpXY = vec2(-dirXY.y, dirXY.x);
    float wave = 0.72 + 0.28 * sin(distXY * 4.5 - uTime * 5.2);
    float dispScale = mix(mix(mix(1.0, 0.55, uServicesActive), 0.78, uPrismActive), 0.0, ringMask);
    pos.xy += (dirXY * 0.92 + perpXY * 0.68) * influence * wave * dispScale * (0.55 + aSeed.z * 0.70);
    pos.z += influence * 0.34 * dispScale * sin(distXY * 3.0 - uTime * 4.0);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float isStar = step(0.84, aSeed.x);
    float baseSize = (0.82 + aSeed.x * 1.42 + isStar * 2.0 + coreMask * 0.45 + ringMask * 0.42 + uPrismActive * 0.22 + uServicesActive * 0.12 + influence * 1.6) * uPointScale;
    gl_PointSize = clamp(baseSize * uPixelRatio * (5.0 / max(-mvPos.z, 1.0)), 1.0, 13.5);

    vHue = fract(aSeed.y * 0.58 + pos.y * 0.14 + uScroll * 0.28 + influence * 0.25);
    vAlpha = clamp(0.52 + aSeed.z * 0.44 + coreMask * 0.18 + ringMask * 0.18 + uPrismActive * 0.28 + influence * 0.30, 0.24, 1.0);
    vDisp = clamp(influence + ringGlow, 0.0, 1.2);
    vStar = isStar;
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  precision highp float;
  uniform float uLightMode;
  uniform float uHeroFade;
  uniform float uOrbitActive;
  uniform float uPrismActive;
  uniform float uServicesActive;
  uniform vec3 uOrbitTint;
  uniform vec3 uServiceTint;
  varying float vHue;
  varying float vAlpha;
  varying float vDisp;
  varying float vStar;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;

    float soft = pow(1.0 - d * 2.0, 2.2);
    float crossFlare = exp(-abs(c.x) * 18.0) * exp(-abs(c.y) * 5.0)
                     + exp(-abs(c.y) * 18.0) * exp(-abs(c.x) * 5.0);
    float shape = mix(soft, max(soft, crossFlare * 0.85), vStar);

    vec3 cCyan   = vec3(0.14, 0.96, 1.00);
    vec3 cViolet = vec3(0.56, 0.40, 1.00);
    vec3 cPink   = vec3(0.95, 0.36, 0.94);

    vec3 col = vHue < 0.5
      ? mix(cCyan, cViolet, vHue * 2.0)
      : mix(cViolet, cPink, (vHue - 0.5) * 2.0);

    col = mix(col, uOrbitTint, 0.64 * uOrbitActive);
    col = mix(col, uServiceTint, 0.52 * uServicesActive);
    col = mix(col, vec3(0.98, 0.99, 1.0), shape * (0.42 + vStar * 0.38) + vDisp * 0.35);
    float vis = max(0.32, max(uHeroFade, max(uOrbitActive, max(uPrismActive * 0.96, uServicesActive * 0.64))));
    float a = shape * vAlpha * mix(0.95, 0.54, uLightMode) * vis;
    gl_FragColor = vec4(col, a);
  }
`;

/* ==========================================================================
   6B. Pure Particle & Nebula-Mist Luminous Tornado Axis (Work Orbit Stage)
   ========================================================================== */
const VORTEX_MIST_VERT = /* glsl */ `
  attribute float aPhase;
  attribute float aSeed;
  attribute float aSize;

  uniform float uTime;
  uniform float uScroll;
  uniform float uOrbitActive;
  uniform float uPixelRatio;
  uniform vec3 uPointer3D;
  uniform float uPointerStrength;

  varying float vT;
  varying float vSeed;
  varying float vBoost;

  void main() {
    vSeed = aSeed;
    vec3 pos = position;

    // Straight upright helical rotation around Y
    float hNorm = clamp((pos.y + 4.6) / 9.2, 0.0, 1.0);
    float angle = uTime * 0.48 + aPhase + hNorm * 3.4 + uScroll * 1.8;
    float cs = cos(angle * 0.32);
    float sn = sin(angle * 0.32);
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;

    pos.y *= 0.90 + uOrbitActive * 0.26 + uScroll * 0.16;

    // Fluid XY-focused mouse wave ripple + tangential swirl
    vec2 toXY = pos.xy - uPointer3D.xy;
    float distXY = length(toXY);
    float push = smoothstep(2.6, 0.0, distXY) * uPointerStrength;
    vec2 dirXY = distXY > 0.001 ? toXY / distXY : vec2(0.0, 1.0);
    vec2 perpXY = vec2(-dirXY.y, dirXY.x);
    float wave = 0.72 + 0.28 * sin(distXY * 4.2 - uTime * 4.6);
    pos.xy += (dirXY * 0.62 + perpXY * 0.48) * push * wave * (0.65 + aSeed * 0.55);
    pos.z += push * 0.25 * sin(distXY * 3.0 - uTime * 3.6);

    vT = fract(hNorm * 1.5 - uTime * 0.18 + aPhase * 0.16);
    vBoost = push;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((32.0 + aSize * 62.0) * uPixelRatio * (4.8 / max(-mvPos.z, 1.0)), 18.0, 120.0);
  }
`;

const VORTEX_MIST_FRAG = /* glsl */ `
  precision highp float;
  uniform float uOrbitActive;
  uniform vec3 uOrbitTint;
  uniform float uLightMode;
  varying float vT;
  varying float vSeed;
  varying float vBoost;

  void main() {
    if (uOrbitActive < 0.01) discard;
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    float g = exp(-d * d * 11.5) * smoothstep(0.5, 0.10, d);
    vec3 cCyan   = vec3(0.14, 0.96, 1.00);
    vec3 cViolet = vec3(0.54, 0.34, 1.00);
    vec3 cMag    = vec3(0.95, 0.34, 0.92);

    vec3 col = vT < 0.5
      ? mix(cCyan, cViolet, vT * 2.0)
      : mix(cViolet, cMag, (vT - 0.5) * 2.0);
    col = mix(col, uOrbitTint, 0.68);
    col += vec3(0.95, 0.98, 1.0) * g * (0.34 + vBoost * 0.24);

    float alpha = g * (0.115 + vSeed * 0.055 + vBoost * 0.045) * uOrbitActive * mix(1.0, 0.34, uLightMode);
    gl_FragColor = vec4(col, alpha);
  }
`;

function createHelicalStrandCurve(phaseOffset, turns = 2.8, wobble = 0.03, waistR = 0.22, flareR = 0.60) {
  const pts = [];
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = (t * 2 - 1) * 4.6;
    const yNorm = Math.abs(y) / 4.6;
    const r = waistR + flareR * Math.pow(yNorm, 1.45) + wobble * Math.sin(t * 6.0 + phaseOffset);
    const theta = t * Math.PI * 2 * turns + phaseOffset;
    pts.push(new Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r));
  }
  return new CatmullRomCurve3(pts, false, 'centripetal');
}

function createVortexMist(shared, isMobile) {
  const count = isMobile ? 800 : 1150;
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const seeds = new Float32Array(count);
  const sizes = new Float32Array(count);

  const curveSpecs = [
    { phase: 0.000, turns: 2.6, wobble: 0.025, waist: 0.18, flare: 0.50 },
    { phase: 1.047, turns: 2.9, wobble: 0.030, waist: 0.21, flare: 0.56 },
    { phase: 2.094, turns: 2.7, wobble: 0.028, waist: 0.20, flare: 0.54 },
    { phase: 3.141, turns: 3.0, wobble: 0.035, waist: 0.24, flare: 0.62 },
    { phase: 4.189, turns: 2.6, wobble: 0.026, waist: 0.22, flare: 0.58 },
    { phase: 5.236, turns: 2.8, wobble: 0.032, waist: 0.28, flare: 0.68 },
  ];
  const curves = curveSpecs.map((s) =>
    createHelicalStrandCurve(s.phase, s.turns, s.wobble, s.waist, s.flare)
  );
  const p = new Vector3();

  const silkCount = Math.floor(count * 0.78);
  for (let i = 0; i < count; i++) {
    const cIdx = i % curves.length;
    const isSilk = i < silkCount;
    const u = isSilk ? (i / silkCount) : Math.random();
    curves[cIdx].getPointAt(u, p);
    const jitter = isSilk
      ? 0.04 + 0.035 * Math.abs(p.y / 4.6)
      : 0.18 + 0.16 * Math.abs(p.y / 4.6);

    positions[i * 3] = p.x + (Math.random() * 2 - 1) * jitter;
    positions[i * 3 + 1] = p.y + (Math.random() * 2 - 1) * (isSilk ? 0.03 : 0.12);
    positions[i * 3 + 2] = p.z + (Math.random() * 2 - 1) * jitter;
    phases[i] = curveSpecs[cIdx].phase;
    seeds[i] = Math.random();
    sizes[i] = isSilk ? 0.22 + Math.random() * 0.26 : 0.58 + Math.random() * 0.34;
  }

  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(positions, 3));
  geo.setAttribute('aPhase', new BufferAttribute(phases, 1));
  geo.setAttribute('aSeed', new BufferAttribute(seeds, 1));
  geo.setAttribute('aSize', new BufferAttribute(sizes, 1));

  const mat = new ShaderMaterial({
    vertexShader: VORTEX_MIST_VERT,
    fragmentShader: VORTEX_MIST_FRAG,
    uniforms: {
      uTime: shared.uTime,
      uScroll: shared.uScroll,
      uOrbitActive: shared.uOrbitActive,
      uOrbitTint: shared.uOrbitTint,
      uPixelRatio: shared.uPixelRatio,
      uPointer3D: shared.uPointer3D,
      uPointerStrength: shared.uPointerStrength,
      uLightMode: shared.uLightMode,
    },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });

  const pts = new Points(geo, mat);
  pts.position.set(0, 0, -1.15);
  pts.renderOrder = 1;
  pts.visible = false;
  return pts;
}

/**
 * Sample 54% along 6 upright hourglass tornado currents with tight stardust scatter,
 * 12% dense inner hourglass starlight core, and 34% across 3 gently tilted horizontal open Saturn arcs (centered at x=0, z=0).
 */
function sampleVortexOrbit(count) {
  const arr = new Float32Array(count * 3);
  const v = new Vector3();
  let ptr = 0;

  const helixCount = Math.floor(count * 0.54);
  const strandSpecs = [
    { phase: 0.000, turns: 2.6, wobble: 0.025, waist: 0.18, flare: 0.50 },
    { phase: 1.047, turns: 2.9, wobble: 0.030, waist: 0.21, flare: 0.56 },
    { phase: 2.094, turns: 2.7, wobble: 0.028, waist: 0.20, flare: 0.54 },
    { phase: 3.141, turns: 3.0, wobble: 0.035, waist: 0.24, flare: 0.62 },
    { phase: 4.189, turns: 2.6, wobble: 0.026, waist: 0.22, flare: 0.58 },
    { phase: 5.236, turns: 2.8, wobble: 0.032, waist: 0.28, flare: 0.68 },
  ];
  const perStrand = Math.floor(helixCount / strandSpecs.length);

  strandSpecs.forEach((spec, idx) => {
    const n = idx === strandSpecs.length - 1 ? helixCount - ptr : perStrand;
    const curve = createHelicalStrandCurve(spec.phase, spec.turns, spec.wobble, spec.waist, spec.flare);
    for (let i = 0; i < n; i++) {
      const u = Math.random();
      curve.getPointAt(u, v);
      const rOff = Math.pow(Math.random(), 2.6) * 0.085;
      const ang = Math.random() * Math.PI * 2;
      arr[ptr * 3] = v.x + Math.cos(ang) * rOff;
      arr[ptr * 3 + 1] = v.y + (Math.random() - 0.5) * 0.04;
      arr[ptr * 3 + 2] = v.z + Math.sin(ang) * rOff;
      ptr++;
    }
  });

  // 12% dense luminous inner hourglass starlight core
  const veilCount = Math.floor(count * 0.12);
  for (let i = 0; i < veilCount; i++) {
    const y = (Math.random() * 2 - 1) * 4.6;
    const yNorm = Math.abs(y) / 4.6;
    const r = (0.14 + 0.55 * Math.pow(yNorm, 1.3)) * Math.pow(Math.random(), 0.7);
    const theta = Math.random() * Math.PI * 2;
    arr[ptr * 3] = Math.cos(theta) * r;
    arr[ptr * 3 + 1] = y;
    arr[ptr * 3 + 2] = Math.sin(theta) * r;
    ptr++;
  }

  // 34% along 4 nested concentric cosmic open Saturn tracks + subtle inter-ring dust veil (stored flat in XZ; tilted cleanly in vertex shader)
  const ringCount = count - ptr;
  const arcSpecs = [
    { share: 0.21, r: 1.66, band: 0.045, start: 0.35, span: 4.85, thickY: 0.018 },
    { share: 0.25, r: 2.16, band: 0.055, start: 2.10, span: 5.20, thickY: 0.022 },
    { share: 0.24, r: 2.70, band: 0.065, start: 3.95, span: 4.95, thickY: 0.025 },
    { share: 0.16, r: 3.26, band: 0.075, start: 0.90, span: 4.45, thickY: 0.028 },
  ];

  arcSpecs.forEach((spec) => {
    const n = Math.floor(ringCount * spec.share);
    for (let i = 0; i < n; i++) {
      const u = Math.max(
        0,
        Math.min(1, 0.5 + (Math.random() - 0.5) * Math.pow(Math.random(), 0.22))
      );
      const theta = spec.start + u * spec.span;
      const radialOffset = (Math.random() < 0.5 ? -1 : 1) * Math.pow(Math.random(), 2.2) * spec.band;
      const r = spec.r + radialOffset;

      arr[ptr * 3] = Math.cos(theta) * r;
      arr[ptr * 3 + 1] = (Math.random() - 0.5) * spec.thickY;
      arr[ptr * 3 + 2] = Math.sin(theta) * r;
      ptr++;
    }
  });

  // Remaining ~14% of ringCount as delicate inter-ring galactic disk dust veil
  while (ptr < count) {
    const theta = Math.random() * Math.PI * 2;
    const r = 1.60 + Math.random() * 1.75;

    arr[ptr * 3] = Math.cos(theta) * r;
    arr[ptr * 3 + 1] = (Math.random() - 0.5) * 0.04;
    arr[ptr * 3 + 2] = Math.sin(theta) * r;
    ptr++;
  }

  return arr;
}

function sampleServicesDepth(count) {
  const arr = new Float32Array(count * 3);
  const ribbonCount = Math.floor(count * 0.42);
  for (let i = 0; i < count; i++) {
    if (i < ribbonCount) {
      // Two wide serene cosmic depth ribbons framing upper-left and lower-right flanks
      const isUpperLeft = i % 2 === 0;
      const t = Math.random() * 2 - 1;
      const bandWidth = (Math.random() - 0.5) * 0.65;
      const baseX = t * 5.6;
      const baseY = isUpperLeft
        ? 1.15 - t * 0.42 + Math.sin(t * 2.4) * 0.32
        : -1.18 - t * 0.38 - Math.cos(t * 2.2) * 0.30;
      // Gently part away from the center reading corridor
      const centerPush = Math.exp(-baseX * baseX * 0.35) * (isUpperLeft ? 0.34 : -0.34);
      arr[i * 3] = baseX;
      arr[i * 3 + 1] = baseY + bandWidth + centerPush;
      arr[i * 3 + 2] = -1.25 - Math.random() * 1.35;
    } else {
      // Balanced mid-to-deep ambient stardust across Services, About & Footer
      arr[i * 3] = (Math.random() * 2 - 1) * 6.2;
      arr[i * 3 + 1] = (Math.random() * 2 - 1) * 3.6;
      arr[i * 3 + 2] = -0.9 - Math.random() * 2.1;
    }
  }
  return arr;
}

/* ==========================================================================
   6C. Standing Faceted Crystal Prism H2 Transition Gateway (Stage 3.5)
   ========================================================================== */
const HOLO_H2_VERT = /* glsl */ `
  varying vec3 vNormalV;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalV = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const HOLO_H2_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uPrismActive;
  uniform float uLightMode;
  uniform vec2 uPointer;

  varying vec3 vNormalV;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    if (uPrismActive < 0.005) discard;
    vec3 N = normalize(vNormalV);
    vec3 V = normalize(vViewPos);
    float ndotv = abs(dot(N, V));
    float fresnel = pow(1.0 - ndotv, 1.65);
    float scan = 0.92 + 0.08 * sin(vLocalPos.y * 24.0 - uTime * 3.2);

    vec3 hL = normalize(vec3(0.45 + uPointer.x * 0.45, 0.72 + uPointer.y * 0.30, 0.85));
    float hSpec = pow(max(abs(dot(N, normalize(hL + V))), 0.0), 36.0);

    vec3 cCyan   = vec3(0.28, 0.96, 1.00);
    vec3 cViolet = vec3(0.64, 0.46, 1.00);
    vec3 cMag    = vec3(0.96, 0.44, 0.94);
    float grad = clamp(0.5 + 0.45 * sin(vLocalPos.x * 1.8 + vLocalPos.y * 1.4 - uTime * 0.7 + uPointer.x), 0.0, 1.0);
    vec3 holoCol = grad < 0.5
      ? mix(cCyan, cViolet, grad * 2.0)
      : mix(cViolet, cMag, (grad - 0.5) * 2.0);

    vec3 coreWhite = vec3(0.92, 0.98, 1.00);
    vec3 col = mix(holoCol, coreWhite, 0.48 + 0.36 * fresnel) + vec3(0.88, 0.98, 1.00) * (fresnel * 0.62 + hSpec * 0.55);
    float alpha = (0.15 + fresnel * 0.76 + hSpec * 0.25) * scan * uPrismActive * mix(1.0, 0.72, uLightMode);
    gl_FragColor = vec4(col, alpha);
  }
`;

const PLINTH_VERT = /* glsl */ `
  varying vec3 vNormalV;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalV = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PLINTH_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uPrismActive;
  uniform float uLightMode;
  uniform vec2 uPointer;

  varying vec3 vNormalV;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    if (uPrismActive < 0.005) discard;
    vec3 N = normalize(vNormalV);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.8);

    // Sleek semi-transparent smoked obsidian glass with focused internal caustic reflection pool
    vec3 baseCol = mix(vec3(0.018, 0.028, 0.068), vec3(0.14, 0.16, 0.24), uLightMode);
    float radial = dot(vLocalPos.xz, vLocalPos.xz);
    float caustic = exp(-radial * 6.4) * smoothstep(-1.42, -1.24, vLocalPos.y);
    float pulse = 0.88 + 0.12 * sin(uTime * 1.4 - radial * 2.5 + uPointer.x);

    vec3 causticCol = mix(vec3(0.18, 0.94, 1.00), vec3(0.84, 0.38, 0.96), clamp(0.5 + 0.4 * sin(vLocalPos.x * 2.2 + uTime * 0.5), 0.0, 1.0));
    vec3 rimCol = mix(vec3(0.32, 0.90, 1.00), vec3(0.68, 0.44, 1.00), 0.45);

    vec3 col = baseCol + causticCol * caustic * 0.92 * pulse + rimCol * fresnel * 0.85;
    float alpha = clamp(0.30 + fresnel * 0.56 + caustic * 0.28, 0.0, 0.92) * uPrismActive;
    gl_FragColor = vec4(col, alpha);
  }
`;

const PRISM_MIST_VERT = /* glsl */ `
  attribute float aPhase;
  attribute float aSeed;

  uniform float uTime;
  uniform float uPrismActive;
  uniform float uPixelRatio;
  uniform vec3 uPointer3D;
  uniform float uPointerStrength;

  varying float vT;
  varying float vSeed;
  varying float vBoost;

  void main() {
    vSeed = aSeed;
    vec3 pos = position;
    float hNorm = clamp((pos.y + 1.8) / 3.9, 0.0, 1.0);
    float ang = uTime * 0.26 + aPhase + hNorm * 1.8;
    float cs = cos(ang);
    float sn = sin(ang);
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;

    vec2 toXY = pos.xy - uPointer3D.xy;
    float distXY = length(toXY);
    float push = smoothstep(2.4, 0.0, distXY) * uPointerStrength;
    vec2 dirXY = distXY > 0.001 ? toXY / distXY : vec2(0.0, 1.0);
    pos.xy += dirXY * push * 0.34;

    vT = fract(hNorm * 1.4 - uTime * 0.16 + aPhase * 0.18);
    vBoost = push;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((26.0 + aSeed * 36.0) * uPixelRatio * (4.6 / max(-mvPos.z, 1.0)), 12.0, 74.0);
  }
`;

const PRISM_MIST_FRAG = /* glsl */ `
  precision highp float;
  uniform float uPrismActive;
  uniform float uLightMode;
  varying float vT;
  varying float vSeed;
  varying float vBoost;

  void main() {
    if (uPrismActive < 0.005) discard;
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;

    float g = exp(-d * d * 8.8) * smoothstep(0.5, 0.06, d);
    vec3 cCyan   = vec3(0.16, 0.96, 1.00);
    vec3 cViolet = vec3(0.56, 0.36, 1.00);
    vec3 cMag    = vec3(0.95, 0.36, 0.92);

    vec3 col = vT < 0.5
      ? mix(cCyan, cViolet, vT * 2.0)
      : mix(cViolet, cMag, (vT - 0.5) * 2.0);
    col += vec3(0.94, 0.98, 1.00) * g * (0.24 + vBoost * 0.22);

    float alpha = g * (0.038 + vSeed * 0.020 + vBoost * 0.032) * uPrismActive * mix(1.0, 0.34, uLightMode);
    gl_FragColor = vec4(col, alpha);
  }
`;

function createPrismMaterials(texCrystal, texPrismatic, texViolet, shared) {
  const PRISM_JEWEL_ENV_GLSL = /* glsl */ `
    vec3 prismJewelEnv(vec3 dir, float t, vec2 ptr) {
      vec3 d = normalize(dir + vec3(ptr.x * 0.24, ptr.y * 0.16, 0.0));
      float sCyan1   = pow(max(0.0, dot(d, normalize(vec3(-0.78, 0.52, 0.36)))), 6.5);
      float sCyan2   = pow(max(0.0, dot(d, normalize(vec3(0.55, -0.68, 0.48)))), 7.5);
      float sViolet  = pow(max(0.0, dot(d, normalize(vec3(0.76, 0.38, -0.44)))), 5.0);
      float sMagenta = pow(max(0.0, dot(d, normalize(vec3(-0.36, -0.80, -0.42)))), 6.0);
      float keyStrip = pow(max(0.0, dot(d, normalize(vec3(0.32, 0.84, 0.46)))), 24.0);
      float razorKey = pow(max(0.0, dot(d, normalize(vec3(-0.42, 0.78, 0.48)))), 48.0);

      float ripple = 0.5 + 0.5 * sin(d.x * 4.2 + d.y * 3.1 - t * 0.75);
      vec3 col = vec3(0.05, 0.98, 1.00) * (sCyan1 * 2.05 + sCyan2 * 1.48);
      col += vec3(0.54, 0.24, 1.00) * sViolet * (1.20 + 0.38 * ripple);
      col += vec3(1.00, 0.26, 0.88) * sMagenta * (1.30 + 0.35 * (1.0 - ripple));
      col += vec3(0.92, 0.98, 1.00) * (keyStrip * 1.65 + razorKey * 2.15);
      return col;
    }
  `;

  const injectLocal = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vPrismLocal;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vPrismLocal = position;`
      );
  };

  const backMat = new MeshMatcapMaterial({
    matcap: texPrismatic,
    side: BackSide,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  backMat.customProgramCacheKey = () => 'prism-refract-back';

  backMat.onBeforeCompile = (shader) => {
    shader.uniforms.uMatcapPrism = { value: texPrismatic };
    shader.uniforms.uMatcapViolet = { value: texViolet };
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uPrismActive = shared.uPrismActive;
    shader.uniforms.uLightMode = shared.uLightMode;
    shader.uniforms.uPointer = shared.uPointer;

    injectLocal(shader);

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uMatcapPrism;
        uniform sampler2D uMatcapViolet;
        uniform float uTime;
        uniform float uPrismActive;
        uniform float uLightMode;
        uniform vec2 uPointer;
        varying vec3 vPrismLocal;
        ${PRISM_JEWEL_ENV_GLSL}`
      )
      .replace(
        '#include <dithering_fragment>',
        `
        vec3 bV = normalize(vViewPosition);
        vec3 bN = normalize(normal);
        vec3 bI = -bV;

        vec3 rR = refract(bI, -bN, 1.0 / 1.38);
        vec3 rG = refract(bI, -bN, 1.0 / 1.54);
        vec3 rB = refract(bI, -bN, 1.0 / 1.72);
        if (dot(rG, rG) < 0.001) rG = reflect(bI, -bN);
        if (dot(rR, rR) < 0.001) rR = rG;
        if (dot(rB, rB) < 0.001) rB = rG;

        vec3 envRefract = vec3(
          prismJewelEnv(rR, uTime, uPointer).r,
          prismJewelEnv(rG, uTime, uPointer).g,
          prismJewelEnv(rB, uTime, uPointer).b
        );

        vec3 bX = normalize(vec3(bV.z, 0.0, -bV.x));
        vec3 bY = cross(bV, bX);
        vec2 bUv = vec2(dot(bX, bN), dot(bY, bN)) * 0.49 + 0.5;
        vec2 bShift = vec2(0.048 * sin(uTime * 0.55 + uPointer.x), 0.048 * cos(uTime * 0.48 + uPointer.y));
        vec3 bPrism = vec3(
          texture2D(uMatcapPrism, clamp(bUv + bShift, 0.02, 0.98)).r,
          texture2D(uMatcapPrism, clamp(bUv, 0.02, 0.98)).g,
          texture2D(uMatcapPrism, clamp(bUv - bShift, 0.02, 0.98)).b
        );
        vec3 bViolet = texture2D(uMatcapViolet, clamp(bUv - bShift * 0.6, 0.02, 0.98)).rgb;

        float bNdotV = clamp(abs(dot(bN, bV)), 0.0, 1.0);
        float bFacet = pow(1.0 - bNdotV, 1.30);
        float centerClear = smoothstep(0.14, 0.52, length(vPrismLocal.xy * vec2(1.45, 0.72)));
        float capBoost = smoothstep(0.68, 1.35, abs(vPrismLocal.y));
        float grad = clamp(0.5 + 0.48 * sin(vPrismLocal.x * 1.5 - vPrismLocal.y * 0.9 + bN.x * 1.2 - uTime * 0.45), 0.0, 1.0);
        vec3 causticTint = grad < 0.5
          ? mix(vec3(0.05, 0.98, 1.00), vec3(0.54, 0.24, 1.00), grad * 2.0)
          : mix(vec3(0.54, 0.24, 1.00), vec3(1.00, 0.26, 0.88), (grad - 0.5) * 2.0);

        vec3 backCol = envRefract * (0.85 + capBoost * 0.55) + mix(bPrism, bViolet, 0.34) * 0.52 + causticTint * (0.32 + bFacet * 0.62 + capBoost * 0.42);
        float backAlpha = clamp((0.06 + centerClear * 0.20) + bFacet * 0.62 + capBoost * 0.32, 0.06, 0.88) * mix(1.0, 0.42, uLightMode) * uPrismActive;
        gl_FragColor = vec4(backCol, backAlpha);
        #include <dithering_fragment>
        `
      );
  };

  const innerMat = new MeshMatcapMaterial({
    matcap: texViolet,
    side: BackSide,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  innerMat.customProgramCacheKey = () => 'prism-refract-inner';

  innerMat.onBeforeCompile = (shader) => {
    shader.uniforms.uMatcapPrism = { value: texPrismatic };
    shader.uniforms.uMatcapViolet = { value: texViolet };
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uPrismActive = shared.uPrismActive;
    shader.uniforms.uLightMode = shared.uLightMode;
    shader.uniforms.uPointer = shared.uPointer;

    injectLocal(shader);

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uMatcapPrism;
        uniform sampler2D uMatcapViolet;
        uniform float uTime;
        uniform float uPrismActive;
        uniform float uLightMode;
        uniform vec2 uPointer;
        varying vec3 vPrismLocal;
        ${PRISM_JEWEL_ENV_GLSL}`
      )
      .replace(
        '#include <dithering_fragment>',
        `
        vec3 iV = normalize(vViewPosition);
        vec3 iN = normalize(normal);
        vec3 iI = -iV;

        vec3 irR = refract(iI, -iN, 1.0 / 1.34);
        vec3 irG = refract(iI, -iN, 1.0 / 1.54);
        vec3 irB = refract(iI, -iN, 1.0 / 1.76);
        if (dot(irG, irG) < 0.001) irG = reflect(iI, -iN);
        if (dot(irR, irR) < 0.001) irR = irG;
        if (dot(irB, irB) < 0.001) irB = irG;

        vec3 innerEnv = vec3(
          prismJewelEnv(irR, uTime + 1.1, -uPointer * 0.6).r,
          prismJewelEnv(irG, uTime + 1.1, -uPointer * 0.6).g,
          prismJewelEnv(irB, uTime + 1.1, -uPointer * 0.6).b
        );

        vec3 iX = normalize(vec3(iV.z, 0.0, -iV.x));
        vec3 iY = cross(iV, iX);
        vec2 iUv = vec2(dot(iX, iN), dot(iY, iN)) * 0.49 + 0.5;
        vec2 iShift = vec2(0.056 * cos(uTime * 0.52 - uPointer.x), 0.056 * sin(uTime * 0.46 + uPointer.y));
        vec3 iPrism = vec3(
          texture2D(uMatcapPrism, clamp(iUv + iShift, 0.02, 0.98)).r,
          texture2D(uMatcapPrism, clamp(iUv, 0.02, 0.98)).g,
          texture2D(uMatcapPrism, clamp(iUv - iShift, 0.02, 0.98)).b
        );
        vec3 iViolet = texture2D(uMatcapViolet, clamp(iUv + iShift * 0.5, 0.02, 0.98)).rgb;

        float iNdotV = clamp(abs(dot(iN, iV)), 0.0, 1.0);
        float iFacet = pow(1.0 - iNdotV, 1.45);
        float centerClear = smoothstep(0.14, 0.52, length(vPrismLocal.xy * vec2(1.45, 0.72)));
        float capBoost = smoothstep(0.68, 1.35, abs(vPrismLocal.y));
        float igrad = clamp(0.5 + 0.48 * cos(vPrismLocal.y * 1.4 + vPrismLocal.x * 1.2 + iN.y - uTime * 0.5), 0.0, 1.0);
        vec3 iCaustic = igrad < 0.5
          ? mix(vec3(0.05, 0.98, 1.00), vec3(0.54, 0.24, 1.00), igrad * 2.0)
          : mix(vec3(0.54, 0.24, 1.00), vec3(1.00, 0.26, 0.88), (igrad - 0.5) * 2.0);

        vec3 innerCol = innerEnv * (0.65 + capBoost * 0.80) + mix(iPrism, iViolet, 0.48) * 0.44 + iCaustic * (0.26 + capBoost * 0.74 + iFacet * 0.48);
        float innerAlpha = clamp((0.03 + centerClear * 0.14) + capBoost * 0.46 + iFacet * 0.44, 0.03, 0.76) * centerClear * mix(1.0, 0.36, uLightMode) * uPrismActive;
        gl_FragColor = vec4(innerCol, innerAlpha);
        #include <dithering_fragment>
        `
      );
  };

  const frontMat = new MeshMatcapMaterial({
    matcap: texCrystal,
    side: FrontSide,
    transparent: true,
    depthWrite: false,
  });
  frontMat.customProgramCacheKey = () => 'prism-refract-front';

  frontMat.onBeforeCompile = (shader) => {
    shader.uniforms.uMatcapCrystal = { value: texCrystal };
    shader.uniforms.uMatcapPrism = { value: texPrismatic };
    shader.uniforms.uMatcapViolet = { value: texViolet };
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uPrismActive = shared.uPrismActive;
    shader.uniforms.uLightMode = shared.uLightMode;
    shader.uniforms.uPointer = shared.uPointer;

    injectLocal(shader);

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uMatcapCrystal;
        uniform sampler2D uMatcapPrism;
        uniform sampler2D uMatcapViolet;
        uniform float uTime;
        uniform float uPrismActive;
        uniform float uLightMode;
        uniform vec2 uPointer;
        varying vec3 vPrismLocal;
        ${PRISM_JEWEL_ENV_GLSL}`
      )
      .replace(
        '#include <dithering_fragment>',
        `
        vec3 gV = normalize(vViewPosition);
        vec3 gN = normalize(normal);
        vec3 gI = -gV;
        vec3 gX = normalize(vec3(gV.z, 0.0, -gV.x));
        vec3 gY = cross(gV, gX);
        vec2 gUv = vec2(dot(gX, gN), dot(gY, gN)) * 0.49 + 0.5;

        vec3 reflDir = reflect(gI, gN);
        vec3 refrR = refract(gI, gN, 1.0 / 1.38);
        vec3 refrG = refract(gI, gN, 1.0 / 1.54);
        vec3 refrB = refract(gI, gN, 1.0 / 1.72);
        if (dot(refrG, refrG) < 0.001) refrG = reflDir;
        if (dot(refrR, refrR) < 0.001) refrR = refrG;
        if (dot(refrB, refrB) < 0.001) refrB = refrG;

        vec3 envRefr = vec3(
          prismJewelEnv(refrR, uTime, uPointer).r,
          prismJewelEnv(refrG, uTime, uPointer).g,
          prismJewelEnv(refrB, uTime, uPointer).b
        );
        vec3 envRefl = prismJewelEnv(reflDir, uTime + 0.5, uPointer);

        vec2 cShift = vec2(0.044 * sin(uTime * 0.6 + uPointer.x), 0.044 * cos(uTime * 0.5 + uPointer.y));
        vec3 prismCol = vec3(
          texture2D(uMatcapPrism, clamp(gUv + cShift, 0.02, 0.98)).r,
          texture2D(uMatcapPrism, clamp(gUv, 0.02, 0.98)).g,
          texture2D(uMatcapPrism, clamp(gUv - cShift, 0.02, 0.98)).b
        );
        vec3 crystalCol = texture2D(uMatcapCrystal, clamp(gUv, 0.02, 0.98)).rgb;
        vec3 violetCol  = texture2D(uMatcapViolet, clamp(gUv - cShift * 0.6, 0.02, 0.98)).rgb;

        float ndotv = clamp(abs(dot(gN, gV)), 0.0, 1.0);
        float schlickF = 0.04 + 0.96 * pow(1.0 - ndotv, 2.75);
        float facetRim = smoothstep(0.93, 0.42, ndotv);
        float centerClear = smoothstep(0.14, 0.52, length(vPrismLocal.xy * vec2(1.45, 0.72)));
        float capBoost = smoothstep(0.68, 1.35, abs(vPrismLocal.y));

        vec3 L1 = normalize(vec3(0.60 + uPointer.x * 0.55, 0.85 + uPointer.y * 0.40, 0.88));
        vec3 L2 = normalize(vec3(-0.75 + uPointer.x * 0.25, -0.35, 0.70));
        vec3 L3 = normalize(vec3(-0.35 + uPointer.x * 0.65, 0.92 + uPointer.y * 0.25, 0.52));
        vec3 L4 = normalize(vec3(0.82 - uPointer.x * 0.45, -0.58 + uPointer.y * 0.30, 0.55));
        float spec1 = pow(max(dot(gN, normalize(L1 + gV)), 0.0), 140.0);
        float spec2 = pow(max(dot(gN, normalize(L2 + gV)), 0.0), 84.0);
        float spec3 = pow(max(dot(gN, normalize(L3 + gV)), 0.0), 115.0);
        float spec4 = pow(max(dot(gN, normalize(L4 + gV)), 0.0), 92.0);
        float prismBar = pow(clamp(1.0 - abs(gN.x - uPointer.x * 0.42), 0.0, 1.0), 22.0) * smoothstep(0.28, 0.86, facetRim);
        float spec = clamp(spec1 + spec2 * 0.82 + spec3 * 0.72 + spec4 * 0.68 + prismBar * 0.65, 0.0, 1.38);

        float gradT = clamp(0.5 + 0.45 * sin(vPrismLocal.x * 1.2 - vPrismLocal.y * 0.7 + gN.x * 1.1 - uTime * 0.5 + uPointer.x * 0.7), 0.0, 1.0);
        vec3 flowTint = gradT < 0.5
          ? mix(vec3(0.05, 0.98, 1.00), vec3(0.54, 0.24, 1.00), gradT * 2.0)
          : mix(vec3(0.54, 0.24, 1.00), vec3(1.00, 0.26, 0.88), (gradT - 0.5) * 2.0);
        vec3 rainbow = 0.5 + 0.5 * cos(6.28318 * (ndotv * 1.28 + vPrismLocal.y * 0.34 + uPointer.x * 0.38 + vec3(0.0, 0.28, 0.58)));

        vec3 refrMix = mix(envRefr, prismCol * 1.22 + flowTint * 0.38 + rainbow * (0.34 * facetRim + 0.24 * capBoost), 0.52);
        vec3 reflMix = mix(envRefl, crystalCol * 0.74 + violetCol * 0.62 + rainbow * 0.28, 0.46);
        vec3 outCol = mix(refrMix, reflMix * 1.48, clamp(schlickF * 0.94 + facetRim * 0.38, 0.0, 1.0));
        outCol = mix(outCol, outCol * 0.88, uLightMode * 0.5);

        vec3 fresnelRimTint = mix(vec3(0.32, 0.98, 1.00), vec3(1.00, 0.36, 0.90), clamp(0.5 + 0.5 * gN.y, 0.0, 1.0));
        outCol += vec3(0.97, 0.99, 1.00) * (spec * 2.05) + mix(vec3(0.92, 0.98, 1.00), fresnelRimTint, 0.45) * pow(1.0 - ndotv, 3.0) * mix(1.05, 0.46, uLightMode);

        // Ultra-clear center window so sleek etched H2 shines inside deep faceted crystal
        float glassAlpha = clamp((0.04 + centerClear * 0.10) + schlickF * 0.88 + facetRim * 0.38 + capBoost * 0.24 + spec * 0.68, 0.04, 0.98) * uPrismActive;
        gl_FragColor = vec4(outCol, glassAlpha);
        #include <dithering_fragment>
        `
      );
  };

  return { backMat, innerMat, frontMat };
}

function buildEmeraldCrystalGeometry() {
  const w = 0.43;
  const d = 0.32;
  const b = 0.16;
  const ringPts = [
    [-w + b, d],
    [w - b, d],
    [w, d - b],
    [w, -d + b],
    [w - b, -d],
    [-w + b, -d],
    [-w, -d + b],
    [-w, d - b],
  ];
  const tiers = [
    { y: -1.16, sx: 0.50, sz: 0.50 },
    { y: -0.88, sx: 0.94, sz: 0.94 },
    { y: -0.10, sx: 1.00, sz: 1.00 },
    { y: 0.90, sx: 0.96, sz: 0.96 },
    { y: 1.24, sx: 0.54, sz: 0.54 },
  ];
  const botApex = [0, -1.34, 0];
  const topApex = [0, 1.68, 0];
  const rings = tiers.map((t) =>
    ringPts.map(([x, z]) => [x * t.sx, t.y, z * t.sz])
  );

  const verts = [];
  const pushTri = (a, bPt, c) => {
    verts.push(a[0], a[1], a[2], bPt[0], bPt[1], bPt[2], c[0], c[1], c[2]);
  };

  const n = ringPts.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    // Lower pavilion cap (bottomApex -> R0[j] -> R0[i])
    pushTri(botApex, rings[0][j], rings[0][i]);
    // Tapered body belts (R0->R1, R1->R2, R2->R3)
    for (let k = 0; k < rings.length - 1; k++) {
      const A = rings[k][i];
      const B = rings[k][j];
      const C = rings[k + 1][j];
      const D = rings[k + 1][i];
      pushTri(A, B, C);
      pushTri(A, C, D);
    }
    // Upper diamond crown (R4[i] -> R4[j] -> topApex)
    pushTri(rings[4][i], rings[4][j], topApex);
  }

  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array(verts), 3));
  geo.computeVertexNormals();
  return geo;
}

function createCrystalPrismGroup(texCrystal, texPrismatic, texViolet, shared) {
  const { backMat, innerMat, frontMat } = createPrismMaterials(texCrystal, texPrismatic, texViolet, shared);

  const obeliskGeo = buildEmeraldCrystalGeometry();

  const backCrystal = new Mesh(obeliskGeo, backMat);
  backCrystal.renderOrder = 1;
  const innerCrystal = new Mesh(obeliskGeo, innerMat);
  innerCrystal.scale.set(0.74, 0.86, 0.70);
  innerCrystal.rotation.y = 0.16;
  innerCrystal.renderOrder = 1;
  const frontCrystal = new Mesh(obeliskGeo, frontMat);
  frontCrystal.renderOrder = 3;

  const isLight = shared.uLightMode.value > 0.5;
  const prismEdgeMat = new LineBasicMaterial({
    color: new Color('#e6fbff'),
    transparent: true,
    opacity: isLight ? 0.03 : 0.095,
    blending: AdditiveBlending,
    depthWrite: false,
    depthTest: true,
  });
  const crystalEdges = new LineSegments(new EdgesGeometry(obeliskGeo, 34), prismEdgeMat);
  crystalEdges.renderOrder = 4;

  // Slender architectural etched holographic "H2" suspended in the crystal heart
  const hHoloGeo = new ExtrudeGeometry(
    (() => {
      const s = new Shape();
      s.moveTo(-0.78, -0.92);
      s.lineTo(-0.60, -0.92);
      s.lineTo(-0.60, -0.06);
      s.lineTo(-0.20, -0.06);
      s.lineTo(-0.20, -0.92);
      s.lineTo(-0.02, -0.92);
      s.lineTo(-0.02, 0.92);
      s.lineTo(-0.20, 0.92);
      s.lineTo(-0.20, 0.08);
      s.lineTo(-0.60, 0.08);
      s.lineTo(-0.60, 0.92);
      s.lineTo(-0.78, 0.92);
      s.closePath();
      return s;
    })(),
    { depth: 0.20, bevelEnabled: true, bevelThickness: 0.026, bevelSize: 0.016, bevelSegments: 1 }
  );
  hHoloGeo.translate(0.0, 0.02, -0.10);

  const twoHoloGeo = new ExtrudeGeometry(
    (() => {
      const s = new Shape();
      s.moveTo(-0.04, 0.32);
      s.bezierCurveTo(0.06, 0.62, 0.40, 0.68, 0.68, 0.58);
      s.bezierCurveTo(0.92, 0.48, 0.96, 0.22, 0.86, -0.02);
      s.bezierCurveTo(0.76, -0.26, 0.52, -0.44, 0.18, -0.74);
      s.lineTo(0.88, -0.74);
      s.lineTo(0.88, -0.92);
      s.lineTo(-0.08, -0.92);
      s.lineTo(-0.08, -0.74);
      s.bezierCurveTo(0.32, -0.38, 0.58, -0.18, 0.68, 0.04);
      s.bezierCurveTo(0.76, 0.22, 0.70, 0.40, 0.50, 0.44);
      s.bezierCurveTo(0.30, 0.46, 0.18, 0.34, 0.12, 0.18);
      s.closePath();
      return s;
    })(),
    { depth: 0.20, bevelEnabled: true, bevelThickness: 0.026, bevelSize: 0.016, bevelSegments: 1, curveSegments: 24 }
  );
  twoHoloGeo.translate(0.0, 0.02, -0.02);

  const holoMat = new ShaderMaterial({
    vertexShader: HOLO_H2_VERT,
    fragmentShader: HOLO_H2_FRAG,
    uniforms: {
      uTime: shared.uTime,
      uPrismActive: shared.uPrismActive,
      uLightMode: shared.uLightMode,
      uPointer: shared.uPointer,
    },
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    blending: AdditiveBlending,
  });

  const holoEdgeMat = new LineBasicMaterial({
    color: new Color('#9bf8ff'),
    transparent: true,
    opacity: isLight ? 0.10 : 0.26,
    blending: AdditiveBlending,
    depthWrite: false,
  });

  const holoGroup = new Group();
  const hHoloMesh = new Mesh(hHoloGeo, holoMat);
  const twoHoloMesh = new Mesh(twoHoloGeo, holoMat);
  hHoloMesh.renderOrder = 2;
  twoHoloMesh.renderOrder = 2;
  const hHoloEdges = new LineSegments(new EdgesGeometry(hHoloGeo, 30), holoEdgeMat);
  const twoHoloEdges = new LineSegments(new EdgesGeometry(twoHoloGeo, 30), holoEdgeMat);
  hHoloEdges.renderOrder = 2;
  twoHoloEdges.renderOrder = 2;
  holoGroup.add(hHoloMesh, twoHoloMesh, hHoloEdges, twoHoloEdges);
  holoGroup.scale.set(0.24, 0.29, 0.26);
  holoGroup.position.set(0, 0.08, 0);

  const obeliskPivot = new Group();
  obeliskPivot.add(backCrystal, innerCrystal, holoGroup, frontCrystal, crystalEdges);

  // Compact dark smoked obsidian-glass plinth matching the emerald-cut crystal base
  const plinthShape = new Shape();
  const pw = 0.54;
  const pc = 0.03;
  plinthShape.moveTo(-pw + pc, -pw);
  plinthShape.lineTo(pw - pc, -pw);
  plinthShape.lineTo(pw, -pw + pc);
  plinthShape.lineTo(pw, pw - pc);
  plinthShape.lineTo(pw - pc, pw);
  plinthShape.lineTo(-pw + pc, pw);
  plinthShape.lineTo(-pw, pw - pc);
  plinthShape.lineTo(-pw, -pw + pc);
  plinthShape.closePath();

  const plinthGeo = new ExtrudeGeometry(plinthShape, {
    depth: 0.11,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.016,
    bevelSegments: 1,
  });
  plinthGeo.rotateX(-Math.PI / 2);
  plinthGeo.translate(0, -1.46, 0);

  const plinthMat = new ShaderMaterial({
    vertexShader: PLINTH_VERT,
    fragmentShader: PLINTH_FRAG,
    uniforms: {
      uTime: shared.uTime,
      uPrismActive: shared.uPrismActive,
      uLightMode: shared.uLightMode,
      uPointer: shared.uPointer,
    },
    transparent: true,
    depthWrite: true,
    side: FrontSide,
  });
  const plinthMesh = new Mesh(plinthGeo, plinthMat);
  plinthMesh.rotation.y = 0.34;
  plinthMesh.renderOrder = 1;

  const plinthEdgeMat = new LineBasicMaterial({
    color: new Color('#88ecff'),
    transparent: true,
    opacity: isLight ? 0.06 : 0.18,
    blending: AdditiveBlending,
    depthWrite: false,
  });
  const plinthEdges = new LineSegments(new EdgesGeometry(plinthGeo, 24), plinthEdgeMat);
  plinthEdges.rotation.y = 0.34;
  plinthEdges.renderOrder = 2;

  const floorGlowMat = new ShaderMaterial({
    uniforms: { uPrismActive: shared.uPrismActive, uLightMode: shared.uLightMode },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      precision highp float;
      uniform float uPrismActive;
      uniform float uLightMode;
      varying vec2 vUv;
      void main() {
        if (uPrismActive < 0.005) discard;
        float d = length(vUv - 0.5);
        float g = exp(-d * d * 12.0) * smoothstep(0.5, 0.12, d);
        vec3 c1 = vec3(0.14, 0.94, 1.00);
        vec3 c2 = vec3(0.56, 0.36, 1.00);
        vec3 c3 = vec3(0.95, 0.38, 0.90);
        vec3 col = vUv.x < 0.5 ? mix(c1, c2, vUv.x * 2.0) : mix(c2, c3, (vUv.x - 0.5) * 2.0);
        gl_FragColor = vec4(col, g * mix(0.42, 0.16, uLightMode) * uPrismActive);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const floorGlow = new Mesh(new PlaneGeometry(4.4, 2.5), floorGlowMat);
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.y = -1.52;
  floorGlow.renderOrder = 0;

  const prismGroup = new Group();
  prismGroup.add(floorGlow, plinthMesh, plinthEdges, obeliskPivot);
  prismGroup.visible = false;
  return {
    group: prismGroup,
    obeliskPivot,
    holoGroup,
    prismEdgeMat,
    holoEdgeMat,
    plinthEdgeMat,
  };
}

function samplePrismSpirals(count) {
  const arr = new Float32Array(count * 3);
  const ribbonCount = Math.floor(count * 0.78);
  const ribbons = 2;

  for (let i = 0; i < count; i++) {
    if (i < ribbonCount) {
      const rIdx = i % ribbons;
      const t = Math.random();
      const y = -1.75 + t * 3.85;
      const rBase = 0.68 + 0.58 * Math.sin(t * Math.PI * 0.90);
      const theta = t * Math.PI * 2 * 2.15 + rIdx * Math.PI;
      const rOff = (Math.random() - 0.5) * 0.035;
      const ribbonH = (Math.random() - 0.5) * 0.14;
      arr[i * 3] = Math.cos(theta) * (rBase + rOff);
      arr[i * 3 + 1] = y + ribbonH;
      arr[i * 3 + 2] = Math.sin(theta) * (rBase + rOff);
    } else {
      // Soft wide horizontal galactic mist sweeps framing the crystal prism
      const waveIdx = i % 2;
      const x = (Math.random() * 2 - 1) * 5.2;
      const spread = (Math.random() - 0.5) * 0.28;
      const yBase = waveIdx === 0 ? 0.56 * Math.sin(x * 0.50) : -0.42 * Math.cos(x * 0.44);
      arr[i * 3] = x;
      arr[i * 3 + 1] = yBase + spread;
      arr[i * 3 + 2] = -0.85 - Math.random() * 1.55;
    }
  }
  return arr;
}

function createPrismMist(shared, isMobile) {
  const count = isMobile ? 280 : 440;
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const seeds = new Float32Array(count);

  const spiralEnd = Math.floor(count * 0.72);
  for (let i = 0; i < count; i++) {
    if (i < spiralEnd) {
      const rIdx = i % 2;
      const t = i / spiralEnd;
      const y = -1.65 + t * 3.75;
      const r = 0.74 + 0.54 * Math.sin(t * Math.PI * 0.88);
      const theta = t * Math.PI * 2 * 2.2 + rIdx * 3.14159;
      positions[i * 3] = Math.cos(theta) * r + (Math.random() * 2 - 1) * 0.08;
      positions[i * 3 + 1] = y + (Math.random() * 2 - 1) * 0.06;
      positions[i * 3 + 2] = Math.sin(theta) * r + (Math.random() * 2 - 1) * 0.08;
      phases[i] = rIdx * 3.14159;
    } else {
      const waveIdx = i % 2;
      const x = ((i - spiralEnd) / Math.max(1, count - spiralEnd)) * 10.2 - 5.1;
      positions[i * 3] = x;
      positions[i * 3 + 1] = (waveIdx === 0 ? 0.58 * Math.sin(x * 0.52) : -0.42 * Math.cos(x * 0.45)) + (Math.random() - 0.5) * 0.24;
      positions[i * 3 + 2] = -1.05 - Math.random() * 0.9;
      phases[i] = waveIdx * 1.57;
    }
    seeds[i] = Math.random();
  }

  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(positions, 3));
  geo.setAttribute('aPhase', new BufferAttribute(phases, 1));
  geo.setAttribute('aSeed', new BufferAttribute(seeds, 1));

  const mat = new ShaderMaterial({
    vertexShader: PRISM_MIST_VERT,
    fragmentShader: PRISM_MIST_FRAG,
    uniforms: {
      uTime: shared.uTime,
      uPrismActive: shared.uPrismActive,
      uPixelRatio: shared.uPixelRatio,
      uPointer3D: shared.uPointer3D,
      uPointerStrength: shared.uPointerStrength,
      uLightMode: shared.uLightMode,
    },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });

  const pts = new Points(geo, mat);
  pts.renderOrder = 1;
  pts.visible = false;
  return pts;
}

/**
 * Sample 85% of hero particles along nested sparkling core + misty halo tubes
 * wrapping diagonally around H2, plus 15% outer ambient stardust via MeshSurfaceSampler.
 */
function sampleVolumetricStreams(trails, count, yOffset) {
  const streamCount = Math.floor(count * 0.85);
  const perTrail = Math.floor(streamCount / trails.length);
  const arr = new Float32Array(count * 3);
  const v = new Vector3();
  let ptr = 0;

  trails.forEach((tr, idx) => {
    const nTotal = idx === trails.length - 1 ? streamCount - ptr : perTrail;
    const nCore = Math.floor(nTotal * 0.45);
    const nHalo = nTotal - nCore;

    const layers = [
      { n: nCore, r: 0.045 },
      { n: nHalo, r: 0.22 },
    ];

    for (const layer of layers) {
      const tubeGeo = new TubeGeometry(tr.curve, 110, layer.r, 6, true);
      tubeGeo.rotateX(tr.rot[0]);
      tubeGeo.rotateY(tr.rot[1]);
      tubeGeo.rotateZ(tr.rot[2]);
      const temp = new Mesh(tubeGeo, new MeshBasicMaterial());
      const sampler = new MeshSurfaceSampler(temp).build();

      for (let i = 0; i < layer.n; i++) {
        sampler.sample(v);
        arr[ptr * 3] = v.x;
        arr[ptr * 3 + 1] = v.y + yOffset;
        arr[ptr * 3 + 2] = v.z;
        ptr++;
      }
      tubeGeo.dispose();
      temp.material.dispose();
    }
  });

  const ambientCount = count - ptr;
  const ambGeo = new IcosahedronGeometry(3.4, 2);
  const ambMesh = new Mesh(ambGeo, new MeshBasicMaterial());
  const ambSampler = new MeshSurfaceSampler(ambMesh).build();
  const hollowRadius = 1.6;

  for (let i = 0; i < ambientCount; i++) {
    ambSampler.sample(v);
    const rxy = Math.hypot(v.x / 1.35, v.y);
    if (rxy < hollowRadius) {
      const push = hollowRadius / Math.max(rxy, 0.2);
      v.x *= push;
      v.y *= push;
    }
    if (v.z > -0.15) v.z -= 0.75;
    arr[ptr * 3] = v.x;
    arr[ptr * 3 + 1] = v.y + yOffset;
    arr[ptr * 3 + 2] = v.z;
    ptr++;
  }
  ambGeo.dispose();
  ambMesh.material.dispose();

  return arr;
}

function buildDiagonalVortexPoints(rx, ry, rz, tiltX, phase) {
  const pts = [];
  const count = 40;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const x = Math.cos(a) * rx + Math.sin(a * 2.0 + phase) * 0.09;
    const y = Math.sin(a) * ry + Math.cos(a * 2.0 + phase) * 0.08 + Math.cos(a) * tiltX;
    const z = Math.sin(a * 2.0 + phase * 0.5) * rz;
    pts.push(new Vector3(x, y, z));
  }
  return pts;
}

/* ==========================================================================
   7. Single Canvas WebGL Boot (No Loading Screen, Instant Fallback Poster)
   ========================================================================== */
const canvas = document.getElementById('scene-canvas');
const poster = document.getElementById('scene-poster');

function bootWebGL() {
  if (!canvas) return;

  const isMobile =
    window.matchMedia('(max-width: 768px)').matches ||
    (navigator.maxTouchPoints > 0 && window.innerWidth <= 900);

  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2.0);
  const particleCount = isMobile ? 12800 : 26000;

  let renderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
      stencil: false,
      depth: true,
    });
  } catch {
    document.documentElement.classList.add('no-webgl');
    return;
  }

  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(new Color('#050507'), 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(
    isMobile ? 52 : 44,
    window.innerWidth / window.innerHeight,
    0.1,
    55
  );
  camera.position.set(0, 0.08, isMobile ? 6.65 : 5.45);

  const loader = new TextureLoader();
  const loadMatcap = (url) => {
    const tex = loader.load(url);
    tex.colorSpace = SRGBColorSpace;
    return tex;
  };
  const texCrystal = loadMatcap('assets/matcaps/crystal-glass.webp');
  const texPrismatic = loadMatcap('assets/matcaps/prismatic-holo.webp');
  const texViolet = loadMatcap('assets/matcaps/iridescent-violet.webp');

  const isLightTheme = () => false;
  const serviceTintCurrent = new Color(window.H2ActiveService?.hex || '#22d3ee');
  const serviceTintTarget = serviceTintCurrent.clone();
  const shared = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uHeroFade: { value: 1.0 },
    uOrbitActive: { value: 0.0 },
    uOrbitProgress: { value: 0.0 },
    uPrismActive: { value: 0.0 },
    uServicesActive: { value: 0.0 },
    uOrbitTint: { value: orbitState.activeTint },
    uServiceTint: { value: serviceTintCurrent },
    uPixelRatio: { value: dpr },
    uLightMode: { value: isLightTheme() ? 1.0 : 0.0 },
    uPointer: { value: new Vector2(0, 0) },
    uPointer3D: { value: new Vector3(10, 10, 0) },
    uPointerStrength: { value: 0 },
    uRingMouse: { value: new Vector2(0, 0) },
  };

  // Photorealistic diamond-cut refractive crystal H2
  const { backMat, frontMat } = createCrystalH2Materials(texCrystal, texPrismatic, texViolet, shared);

  const { group: h2Group, edgeFrontMat, sparkleMat } = createSculptedH2Group(
    backMat,
    frontMat,
    shared,
    dpr
  );
  const baseHeroY = isMobile ? 0.80 : 0.72;
  const heroScale = isMobile ? 0.60 : 0.72;
  h2Group.position.set(0, baseHeroY, 0);
  h2Group.scale.setScalar(heroScale);
  scene.add(h2Group);

  // 3 wide volumetric galactic nebula-mist trails wrapping diagonally around H2
  const trailSpecs = [
    { pts: buildDiagonalVortexPoints(2.25, 0.86, 1.15, 0.34, 0.0), width: 0.56, phase: 0.0, order: 1, rot: [0.30, 0.22, -0.34] },
    { pts: buildDiagonalVortexPoints(2.55, 1.05, 1.32, -0.28, 2.1), width: 0.68, phase: 2.1, order: 4, rot: [-0.24, -0.18, 0.30] },
    { pts: buildDiagonalVortexPoints(1.92, 0.72, 0.96, 0.24, 4.2), width: 0.44, phase: 4.2, order: 1, rot: [0.38, -0.24, 0.42] },
  ];

  const trails = trailSpecs.map((spec) => {
    const t = createVolumetricTrail(spec.pts, spec.width, spec.phase, spec.order, shared);
    t.mesh.position.y = baseHeroY;
    t.mesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
    scene.add(t.mesh);
    return { mesh: t.mesh, curve: t.curve, rot: spec.rot };
  });

  // High-density volumetric galactic particle trails + Work Orbit vortex + Standing Crystal Prism + Services depth
  const posA = sampleVolumetricStreams(trails, particleCount, baseHeroY * 0.55);
  const posB = sampleVortexOrbit(particleCount);
  const posPrism = samplePrismSpirals(particleCount);
  const posC = sampleServicesDepth(particleCount);

  const vortexMist = createVortexMist(shared, isMobile);
  scene.add(vortexMist);

  const prismRig = createCrystalPrismGroup(texCrystal, texPrismatic, texViolet, shared);
  scene.add(prismRig.group);

  const prismMist = createPrismMist(shared, isMobile);
  scene.add(prismMist);

  const seeds = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    seeds[i * 3] = Math.random();
    seeds[i * 3 + 1] = Math.random();
    seeds[i * 3 + 2] = Math.random();
  }

  const particleGeo = new BufferGeometry();
  particleGeo.setAttribute('position', new BufferAttribute(posA, 3));
  particleGeo.setAttribute('aTargetB', new BufferAttribute(posB, 3));
  particleGeo.setAttribute('aTargetPrism', new BufferAttribute(posPrism, 3));
  particleGeo.setAttribute('aTargetC', new BufferAttribute(posC, 3));
  particleGeo.setAttribute('aSeed', new BufferAttribute(seeds, 3));

  const particleUniforms = {
    uTime: shared.uTime,
    uScroll: shared.uScroll,
    uHeroFade: shared.uHeroFade,
    uOrbitActive: shared.uOrbitActive,
    uOrbitProgress: shared.uOrbitProgress,
    uPrismActive: shared.uPrismActive,
    uServicesActive: shared.uServicesActive,
    uOrbitTint: shared.uOrbitTint,
    uServiceTint: shared.uServiceTint,
    uMorph1: { value: 0 },
    uMorphPrism: { value: 0 },
    uMorph2: { value: 0 },
    uPixelRatio: { value: dpr },
    uPointScale: { value: isMobile ? 0.94 : 1.0 },
    uPointer3D: shared.uPointer3D,
    uPointerStrength: shared.uPointerStrength,
    uRingMouse: shared.uRingMouse,
    uLightMode: shared.uLightMode,
  };

  const particleMat = new ShaderMaterial({
    vertexShader: PARTICLE_VERT,
    fragmentShader: PARTICLE_FRAG,
    uniforms: particleUniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });

  const particlePoints = new Points(particleGeo, particleMat);
  particlePoints.position.y = baseHeroY * 0.45;
  particlePoints.renderOrder = 2;
  scene.add(particlePoints);

  // Scroll & Pointer state
  const state = {
    scroll: 0,
    heroProgress: 0,
    morph1: 0,
    morphPrism: 0,
    morph2: 0,
    pointerNdc: new Vector2(0, 0),
    pointerTarget3D: new Vector3(0, 0, 0),
    pointerActive: 0,
  };

  const prismState = {
    presence: 0,
    progress: 0,
    enter: 0,
    exit: 0,
  };
  const prismCaption = document.querySelector('.prism-caption-wrap');

  ScrollTrigger.create({
    trigger: 'main',
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate(self) {
      state.scroll = self.progress;
    },
  });

  ScrollTrigger.create({
    trigger: '#hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true,
    onUpdate(self) {
      state.heroProgress = self.progress;
      state.morph1 = gsap.utils.clamp(0, 1, self.progress / 0.85);
    },
    onLeave() {
      state.heroProgress = 1;
      state.morph1 = 1;
    },
    onLeaveBack() {
      state.heroProgress = 0;
      state.morph1 = 0;
    },
  });

  ScrollTrigger.create({
    trigger: '#prism-transition',
    start: 'top 98%',
    end: 'top 25%',
    scrub: true,
    onUpdate(self) {
      state.morphPrism = self.progress;
    },
    onLeave() {
      state.morphPrism = 1;
    },
    onLeaveBack() {
      state.morphPrism = 0;
    },
  });

  ScrollTrigger.create({
    trigger: '#prism-transition',
    start: 'top 86%',
    end: 'bottom 36%',
    scrub: true,
    onUpdate(self) {
      const p = self.progress;
      const ss = (x) => {
        const c = Math.max(0, Math.min(1, x));
        return c * c * (3 - 2 * c);
      };
      prismState.progress = p;
      if (p < 0.24) {
        prismState.enter = ss(p / 0.24);
        prismState.exit = 0;
        prismState.presence = prismState.enter;
      } else if (p > 0.60) {
        prismState.enter = 1;
        prismState.exit = ss((p - 0.60) / 0.40);
        prismState.presence = 1.0 - prismState.exit;
      } else {
        prismState.enter = 1;
        prismState.exit = 0;
        prismState.presence = 1.0;
      }
    },
    onLeave() {
      prismState.presence = 0;
      prismState.exit = 1;
      prismState.enter = 1;
    },
    onLeaveBack() {
      prismState.presence = 0;
      prismState.exit = 0;
      prismState.enter = 0;
    },
  });

  ScrollTrigger.create({
    trigger: '#services',
    start: 'top 98%',
    end: 'top 28%',
    scrub: true,
    onUpdate(self) {
      state.morph2 = self.progress;
    },
    onLeave() {
      state.morph2 = 1;
    },
    onLeaveBack() {
      state.morph2 = 0;
    },
  });

  window.addEventListener('h2:service', (e) => {
    if (e.detail?.hex) serviceTintTarget.set(e.detail.hex);
  });

  const onPointer = (e) => {
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    const cy = e.touches ? e.touches[0].clientY : e.clientY;
    const nx = (cx / window.innerWidth) * 2 - 1;
    const ny = -(cy / window.innerHeight) * 2 + 1;
    state.pointerNdc.set(nx, ny);
    state.pointerTarget3D.set(nx * (isMobile ? 2.6 : 3.6), ny * 2.3, -0.8);
    state.pointerActive = 1.0;
  };

  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('touchmove', onPointer, { passive: true });
  window.addEventListener('pointerleave', () => { state.pointerActive = 0; }, { passive: true });

  let lastResizeW = window.innerWidth;
  let lastResizeH = window.innerHeight;
  window.addEventListener(
    'resize',
    () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const nextMob = w <= 768;
      if (nextMob && w === lastResizeW && Math.abs(h - lastResizeH) < 160) {
        return;
      }
      lastResizeW = w;
      lastResizeH = h;
      const nextDpr = Math.min(window.devicePixelRatio || 1, nextMob ? 1.5 : 2.0);
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h, false);
      camera.fov = nextMob ? 52 : 44;
      camera.aspect = w / h;
      camera.position.z = nextMob ? 6.65 : 5.45;
      camera.updateProjectionMatrix();
      shared.uPixelRatio.value = nextDpr;
      particleUniforms.uPixelRatio.value = nextDpr;
      sparkleMat.uniforms.uPixelRatio.value = nextDpr;
      h2Group.scale.setScalar(nextMob ? 0.60 : 0.72);
    },
    { passive: true }
  );

  let hidden = false;
  document.addEventListener('visibilitychange', () => {
    hidden = document.hidden;
  });

  const clock = new Clock();
  let firstFrame = false;

  const tick = () => {
    requestAnimationFrame(tick);
    if (hidden) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime * (reducedMotion ? 0.15 : 1.0);

    shared.uTime.value = t;
    shared.uScroll.value = state.scroll;
    shared.uPointer.value.lerp(state.pointerNdc, dt * 5.5);
    shared.uPointer3D.value.lerp(state.pointerTarget3D, dt * 6.5);
    state.pointerActive = Math.max(0, state.pointerActive - dt * 1.80);
    const ptrRate = state.pointerActive > shared.uPointerStrength.value ? 5.0 : 4.0;
    shared.uPointerStrength.value = MathUtils.lerp(
      shared.uPointerStrength.value,
      state.pointerActive,
      Math.min(1, dt * ptrRate)
    );

    const ringTargetX = state.pointerNdc.x * state.pointerActive;
    const ringTargetY = state.pointerNdc.y * state.pointerActive;
    const ringRate = state.pointerActive > 0.05 ? 4.8 : 4.2;
    shared.uRingMouse.value.x = MathUtils.lerp(shared.uRingMouse.value.x, ringTargetX, Math.min(1, dt * ringRate));
    shared.uRingMouse.value.y = MathUtils.lerp(shared.uRingMouse.value.y, ringTargetY, Math.min(1, dt * ringRate));

    particleUniforms.uMorph1.value = state.morph1;
    particleUniforms.uMorphPrism.value = state.morphPrism;
    particleUniforms.uMorph2.value = state.morph2;

    const s = state.scroll;
    // Clean fade-out & backward recession tied directly to #hero exit progress
    const rawRecede = gsap.utils.clamp(0, 1, state.heroProgress / 0.75);
    const recede = rawRecede * rawRecede * (3 - 2 * rawRecede);
    const heroFade = Math.max(0.0, 1.0 - recede);
    shared.uHeroFade.value = heroFade;
    shared.uOrbitActive.value = MathUtils.lerp(
      shared.uOrbitActive.value,
      orbitState.orbitPresence,
      dt * 6.5
    );
    shared.uOrbitProgress.value = orbitState.currentProgress;
    shared.uPrismActive.value = MathUtils.lerp(
      shared.uPrismActive.value,
      prismState.presence,
      dt * 6.5
    );
    shared.uServicesActive.value = MathUtils.lerp(
      shared.uServicesActive.value,
      state.morph2,
      dt * 5.2
    );
    serviceTintCurrent.lerp(serviceTintTarget, Math.min(1, dt * 3.4));

    const lightThemeNow = isLightTheme();
    const heroVisible = heroFade > 0.005;
    h2Group.visible = heroVisible;
    edgeFrontMat.opacity = (lightThemeNow ? 0.10 : 0.24) * heroFade;

    const orbitVisible = shared.uOrbitActive.value > 0.01;
    vortexMist.visible = orbitVisible;
    if (orbitVisible) {
      vortexMist.position.z = -1.15;
      vortexMist.rotation.y = t * 0.16 + orbitState.currentProgress * 0.55;
    }

    const currentMob = window.innerWidth <= 768;
    const prismActiveVal = shared.uPrismActive.value;
    const prismVisible = prismActiveVal > 0.005;
    prismRig.group.visible = prismVisible;
    prismMist.visible = prismVisible;
    if (prismVisible) {
      const prismBaseY = currentMob ? 0.28 : 0.24;
      const enterOffset = (1.0 - prismState.enter) * -0.38;
      const exitLift = prismState.exit * 0.58;
      const exitZ = -((1.0 - prismState.enter) * 1.15 + prismState.exit * 2.85);
      const scaleFactor = (currentMob ? 0.74 : 0.85) * (0.86 + prismState.enter * 0.14) * (1.0 - prismState.exit * 0.44);

      prismRig.group.position.set(0, prismBaseY + enterOffset + exitLift + Math.sin(t * 0.65) * 0.03, exitZ);
      prismRig.group.scale.setScalar(scaleFactor);
      prismRig.obeliskPivot.rotation.y =
        0.22 + Math.sin(t * 0.42) * 0.14 + (prismState.progress - 0.5) * 0.75 + prismState.exit * 0.65 + state.pointerNdc.x * 0.42;
      prismRig.obeliskPivot.rotation.x = 0.04 + state.pointerNdc.y * 0.14;
      prismRig.holoGroup.rotation.y = -prismRig.obeliskPivot.rotation.y * 0.52 + Math.sin(t * 0.6) * 0.06;
      prismRig.prismEdgeMat.opacity = (lightThemeNow ? 0.03 : 0.095) * prismActiveVal;
      prismRig.holoEdgeMat.opacity = (lightThemeNow ? 0.10 : 0.26) * prismActiveVal;
      prismRig.plinthEdgeMat.opacity = (lightThemeNow ? 0.06 : 0.18) * prismActiveVal;
      prismMist.position.set(0, prismBaseY + enterOffset + exitLift, exitZ * 0.45);
    }

    if (prismCaption) {
      prismCaption.style.opacity = Math.min(1, prismActiveVal * 1.18).toFixed(3);
      prismCaption.style.transform = `translate3d(0, ${((1 - prismActiveVal) * 12).toFixed(1)}px, 0)`;
    }

    updateOrbitCards(state.pointerNdc.x, state.pointerNdc.y, dt);

    const activeHeroY = currentMob ? 0.80 : 0.72;
    const activeHeroScale = currentMob ? 0.60 : 0.72;

    if (heroVisible) {
      // Proud 3/4 crystal angle matching reference + smooth backward recession on scroll
      h2Group.rotation.y = 0.38 + Math.sin(t * 0.45) * 0.14 + s * Math.PI * 1.15 + state.pointerNdc.x * 0.32;
      h2Group.rotation.x = 0.08 + Math.cos(t * 0.36) * 0.05 + state.pointerNdc.y * 0.18 - s * 0.15;
      h2Group.position.y = activeHeroY + Math.sin(t * 0.8) * 0.05 + recede * 0.45;
      h2Group.position.z = -recede * 5.6;
      h2Group.scale.setScalar(activeHeroScale * (1.0 - recede * 0.42));
    }

    trails.forEach((tr, idx) => {
      tr.mesh.visible = heroVisible;
      if (!heroVisible) return;
      const sign = idx % 2 === 0 ? 1 : -1;
      tr.mesh.position.y = activeHeroY + recede * 0.25;
      tr.mesh.position.z = -recede * 3.2;
      tr.mesh.rotation.z = tr.rot[2] + sign * (t * 0.09 + s * 0.95);
      tr.mesh.rotation.y = tr.rot[1] + sign * (t * 0.06) + state.pointerNdc.x * 0.15;
      tr.mesh.rotation.x = tr.rot[0] + Math.sin(t * 0.22 + idx) * 0.05 + state.pointerNdc.y * 0.12;
    });

    particlePoints.position.y = activeHeroY * 0.45 * heroFade + (currentMob ? 0.28 : 0.24) * shared.uPrismActive.value;
    particlePoints.position.z = MathUtils.lerp(
      MathUtils.lerp(-recede * 1.2, -1.15, shared.uOrbitActive.value),
      -0.45,
      shared.uPrismActive.value
    );
    const heroRotWeight = Math.max(0, 1.0 - shared.uOrbitActive.value - shared.uPrismActive.value - shared.uServicesActive.value);
    particlePoints.rotation.y =
      (-t * 0.065 + s * Math.PI * 0.75 + state.pointerNdc.x * 0.14) * heroRotWeight +
      state.pointerNdc.x * 0.06 * shared.uServicesActive.value;
    particlePoints.rotation.x =
      (Math.sin(t * 0.18) * 0.08 + state.pointerNdc.y * 0.1) * heroRotWeight +
      state.pointerNdc.y * 0.04 * shared.uServicesActive.value;

    const camParallax = 1.0 - Math.max(shared.uOrbitActive.value, shared.uPrismActive.value) * 0.52;
    camera.position.x = MathUtils.lerp(camera.position.x, state.pointerNdc.x * 0.36 * camParallax, dt * 3.0);
    camera.position.y = MathUtils.lerp(camera.position.y, 0.08 + state.pointerNdc.y * 0.24 * camParallax, dt * 3.0);
    camera.lookAt(0, 0.12, 0);

    renderer.render(scene, camera);

    if (!firstFrame) {
      firstFrame = true;
      canvas.classList.add('is-ready');
      if (poster) poster.classList.add('is-hidden');
    }
  };

  tick();
}

bootWebGL();
