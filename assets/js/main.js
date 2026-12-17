/* Mojito Guernsey: menu, header, hero entrance, reveals, photo strip, sunset, lightbox, form */
(() => {
  const doc = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero entrance (once fonts are in, so the line masks measure correctly)
  const ready = () => requestAnimationFrame(() => doc.classList.add('is-ready'));
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 900))]).then(ready);
  } else ready();

  // Header turns solid after the hero
  const header = document.querySelector('.site-header');
  if (header && !header.classList.contains('always-solid')) {
    const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mobile menu
  const menu = document.getElementById('menu');
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');
  if (menu && openBtn) {
    const setOpen = open => {
      menu.classList.toggle('is-open', open);
      openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) closeBtn && closeBtn.focus(); else openBtn.focus();
    };
    openBtn.addEventListener('click', () => setOpen(true));
    closeBtn && closeBtn.addEventListener('click', () => setOpen(false));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setOpen(false); });
  }

  // Scroll reveals, once
  const els = document.querySelectorAll('[data-reveal], [data-curtain]');
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-in'));
  } else {
    // A fully clipped curtain never reports as visible, so watch its parent instead
    const targets = new Map();
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        (targets.get(en.target) || []).forEach(el => el.classList.add('is-in'));
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    els.forEach(el => {
      const t = el.hasAttribute('data-curtain') ? el.parentElement : el;
      if (!targets.has(t)) { targets.set(t, []); io.observe(t); }
      targets.get(t).push(el);
    });
  }

  // Pause the slow sun when its section is off screen
  if ('IntersectionObserver' in window) {
    const po = new IntersectionObserver(entries => entries.forEach(en => en.target.classList.toggle('is-offscreen', !en.isIntersecting)));
    document.querySelectorAll('[data-observe]').forEach(el => po.observe(el));
  }

  // Sunset: the sun sinks behind the bars as the find-us section scrolls up
  const sunset = document.querySelector('[data-sunset]');
  if (sunset && !reduce) {
    const sun = sunset.querySelector('.sunset-sun');
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = sunset.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (r.height + vh * 0.2)));
      sun.style.setProperty('--sink', `${10 + p * 45}%`);
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  // Draggable photo strip (touch scrolls natively)
  document.querySelectorAll('[data-strip]').forEach(strip => {
    let down = false, startX = 0, startLeft = 0, moved = 0;
    strip.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = 0; startX = e.clientX; startLeft = strip.scrollLeft;
      strip.classList.add('is-drag');
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX; moved = Math.max(moved, Math.abs(dx));
      strip.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', () => { if (down) { down = false; strip.classList.remove('is-drag'); } });
    strip.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); moved = 0; } }, true);
    strip.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { strip.scrollBy({ left: 320, behavior: 'smooth' }); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { strip.scrollBy({ left: -320, behavior: 'smooth' }); e.preventDefault(); }
    });
  });

  // Lightbox
  const lb = document.getElementById('lightbox');
  if (lb) {
    const links = [...document.querySelectorAll('[data-lightbox]')];
    const img = lb.querySelector('#lb-img');
    const cap = lb.querySelector('#lb-cap');
    let i = 0, last = null;
    const show = n => {
      i = (n + links.length) % links.length;
      const a = links[i];
      img.src = a.getAttribute('href');
      img.alt = a.querySelector('img').alt;
      cap.textContent = a.dataset.caption || '';
    };
    const open = n => { last = document.activeElement; lb.hidden = false; show(n); requestAnimationFrame(() => lb.classList.add('is-open')); document.body.style.overflow = 'hidden'; lb.querySelector('[data-lb-close]').focus(); };
    const close = () => { lb.classList.remove('is-open'); document.body.style.overflow = ''; setTimeout(() => { lb.hidden = true; }, 250); last && last.focus(); };
    links.forEach((a, n) => a.addEventListener('click', e => { e.preventDefault(); open(n); }));
    lb.querySelector('[data-lb-close]').addEventListener('click', close);
    lb.querySelector('[data-lb-prev]').addEventListener('click', () => show(i - 1));
    lb.querySelector('[data-lb-next]').addEventListener('click', () => show(i + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
    });
    let sx = null;
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
      sx = null;
    });
    // Open straight to a photo linked from the home page
    const hash = location.hash.slice(1);
    if (hash) { const n = links.findIndex(a => a.closest('figure') && a.closest('figure').id === hash); if (n >= 0) setTimeout(() => open(n), 300); }
  }

  // Form: inline validation and a sending state
  document.querySelectorAll('[data-form]').forEach(form => {
    const fields = [...form.querySelectorAll('input:not([type=hidden]):not([name=_honey]), select, textarea')];
    const check = el => {
      const ok = el.checkValidity();
      el.closest('.field') && el.closest('.field').classList.toggle('is-bad', !ok);
      el.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    fields.forEach(el => {
      el.addEventListener('blur', () => { if (el.value) check(el); });
      el.addEventListener('input', () => { if (el.closest('.field.is-bad')) check(el); });
    });
    form.addEventListener('submit', e => {
      const bad = fields.filter(el => !check(el));
      if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
      const btn = form.querySelector('[data-submit]');
      btn.disabled = true; btn.textContent = 'Sending…'; btn.style.opacity = '.8';
    });
  });
})();
