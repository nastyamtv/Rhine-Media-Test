'use strict';

const navbar = document.getElementById('navbar');
const contactForm = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

const scrollToForm = () => {
  const target = document.getElementById('contact-form');
  if (!target || !navbar) return;

  const offset = navbar.offsetHeight + 16;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
};

document.querySelectorAll('a[href="#contact-form"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    scrollToForm();

    const mobMenu = document.getElementById('mobMenu');
    if (mobMenu?.classList.contains('open')) {
      mobMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});

if (window.location.hash === '#contact-form') {
  window.addEventListener('load', scrollToForm, { once: true });
}

if (contactForm && successMsg) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const required = contactForm.querySelectorAll('[required]');
    let valid = true;

    required.forEach((field) => {
      if (!field.value.trim()) {
        field.classList.add('is-invalid');
        valid = false;
      } else {
        field.classList.remove('is-invalid');
      }
    });

    if (!valid) return;

    const submitBtn = contactForm.querySelector('[type="submit"]');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      successMsg.classList.add('show');
      submitBtn.hidden = true;
      contactForm.querySelectorAll('input, select, textarea').forEach((field) => {
        field.disabled = true;
      });
    }, 1200);
  });
}

document.querySelectorAll('.faq-item').forEach((item) => {
  const question = item.querySelector('.faq-q');
  if (!question) return;

  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item').forEach((faqItem) => {
      faqItem.classList.remove('open');
      faqItem.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      item.classList.add('open');
      question.setAttribute('aria-expanded', 'true');
    }
  });
});
