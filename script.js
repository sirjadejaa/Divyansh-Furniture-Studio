/* ═══════════════════════════════════════════════════════════════
   Divyansh Furniture — Premium Showroom Website
   JavaScript — Interactions, Animations & Utilities
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── DOM Elements ──
  const nav         = document.getElementById('nav');
  const navToggle   = document.getElementById('navToggle');
  const navLinks    = document.getElementById('navLinks');
  const backToTop   = document.getElementById('backToTop');
  const heroSection = document.getElementById('hero');

  // ═══════════════════════════════════════════════
  // NAVIGATION — Scroll Behavior
  // ═══════════════════════════════════════════════
  let lastScroll = 0;

  function handleNavScroll() {
    const scrollY = window.scrollY;

    // Add scrolled state after passing hero
    if (scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    lastScroll = scrollY;
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });


  // ═══════════════════════════════════════════════
  // MOBILE NAVIGATION TOGGLE
  // ═══════════════════════════════════════════════
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile nav when clicking a link
  navLinks.querySelectorAll('.nav__link, .nav__cta').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close mobile nav on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });


  // ═══════════════════════════════════════════════
  // SCROLL REVEAL ANIMATIONS (IntersectionObserver)
  // ═══════════════════════════════════════════════
  const revealElements = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale'
  );

  // Respect reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
      }
    );

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // If reduced motion, show everything immediately
    revealElements.forEach(el => el.classList.add('revealed'));
  }


  // ═══════════════════════════════════════════════
  // BACK TO TOP BUTTON
  // ═══════════════════════════════════════════════
  function handleBackToTop() {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // ═══════════════════════════════════════════════
  // SMOOTH ANCHOR SCROLLING
  // ═══════════════════════════════════════════════
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = nav.offsetHeight;
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  // ═══════════════════════════════════════════════
  // CONTACT FORM HANDLER
  // ═══════════════════════════════════════════════
  window.handleFormSubmit = function (e) {
    e.preventDefault();

    const form = e.target;
    const name    = form.querySelector('#name').value.trim();
    const phone   = form.querySelector('#phone').value.trim();
    const email   = form.querySelector('#email').value.trim();
    const service = form.querySelector('#service').value;
    const message = form.querySelector('#message').value.trim();

    // Build WhatsApp message
    let whatsappMsg = `Hi Divyansh Furniture! 👋\n\n`;
    whatsappMsg += `*Name:* ${name}\n`;
    whatsappMsg += `*Phone:* ${phone}\n`;
    if (email) whatsappMsg += `*Email:* ${email}\n`;
    if (service) whatsappMsg += `*Interested In:* ${service}\n`;
    if (message) whatsappMsg += `*Message:* ${message}\n`;
    whatsappMsg += `\nI'd like to discuss furniture solutions. Looking forward to hearing from you!`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/?text=${encodedMsg}`;

    // Show success feedback
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '✓ Request Sent — Opening WhatsApp...';
    btn.style.background = '#25D366';

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      btn.innerHTML = originalText;
      btn.style.background = '';
      form.reset();
    }, 1200);
  };


  // ═══════════════════════════════════════════════
  // PARALLAX HERO (subtle)
  // ═══════════════════════════════════════════════
  if (!prefersReducedMotion) {
    const heroBg = document.querySelector('.hero__bg img');

    function handleHeroParallax() {
      if (window.scrollY < window.innerHeight) {
        const offset = window.scrollY * 0.3;
        heroBg.style.transform = `scale(1.04) translateY(${offset}px)`;
      }
    }

    window.addEventListener('scroll', handleHeroParallax, { passive: true });
  }


  // ═══════════════════════════════════════════════
  // GALLERY HOVER TILT (subtle 3D effect)
  // ═══════════════════════════════════════════════
  if (!prefersReducedMotion) {
    document.querySelectorAll('.gallery__item').forEach(item => {
      item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        item.style.transform = `perspective(800px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
      });

      item.addEventListener('mouseleave', () => {
        item.style.transform = '';
        item.style.transition = 'transform 0.5s ease';
        setTimeout(() => {
          item.style.transition = '';
        }, 500);
      });
    });
  }


  // ═══════════════════════════════════════════════
  // ACTIVE NAV LINK HIGHLIGHT
  // ═══════════════════════════════════════════════
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav__link');

  function highlightActiveNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinksAll.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--clr-walnut)';
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveNav, { passive: true });


  // ═══════════════════════════════════════════════
  // INITIALIZE
  // ═══════════════════════════════════════════════
  handleNavScroll();
  handleBackToTop();
  highlightActiveNav();

})();
