/* ============================================================
   EUROVEICOLI S.P.A. — Shared JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ── STICKY HEADER SHADOW ── */
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  /* ── MOBILE DRAWER ── */
  const mobileToggle = document.querySelector('.mobile-toggle');
  const drawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');

  if (mobileToggle && drawer) {
    mobileToggle.addEventListener('click', () => {
      drawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  if (drawerClose && drawer) {
    drawerClose.addEventListener('click', () => {
      drawer.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
  // Close drawer on link click
  if (drawer) {
    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── SEARCH → B2B REDIRECT ── */
  const searchToggle = document.getElementById('searchToggle');
  const B2B_URL = 'http://5.62.74.163/boa/login.php4';
  if (searchToggle) {
    searchToggle.addEventListener('click', () => {
      window.location.href = B2B_URL;
    });
  }

  /* ── BRANCH CARD ACTIVE STATE ── */
  document.querySelectorAll('.branch-item').forEach(item => {
    item.addEventListener('click', (e) => {
      // Don't toggle if clicking a link inside
      if (e.target.closest('a')) return;
      document.querySelectorAll('.branch-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const coords = item.dataset.coords;
      if (coords && window._map) {
        const [lat, lng] = coords.split(',').map(Number);
        window._map.setView([lat, lng], 14);
        if (window._markers && window._markers[coords]) {
          window._markers[coords].openPopup();
        }
      }
    });
  });

  /* ── SMOOTH SCROLL (anchor links) ── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── LANGUAGE TOGGLE (product pages) ── */
  const langBtns = document.querySelectorAll('.lang-switch button');
  if (langBtns.length) {
    langBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        langBtns.forEach(b => b.classList.toggle('active', b === btn));

        document.querySelectorAll('[data-lang]').forEach(el => {
          el.style.display = el.dataset.lang === lang ? '' : 'none';
        });

        // Update <html lang>
        document.documentElement.lang = lang === 'en' ? 'en' : 'it';
      });
    });
  }

})();
