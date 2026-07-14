/* ============================================================
   MOHAMED ISMAIL — Portfolio Interactions
   GSAP + Lenis + SplitType
   ============================================================ */

(function () {
  'use strict';

  // ---- STATE ----
  const state = {
    lenis: null,
    navHidden: false,
    lastScrollY: 0,
  };

  // ---- DOM REFS ----
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  const dom = {
    loader: $('#loader'),
    nav: $('#nav'),
    navToggle: $('#navToggle'),
    mobileMenu: $('#mobileMenu'),
    scrollProgress: $('.scroll-progress-fill'),
    heroGlow: $('#heroGlow'),
    heroWords: $$('.hero-title-word'),
    heroLabel: $('.hero-label'),
    heroSubtitle: $('.hero-subtitle'),
    heroActions: $('.hero-actions'),
    scrollIndicator: $('.scroll-indicator'),

  };

  // ---- INIT ----
  function init() {
    setupLenis();
    setupLoader();
    setupCursor();
    setupNavigation();
    setupHeroAnimations();
    setupScrollReveals();
    setupScrollProgress();
    setupStatsCounter();
    setupMagneticButtons();
    setupMobileMenu();
    setupParallaxGlow();
    setupSmoothAnchors();
  }

  // ---- LENIS SMOOTH SCROLL ----
  function setupLenis() {
    state.lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    state.lenis.on('scroll', (e) => {
      handleScroll(e);
    });

    function raf(time) {
      state.lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // ---- LOADER ----
  function setupLoader() {
    gsap.to('.loader-progress-bar', {
      width: '100%',
      duration: 1.8,
      ease: 'power3.out',
    });

    gsap.to(dom.loader, {
      opacity: 0,
      duration: 0.8,
      delay: 1.6,
      ease: 'power3.out',
      onComplete: () => {
        dom.loader.style.display = 'none';
        document.body.style.overflow = '';
      },
    });
  }

  // ---- CURSOR ----
  function setupCursor() {
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

    const cursor = $('.cursor');
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    const label = $('#cursorLabel');

    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    gsap.ticker.add(() => {
      dotX += (mouseX - dotX) * 0.25;
      dotY += (mouseY - dotY) * 0.25;
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;

      dot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      label.style.left = `${mouseX}px`;
      label.style.top = `${mouseY}px`;
    });

    const hoverTargets = $$(
      'a, button, .project-card, .case-study-item, input, select, textarea, .nav-link, .expertise-tag, .service-card, .insight-card, .testimonial-card, .contact-social-link, .btn'
    );

    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        let labelText = '';
        if (el.classList.contains('project-card')) labelText = 'View';
        else if (el.classList.contains('case-study-item')) labelText = 'Explore';
        else if (el.tagName === 'A' && el.classList.contains('btn')) labelText = '';
        if (labelText) label.textContent = labelText;
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        label.textContent = '';
      });
    });

    document.addEventListener('mousedown', () => cursor.classList.add('click'));
    document.addEventListener('mouseup', () => cursor.classList.remove('click'));
  }

  // ---- NAVIGATION ----
  function setupNavigation() {
    state.lenis.on('scroll', (e) => {
      const scrollY = e.animatedScroll || e.scroll || 0;

      if (scrollY > 100) {
        dom.nav.classList.add('scrolled');
      } else {
        dom.nav.classList.remove('scrolled');
      }

      if (scrollY > state.lastScrollY && scrollY > 200) {
        dom.nav.classList.add('hidden');
      } else {
        dom.nav.classList.remove('hidden');
      }

      state.lastScrollY = scrollY;
    });

    const sections = $$('.section');
    const navLinks = $$('.nav-link');

    state.lenis.on('scroll', (e) => {
      const scrollY = e.animatedScroll || e.scroll || 0;
      let current = 'hero';

      sections.forEach((section) => {
        const top = section.offsetTop - 200;
        const bottom = top + section.offsetHeight;
        if (scrollY >= top && scrollY < bottom) {
          current = section.id;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === current);
      });
    });
  }

  // ---- MOBILE MENU ----
  function setupMobileMenu() {
    dom.navToggle.addEventListener('click', () => {
      dom.navToggle.classList.toggle('active');
      dom.mobileMenu.classList.toggle('open');
      document.body.style.overflow = dom.mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    dom.mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        dom.navToggle.classList.remove('active');
        dom.mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- HERO ANIMATIONS ----
  function setupHeroAnimations() {
    const tl = gsap.timeline({ delay: 0.5 });

    tl.to(dom.heroLabel, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    tl.to(dom.heroWords, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.08,
    }, '-=0.4');

    tl.to(dom.heroSubtitle, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.4');

    tl.to(dom.heroActions, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.4');

    tl.to(dom.scrollIndicator, {
      opacity: 1,
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.2');
  }

  // ---- SCROLL REVEALS ----
  function setupScrollReveals() {
    $$('.reveal, .reveal-text').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
        }
      );
    });

    $$('.expertise-tag').forEach((tag, i) => {
      gsap.fromTo(tag,
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.5, delay: i * 0.05, ease: 'power3.out',
          scrollTrigger: { trigger: '.expertise-list', start: 'top 85%' },
        }
      );
    });

    $$('.service-card').forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.7, delay: i * 0.1, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 85%' } }
      );
    });

    $$('.project-card').forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 60, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: i * 0.1, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 85%' } }
      );
    });

    $$('.process-step').forEach((step, i) => {
      gsap.fromTo(step,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.7, delay: i * 0.1, ease: 'power3.out', scrollTrigger: { trigger: step, start: 'top 85%' } }
      );
    });

    $$('.case-study-item').forEach((item, i) => {
      gsap.fromTo(item,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, delay: i * 0.15, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 85%' } }
      );
    });

    $$('.fit-hero, .fit-header, .fit-section').forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }
      );
    });

    $$('.aisha-hero, .aisha-header, .aisha-section').forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }
      );
    });

    $$('.insight-card').forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, delay: i * 0.1, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 85%' } }
      );
    });

    gsap.fromTo('.process-line',
      { scaleY: 0, transformOrigin: 'top center' },
      { scaleY: 1, duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: '.process-timeline', start: 'top 80%', end: 'bottom 20%', scrub: 1 } }
    );
  }

  // ---- SCROLL PROGRESS ----
  function setupScrollProgress() {
    state.lenis.on('scroll', (e) => {
      const scrollY = e.animatedScroll || e.scroll || 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
      dom.scrollProgress.style.width = `${Math.min(progress, 100)}%`;
    });
  }

  // ---- CASE STUDIES ----
  // (Case studies data and overlay removed — site restructured with CV content)

  // ---- STATS COUNTER ----
  function setupStatsCounter() {
    $$('.stat-number').forEach((stat) => {
      const target = parseInt(stat.dataset.count, 10);
      ScrollTrigger.create({
        trigger: stat,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(stat, {
            textContent: target,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            onUpdate: () => {
              const raw = stat.textContent.replace(/[^0-9]/g, '');
              const val = raw ? parseInt(raw, 10) : 0;
              stat.textContent = `${val}+`;
            },
          });
        },
        once: true,
      });
    });
  }

  // ---- MAGNETIC BUTTONS ----
  function setupMagneticButtons() {
    $$('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: x * 0.15, y: y * 0.15, duration: 0.4, ease: 'power3.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }

  // ---- PARALLAX GLOW ----
  function setupParallaxGlow() {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      gsap.to(dom.heroGlow, { x, y, duration: 1.5, ease: 'power2.out' });
    });
  }

  // ---- SMOOTH ANCHORS ----
  function setupSmoothAnchors() {
    $$('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        state.lenis.scrollTo(target, { offset: -72, duration: 1.8, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      });
    });
  }

  // ---- SCROLL HANDLER ----
  function handleScroll(e) {
    // scroll-based effects placeholder
  }

  // ---- INIT ----
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
