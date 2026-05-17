// ── TOPBAR HIDE ON SCROLL DOWN ──
const topbar = document.getElementById('topbar');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  topbar.classList.toggle('hidden', y > lastY && y > 80);
  lastY = y;
}, { passive: true });

// ── ANIMATE ON SCROLL (fade-in) ──
const fadeEls = document.querySelectorAll(
  '.problem-card, .feature-list li, .recipe-card, .bonus-card, .testi-card, .faq-item, .guarantee-box'
);

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const delay = e.target.dataset.delay || 0;
      setTimeout(() => {
        e.target.classList.add('visible');
      }, Number(delay));
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => {
  el.classList.add('fade-in');
  fadeObserver.observe(el);
});

// ── RECIPE CARDS STAGGER ──
document.querySelectorAll('.recipe-card').forEach((card, i) => {
  card.dataset.delay = i * 80;
});

// ── SMOOTH SCROLL FOR ALL ANCHOR LINKS ──
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 48;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── FAQ CLOSE OTHERS ON OPEN ──
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      document.querySelectorAll('.faq-item').forEach(other => {
        if (other !== item) other.removeAttribute('open');
      });
    }
  });
});
