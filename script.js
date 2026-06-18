'use strict';

const navbar = document.getElementById('navbar');
const ham = document.getElementById('ham');
const mobMenu = document.getElementById('mobMenu');
const mobClose = document.getElementById('mobClose');
const orbA = document.querySelector('.orb-a');
const orbB = document.querySelector('.orb-b');
const heroDeco = document.querySelector('[data-deco]');

let parallaxTicking = false;

const onScroll = () => {
  if (!navbar) return;

  navbar.classList.toggle('scrolled', window.scrollY > 55);

  if (!parallaxTicking && (orbA || orbB)) {
    parallaxTicking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (orbA) orbA.style.transform = `translate3d(0,${y * 0.12}px,0)`;
      if (orbB) orbB.style.transform = `translate3d(0,${y * 0.08}px,0)`;
      parallaxTicking = false;
    });
  }
};

if (navbar) {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

const openMenu = () => {
  if (!mobMenu || !ham) return;

  mobMenu.classList.add('open');
  mobMenu.setAttribute('aria-hidden', 'false');
  ham.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
};

const closeMenu = () => {
  if (!mobMenu || !ham) return;

  mobMenu.classList.remove('open');
  mobMenu.setAttribute('aria-hidden', 'true');
  ham.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
};

if (ham && mobMenu && mobClose) {
  ham.addEventListener('click', openMenu);
  mobClose.addEventListener('click', closeMenu);
  mobMenu.querySelectorAll('.mob-link, .mob-cta, a:not([href="#contact-form"])').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobMenu?.classList.contains('open')) closeMenu();
});

const revealEls = document.querySelectorAll('[data-a]');
if (revealEls.length) {
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('vis');
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
  );
  revealEls.forEach((el) => revealObs.observe(el));
}

const showHeroDeco = () => {
  if (heroDeco) heroDeco.hidden = false;
};

if ('requestIdleCallback' in window) {
  requestIdleCallback(showHeroDeco, { timeout: 1500 });
} else {
  window.addEventListener('load', showHeroDeco, { once: true });
}
