/* ============================================================
   TERRA NOBILIS — Main JS
   Handles: nav scroll state, mobile menu, scroll-reveal,
            portfolio filter, smooth scroll
   ============================================================ */

'use strict';

// ── Nav ──────────────────────────────────────────────────────

const nav = document.getElementById('nav');
const hamburger = document.getElementById('navHamburger');
const mobileMenu = document.getElementById('navMobile');
let mobileOpen = false;

function updateNavState() {
  const scrolled = window.scrollY > 60;
  const onHero   = window.scrollY < window.innerHeight * 0.85;

  nav.classList.toggle('nav--scrolled', scrolled);
  nav.classList.toggle('nav--hero', onHero && !scrolled && !mobileOpen);
}

function toggleMobileMenu() {
  mobileOpen = !mobileOpen;
  hamburger.classList.toggle('nav__hamburger--open', mobileOpen);
  mobileMenu.classList.toggle('nav__mobile--open', mobileOpen);
  document.body.style.overflow = mobileOpen ? 'hidden' : '';
  // Force nav to light style when mobile open
  nav.classList.toggle('nav--hero', !mobileOpen && window.scrollY < window.innerHeight * 0.85);
}

hamburger?.addEventListener('click', toggleMobileMenu);

// Close mobile menu on link click
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (mobileOpen) toggleMobileMenu();
  });
});

window.addEventListener('scroll', updateNavState, { passive: true });
updateNavState();


// ── Scroll-reveal ─────────────────────────────────────────────

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

document.querySelectorAll('[data-reveal], [data-reveal-group]').forEach(el => {
  revealObserver.observe(el);
});


// ── Portfolio filter ──────────────────────────────────────────

const filterBtns  = document.querySelectorAll('.filter-btn');
const propertyCards = document.querySelectorAll('.property-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
    btn.classList.add('filter-btn--active');

    propertyCards.forEach(card => {
      const match = filter === 'all' || card.dataset.type === filter;
      card.style.display = match ? '' : 'none';
    });
  });
});


// ── Active nav link on scroll ─────────────────────────────────

const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav__link[href^="#"]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'nav__link--active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => sectionObserver.observe(s));


// ── Smooth anchor scroll (fallback for older browsers) ────────

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = nav?.offsetHeight || 80;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth'
    });
  });
});
