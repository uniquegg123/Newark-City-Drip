// =========================================
//  Newark City Drip — script.js
// =========================================

document.addEventListener('DOMContentLoaded', () => {

  /* ── Scrolled nav ── */
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ── Mobile nav toggle ── */
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const bars = toggle.querySelectorAll('span');
      bars.forEach(b => b.style.background = navLinks.classList.contains('open')
        ? 'var(--cream)' : 'var(--caramel)');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => observer.observe(el));

  /* ── Stagger reveal for grouped items ── */
  document.querySelectorAll('.reveal-group').forEach(group => {
    const children = group.querySelectorAll('.reveal-child');
    const groupObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          children.forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * 120);
          });
          groupObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    groupObserver.observe(group);
  });

  /* ── Counter animation ── */
  function animateCounter(el, target, suffix = '') {
    const duration = 1800;
    const start = performance.now();
    const update = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (elapsed < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  const counters = document.querySelectorAll('.stat-num[data-target]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, suffix);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ── Join form submission ── */
  const joinForm = document.getElementById('joinForm');
  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = joinForm.querySelector('.form-submit');
      btn.textContent = 'Brewing your application…';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✦ Sent! We\'ll be in touch.';
        btn.style.background = 'var(--bark)';
        joinForm.reset();
      }, 1600);
    });
  }

  /* ── Partnership form submission ── */
  const partnerForm = document.getElementById('partnerForm');
  if (partnerForm) {
    partnerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = partnerForm.querySelector('.form-submit');
      btn.textContent = 'Sending your inquiry…';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✦ Received! Talk soon.';
        btn.style.background = 'var(--bark)';
        partnerForm.reset();
      }, 1400);
    });
  }

  /* ── Active nav link highlight on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === '#' + entry.target.id
            ? 'var(--cream)' : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => sectionObserver.observe(s));

  /* ── Smooth scroll for all anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Coffee ring SVG parallax ── */
  const rings = document.querySelector('.hero-rings');
  if (rings) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      rings.style.transform = `translateY(calc(-50% + ${scrollY * 0.25}px))`;
    });
  }

});
