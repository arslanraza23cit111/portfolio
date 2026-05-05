/* =============================================
   ARSLAN RAZA — PORTFOLIO (LIGHT)
   script.js
   ============================================= */

(function () {
  'use strict';

  /* ---- YEAR ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- NAVBAR SCROLL ---- */
  const navbar = document.getElementById('navbar');
  function updateNav() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ---- MOBILE MENU ---- */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('click', e => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach(el => revealObs.observe(el));

  /* ---- SKILL BAR ANIMATION ---- */
  const skillCards = document.querySelectorAll('.skill-card[data-level]');
  const skillObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.sk-fill');
        const level = entry.target.getAttribute('data-level');
        if (fill) {
          setTimeout(() => { fill.style.width = level + '%'; }, 200);
        }
        skillObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  skillCards.forEach(card => skillObs.observe(card));

  /* ---- ACTIVE NAV SECTION HIGHLIGHT ---- */
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a:not(.nav-cta)');
  function highlightNav() {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });
    navAnchors.forEach(a => {
      a.style.color = '';
      if (a.getAttribute('href') === `#${current}`) a.style.color = 'var(--navy)';
    });
  }
  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();

  /* ---- CONTACT FORM ---- */
  const form        = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name    = form.name.value.trim();
      const email   = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        shake(form);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        form.email.style.borderColor = 'var(--coral)';
        form.email.focus();
        setTimeout(() => { form.email.style.borderColor = ''; }, 2000);
        return;
      }

      const btnText    = form.querySelector('.btn-text');
      const btnSending = form.querySelector('.btn-sending');
      const btnIcon    = form.querySelector('.btn-icon');
      const submitBtn  = form.querySelector('[type="submit"]');

      btnText.style.display    = 'none';
      btnSending.style.display = 'inline';
      if (btnIcon) btnIcon.style.display = 'none';
      submitBtn.disabled = true;

      setTimeout(() => {
        form.reset();
        btnText.style.display    = 'inline';
        btnSending.style.display = 'none';
        if (btnIcon) btnIcon.style.display = '';
        submitBtn.disabled = false;
        formSuccess.classList.add('show');
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      }, 1600);
    });
  }

  function shake(el) {
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'formShake 0.45s ease';
    setTimeout(() => { el.style.animation = ''; }, 500);
  }

  /* ---- INJECT SHAKE KEYFRAMES ---- */
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    @keyframes formShake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-8px); }
      40%       { transform: translateX(8px); }
      60%       { transform: translateX(-5px); }
      80%       { transform: translateX(5px); }
    }
  `;
  document.head.appendChild(styleEl);

  /* ---- SMOOTH SCROLL FALLBACK ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---- HERO SUBTLE PARALLAX ---- */
  const blobs = document.querySelectorAll('.blob');
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    blobs.forEach((b, i) => {
      const speed = 0.05 + i * 0.03;
      b.style.transform = `translateY(${sy * speed}px)`;
    });
  }, { passive: true });

  /* ---- CARD TILT (subtle) on hover ---- */
  document.querySelectorAll('.project-card-main, .hero-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

})();
