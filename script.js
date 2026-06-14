// ============================================
// QUIET EARTH STUDIO — script.js
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ─── Nav: scroll state ────────────────────
  const nav = document.querySelector('nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  const onScroll = () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // ─── Mobile nav toggle ────────────────────
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('nav-open'));
    });
  }

  // ─── Hero bg: subtle ken-burns on load ───
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    setTimeout(() => heroBg.classList.add('loaded'), 100);
  }

  // ─── Smooth scroll for anchor links ──────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── Intersection Observer: fade-up ──────
  const fadeEls = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Stagger children if they have data-delay
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all immediately
    fadeEls.forEach(el => el.classList.add('visible'));
  }

  // ─── Parallax: hero background ───────────
  const heroSection = document.getElementById('hero');
  if (heroSection && heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const limit = heroSection.offsetHeight;
      if (scrolled < limit) {
        heroBg.style.transform = `translateY(${scrolled * 0.25}px) scale(1)`;
      }
    }, { passive: true });
  }

  // ─── Current year in footer ───────────────
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});

// ─── Mobile nav styles (injected) ────────────
const mobileNavStyle = document.createElement('style');
mobileNavStyle.textContent = `
  @media (max-width: 768px) {
    .nav-links.nav-open {
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(28, 28, 26, 0.97);
      justify-content: center;
      align-items: center;
      gap: 2rem;
      z-index: 99;
    }
    .nav-links.nav-open a {
      color: var(--mist) !important;
      font-size: 0.85rem !important;
      letter-spacing: 0.2em;
    }
    .nav-links.nav-open a:hover { color: var(--sage) !important; }
    .nav-toggle { z-index: 101; position: relative; }
  }
`;
document.head.appendChild(mobileNavStyle);
