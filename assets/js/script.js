/* =============================================
   GICHANE GRAPHICS — script.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Burger / mobile nav ── */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
    mobileMenu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => mobileMenu.classList.remove('open'))
    );
  }

  /* ── Active nav link ── */
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Scroll-top button ── */
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    window.addEventListener('scroll', () =>
      scrollBtn.classList.toggle('show', window.scrollY > 300)
    );
    scrollBtn.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: 'smooth' })
    );
  }

  /* ── Reveal on scroll ── */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const siblings = Array.from(entry.target.parentElement.children);
          const idx = siblings.indexOf(entry.target);
          setTimeout(() => entry.target.classList.add('visible'), idx * 80);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => obs.observe(el));
  }

  /* ── Contact / Quote form → WhatsApp ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name    = (contactForm.querySelector('[name="name"]')?.value    || '').trim();
      const phone   = (contactForm.querySelector('[name="phone"]')?.value   || '').trim();
      const service = (contactForm.querySelector('[name="service"]')?.value || '').trim();
      const msg     = (contactForm.querySelector('[name="message"]')?.value || '').trim();
      const text = encodeURIComponent(
        `Hello Gichane Graphics! 👋\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nMessage: ${msg}`
      );
      window.open(`https://wa.me/254707322448?text=${text}`, '_blank');
      const success = document.getElementById('formSuccess');
      if (success) { success.style.display = 'block'; }
      contactForm.reset();
      setTimeout(() => { if (success) success.style.display = 'none'; }, 5000);
    });
  }

  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', e => {
      e.preventDefault();
      const name    = (quoteForm.querySelector('[name="name"]')?.value    || '').trim();
      const phone   = (quoteForm.querySelector('[name="phone"]')?.value   || '').trim();
      const service = (quoteForm.querySelector('[name="service"]')?.value || '').trim();
      const qty     = (quoteForm.querySelector('[name="quantity"]')?.value || '').trim();
      const details = (quoteForm.querySelector('[name="details"]')?.value || '').trim();
      const text = encodeURIComponent(
        `Hello Gichane Graphics! 👋 I'd like a quote.\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nQuantity: ${qty}\nDetails: ${details}`
      );
      window.open(`https://wa.me/254707322448?text=${text}`, '_blank');
      const success = document.getElementById('quoteSuccess');
      if (success) { success.style.display = 'block'; }
      quoteForm.reset();
      setTimeout(() => { if (success) success.style.display = 'none'; }, 5000);
    });
  }

  /* ── Phone copy on desktop ── */
  document.querySelectorAll('a[href^="tel"]').forEach(link => {
    link.addEventListener('click', e => {
      if (window.innerWidth > 768) {
        e.preventDefault();
        navigator.clipboard.writeText(link.textContent.trim().replace(/\s/g, ''))
          .then(() => showToast('📋 Number copied!'))
          .catch(() => { window.location.href = link.href; });
      }
    });
  });

  /* ── Toast helper ── */
  function showToast(msg) {
    const old = document.querySelector('.gg-toast');
    if (old) old.remove();
    const t = document.createElement('div');
    t.className = 'gg-toast';
    t.textContent = msg;
    Object.assign(t.style, {
      position: 'fixed', bottom: '110px', right: '26px',
      background: '#1A1A1A', color: '#fff',
      padding: '12px 20px', borderRadius: '8px',
      fontSize: '.875rem', fontFamily: 'Inter, sans-serif',
      border: '1px solid rgba(255,255,255,.1)',
      zIndex: '9999', boxShadow: '0 8px 24px rgba(0,0,0,.4)',
      animation: 'fadeUp .3s ease',
    });
    document.body.appendChild(t);
    const s = document.createElement('style');
    s.textContent = '@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}';
    document.head.appendChild(s);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 300); }, 2500);
  }

  /* ── Portfolio lightbox ── */
  document.querySelectorAll('.port-item:not(.port-item--empty)').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      const ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;z-index:9999;cursor:zoom-out;padding:24px;';
      const big = document.createElement('img');
      big.src = img.src;
      big.style.cssText = 'max-width:90vw;max-height:90vh;border-radius:10px;object-fit:contain;box-shadow:0 20px 60px rgba(0,0,0,.8);';
      ov.appendChild(big);
      ov.addEventListener('click', () => ov.remove());
      document.body.appendChild(ov);
    });
  });

  console.log('🎨 Gichane Graphics — Elevate Your Brand');
});
