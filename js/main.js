/* ============================================================
   PAN & MÁS — main.js
   Nav · Menu Tabs · Drinks Tabs · Scroll Reveal · Parallax
   Loading Screen · Back to Top · WhatsApp · Cookie Consent
   Lenis Smooth Scroll
   ============================================================ */

'use strict';

/* ============================================================
   LOADING SCREEN
   Shows on first visit per session only.
   ============================================================ */

(function () {
  const loader = document.getElementById('loader');
  if (!loader) return;

  if (sessionStorage.getItem('pm_visited')) {
    loader.remove();
    return;
  }

  sessionStorage.setItem('pm_visited', '1');

  const dismiss = () => {
    loader.classList.add('loader--hidden');
    loader.addEventListener('transitionend', () => loader.remove(), { once: true });
  };

  if (document.readyState === 'complete') {
    setTimeout(dismiss, 700);
  } else {
    window.addEventListener('load', () => setTimeout(dismiss, 700), { once: true });
  }
})();

/* ============================================================
   NAV — scroll state + fixed background
   ============================================================ */

(function () {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const SCROLL_THRESHOLD = 60;

  const update = () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > SCROLL_THRESHOLD);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* ============================================================
   MOBILE NAV — overlay toggle with focus trap
   ============================================================ */

(function () {
  const nav      = document.getElementById('nav');
  const toggle   = document.getElementById('nav-toggle');
  const overlay  = document.getElementById('nav-mobile');
  if (!toggle || !overlay) return;

  const focusableSelectors = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function openMenu() {
    overlay.classList.add('nav__mobile--open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label',
      (window.__pmTranslations && window.__pmTranslations['nav.toggle.close']) || 'Cerrar menú');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const first = overlay.querySelector(focusableSelectors);
    if (first) first.focus();
  }

  function closeMenu() {
    overlay.classList.remove('nav__mobile--open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label',
      (window.__pmTranslations && window.__pmTranslations['nav.toggle.open']) || 'Abrir menú');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    toggle.focus();
  }

  toggle.addEventListener('click', () => {
    toggle.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
  });

  /* Close on any nav link click */
  overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* Keyboard: Escape closes, Tab traps focus */
  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('nav__mobile--open')) return;

    if (e.key === 'Escape') {
      closeMenu();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = [...overlay.querySelectorAll(focusableSelectors)];
      if (!focusable.length) return;
      const first = focusable[0];
      const last  = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });
})();

/* ============================================================
   GENERIC TABLIST FACTORY
   Works for both #menu and #drinks tab groups.
   ============================================================ */

function initTabGroup(tablistSelector, tabSelector, panelClass, activeTabClass, hiddenPanelClass) {
  const tablist = document.querySelector(tablistSelector);
  if (!tablist) return;

  const tabs   = Array.from(tablist.querySelectorAll(tabSelector));
  const panels = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));

  function activate(tab) {
    tabs.forEach(t => {
      t.classList.remove(activeTabClass);
      t.setAttribute('aria-selected', 'false');
      t.setAttribute('tabindex', '-1');
    });
    panels.forEach(p => { if (p) p.classList.add(hiddenPanelClass); });

    tab.classList.add(activeTabClass);
    tab.setAttribute('aria-selected', 'true');
    tab.removeAttribute('tabindex');

    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    if (panel) panel.classList.remove(hiddenPanelClass);
  }

  tablist.addEventListener('click', (e) => {
    const tab = e.target.closest(tabSelector);
    if (tab && tabs.includes(tab)) activate(tab);
  });

  tablist.addEventListener('keydown', (e) => {
    const current = document.activeElement;
    if (!tabs.includes(current)) return;
    const idx = tabs.indexOf(current);
    let next;
    if      (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
    else if (e.key === 'ArrowLeft')  next = tabs[(idx - 1 + tabs.length) % tabs.length];
    else if (e.key === 'Home')       next = tabs[0];
    else if (e.key === 'End')        next = tabs[tabs.length - 1];
    if (next) { e.preventDefault(); activate(next); next.focus(); }
  });

  /* Init tabindex on non-first tabs */
  tabs.forEach((t, i) => { if (i !== 0) t.setAttribute('tabindex', '-1'); });
}

/* Init menu tabs */
initTabGroup(
  '#menu-tablist',
  '[role="tab"]',
  'menu__panel',
  'menu__tab--active',
  'menu__panel--hidden'
);

