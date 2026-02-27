document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initCounterAnimation();
  initPromoReveal();
  initMobileMenu();
  setActiveNav();
  initBackToTop();
});

function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach((a) => {
    const href = (a.getAttribute('href') || '').replace(/^\.\//, '');
    a.classList.toggle('active', href === path || (path === '' && href === 'index.html'));
  });
}

function initNavbar() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.pageYOffset > 80);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    '.section-header, .download-card, .download-card-large, .step-card, .benefit-card, .feature-card, .promo-card, .promo-banner, .install-step, .faq-item, .cta-card, .cta-banner, .blog-card, .contact-card, .stats-table-card, .social-proof-inner, .how-works-text, .phone-mockup, .content-block, .what-is-layout, .app-info-table-card, .app-stats-card, .app-preview-item, .review-card, .app-preview-img-wrap'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${Math.min(i * 0.04, 0.2)}s`;
    observer.observe(el);
  });
}

function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  const duration = 2000;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        const finalValue = parseInt(target.dataset.count, 10);
        const isLarge = finalValue > 1000000;
        const startTime = performance.now();

        function tick(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(finalValue * eased);
          target.textContent = isLarge ? formatNumber(current) : current.toLocaleString();
          if (progress < 1) requestAnimationFrame(tick);
          else target.textContent = isLarge ? formatNumber(finalValue) : finalValue.toLocaleString();
        }

        requestAnimationFrame(tick);
        observer.unobserve(target);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => observer.observe(c));
}

function formatNumber(num) {
  if (num >= 1e9) return (num / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
  if (num >= 1e6) return (num / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
}

function initPromoReveal() {
  const revealBtn = document.getElementById('promoReveal');
  const promoCode = document.getElementById('promoCode');
  if (!revealBtn || !promoCode) return;

  revealBtn.addEventListener('click', () => {
    promoCode.classList.add('visible');
    revealBtn.textContent = 'Code Copied!';
    revealBtn.style.display = 'none';
    navigator.clipboard?.writeText(promoCode.textContent).catch(() => {});
    setTimeout(() => {
      revealBtn.style.display = 'inline-flex';
      revealBtn.textContent = 'Reveal Code';
    }, 2000);
  });
}

function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('active');
    toggle.classList.toggle('active');
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('active')) {
      menu.classList.remove('active');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggle.focus();
    }
  });
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        btn.classList.toggle('visible', window.pageYOffset > 400);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