/* Init drinks tabs */
initTabGroup(
  '#drinks-tablist',
  '[role="tab"]',
  'drinks__panel',
  'drinks__tab--active',
  'drinks__panel--hidden'
);

/* ============================================================
   FIX MENU HEIGHT JUMP
   Pre-measures panels to prevent layout reflow on tab switch.
   ============================================================ */

function setMenuMinHeight(panelsSelector, containerSelector) {
  const panels    = document.querySelectorAll(panelsSelector);
  const container = document.querySelector(containerSelector);
  if (!panels.length || !container) return;

  let max = 0;
  panels.forEach(p => {
    p.style.display = 'block';
    max = Math.max(max, p.scrollHeight);
    p.style.display = '';
  });
  container.style.minHeight = max + 'px';
}

document.addEventListener('DOMContentLoaded', () => {
  setMenuMinHeight('.menu__panel', '.menu__panels');
});

window.addEventListener('resize', () => {
  setMenuMinHeight('.menu__panel', '.menu__panels');
});

/* ============================================================
   SCROLL REVEAL — IntersectionObserver (RedMotion skill)
   ============================================================ */

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    document.querySelectorAll('.reveal, .reveal--fade, .reveal--heading, .reveal--scale')
      .forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal, .reveal--fade, .reveal--heading, .reveal--scale')
    .forEach(el => observer.observe(el));
})();

/* ============================================================
   HERO PARALLAX — JS translateY (no background-attachment:fixed)
   ============================================================ */

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const img = document.getElementById('hero-parallax-img');
  if (!img) return;

  let ticking = false;

  function update() {
    img.style.transform = `translateY(${window.scrollY * 0.4}px)`;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
})();

/* ============================================================
   MOBILE BACKGROUND PARALLAX
   iOS Safari ignores background-attachment:fixed. On touch
   devices, create a fixed div and move it via translateY at
   0.3× scroll speed to simulate the depth effect.
   ============================================================ */

(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: none)').matches) return;

  const bg = document.createElement('div');
  bg.setAttribute('aria-hidden', 'true');
  bg.style.cssText = [
    'position:fixed',
    'top:0',
    'left:0',
    'width:100%',
    'height:100%',
    'z-index:-1',
    "background-image:url('../images/background.png')",
    'background-size:cover',
    'background-position:left center',
    'background-repeat:no-repeat',
    'will-change:transform',
    'pointer-events:none',
  ].join(';');

  document.body.prepend(bg);
  document.body.style.backgroundImage = 'none';

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        bg.style.transform = `translateY(${window.scrollY * -0.3}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* ============================================================
   BACK TO TOP
   ============================================================ */

(function () {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('back-to-top--visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   COOKIE CONSENT (GDPR — Spain)
   ============================================================ */

const CONSENT_KEY = 'pm_cookie_consent';

(function () {
  const banner     = document.getElementById('cookie-banner');
  const btnAccept  = document.getElementById('cookie-accept');
  const btnNec     = document.getElementById('cookie-necessary');
  if (!banner) return;

  function applyConsent(value) {
    localStorage.setItem(CONSENT_KEY, value);
    banner.hidden = true;
    if (value === 'accepted') loadGA4();
  }

  const stored = localStorage.getItem(CONSENT_KEY);
  if (stored === 'accepted') {
    loadGA4();
  } else if (!stored) {
    setTimeout(() => {
      banner.hidden = false;
      btnAccept && btnAccept.focus();
    }, 800);
  }

  btnAccept?.addEventListener('click', () => applyConsent('accepted'));
  btnNec?.addEventListener('click',    () => applyConsent('necessary'));
})();

/* ============================================================
   GOOGLE ANALYTICS 4 — loads only after consent
   Replace G-XXXXXXXXXX with real Measurement ID before launch.
   ============================================================ */

function loadGA4() {
  const id = window.GA_MEASUREMENT_ID || 'G-XXXXXXXXXX';
  if (!id || id === 'G-XXXXXXXXXX') return;

  const s = document.createElement('script');
  s.src   = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  s.async = true;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', id);
}

/* ============================================================
   LENIS SMOOTH SCROLL
   Skips entirely if prefers-reduced-motion is set.
   ============================================================ */

(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof Lenis === 'undefined') return;

  const lenis = new Lenis({
    duration:       1.2,
    easing:         (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation:    'vertical',
    smoothWheel:    true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  });

  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
})();
