const root = document.documentElement;
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

function setMenu(open) {
  menuButton?.setAttribute('aria-expanded', String(open));
  menuButton?.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav?.classList.toggle('is-open', open);
}

menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.classList.contains('is-open')) { setMenu(false); menuButton?.focus(); }
});

const themeButton = document.querySelector('.theme-toggle');
function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  themeButton?.setAttribute('aria-checked', String(dark));
}
syncTheme();
themeButton?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => { root.dataset.theme = next; syncTheme(); };
  try { localStorage.setItem('algorithmistic-theme', next); } catch { /* storage blocked: theme still applies to this page */ }
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
  const box = themeButton.getBoundingClientRect();
  root.style.setProperty('--tx', `${box.left + box.width / 2}px`);
  root.style.setProperty('--ty', `${box.top + box.height / 2}px`);
  document.startViewTransition(apply);
});

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const stack = document.querySelector('.stack');
if (stack) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { stack.classList.add('is-visible'); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(stack);
  } else stack.classList.add('is-visible');
}

const consolePanel = document.querySelector('.console');
if (consolePanel && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => consolePanel.classList.toggle('is-paused', !e.isIntersecting)).observe(consolePanel);
}

const tabButtons = document.querySelectorAll('.console-tabs button');
tabButtons.forEach((btn) => btn.addEventListener('click', () => {
  consolePanel.dataset.tab = btn.dataset.tab;
  tabButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
}));

if ('IntersectionObserver' in window) {
  const heroTop = document.querySelector('.hero-top');
  const closing = document.querySelector('.closing');
  if (heroTop) new IntersectionObserver(([e]) => document.body.classList.toggle('show-cta', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(heroTop);
  if (closing) new IntersectionObserver(([e]) => document.body.classList.toggle('cta-hide', e.isIntersecting)).observe(closing);
}

/* Scroll reveal, pipeline line draw, and count-up for the at-a-glance numbers */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll('.section-heading,.specs dl,.spec-grid,.pipeline,.notice,.privacy-copy,.privacy-points,.closing');
if ('IntersectionObserver' in window && !reduce) {
  revealTargets.forEach((el) => el.classList.add('reveal'));
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    seen.unobserve(e.target);
    if (e.target.matches('.specs dl')) countUp(e.target);
  }), { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  revealTargets.forEach((el) => seen.observe(el));
}
function countUp(root) {
  root.querySelectorAll('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    if (!end) return;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 900);
      el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* Header: scroll progress, elevation and active section */
const header = document.querySelector('.site-header');
if (header) {
  const bar = document.createElement('span');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  header.append(bar);
  let queued = false;
  const paint = () => {
    queued = false;
    const max = root.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    header.classList.toggle('is-scrolled', scrollY > 8);
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  paint();
}

if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    const link = nav?.querySelector(`a[href="#${e.target.id}"]`);
    if (e.isIntersecting) link?.setAttribute('aria-current', 'location');
    else link?.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('#platform,#workflow,#privacy').forEach((el) => spy.observe(el));

  const grid = document.querySelector('.grid-bg');
  if (grid) new IntersectionObserver(([e]) => grid.classList.toggle('is-paused', !e.isIntersecting)).observe(grid);
}

/* Staggered entrances and risk score count-up */
if ('IntersectionObserver' in window && !reduce) {
  const items = document.querySelectorAll('.section-heading>*,.specs dl>div,.cell-weights>.tile,.legend li,.cap,.sources-text,.sources dl>div,.pipeline li,.notice>div>*,.pilot>div,.privacy-copy>*,.privacy-points li,.closing>*,.footer-grid>*');
  const enter = new IntersectionObserver((entries) => {
    let n = 0;
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.style.setProperty('--n', String(Math.min(n++, 8)));
      target.classList.add('pop-in');
      enter.unobserve(target);
      /* Clean up so hover effects and looping animations take over */
      const done = (e) => {
        if (e.target !== target || e.animationName !== 'pop') return;
        target.classList.remove('pop', 'pop-in');
        target.removeEventListener('animationend', done);
      };
      target.addEventListener('animationend', done);
    });
  }, { rootMargin: '0px 0px -5% 0px' });
  items.forEach((el) => { el.classList.add('pop'); enter.observe(el); });

  const score = document.querySelector('.score-num');
  if (score) {
    const end = Number(score.textContent);
    score.textContent = '0';
    const scoreSeen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      scoreSeen.disconnect();
      const t0 = performance.now() + 600;
      const step = (now) => {
        const p = Math.max(0, Math.min(1, (now - t0) / 1400));
        score.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    scoreSeen.observe(score);
  }
}

/* Cursor spotlight on cards (mouse only) */
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce) {
  document.querySelectorAll('.cell-weights,.cap,.sources-text,.notice').forEach((card) => {
    card.classList.add('spot');
    card.addEventListener('pointermove', (e) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - box.left}px`);
      card.style.setProperty('--my', `${e.clientY - box.top}px`);
    });
  });
}

/* Pipeline auto-play, only while on screen */
const steps = [...document.querySelectorAll('.pipeline li')];
if (steps.length && 'IntersectionObserver' in window && !reduce) {
  let current = -1;
  let timer;
  const advance = () => {
    current = (current + 1) % steps.length;
    steps.forEach((li, i) => {
      li.classList.toggle('is-active', i === current);
      li.classList.toggle('is-done', i < current);
    });
    timer = setTimeout(advance, current === steps.length - 1 ? 2600 : 1700);
  };
  let running = false;
  new IntersectionObserver((entries) => {
    const visible = entries[entries.length - 1].isIntersecting;
    if (visible === running) return;
    running = visible;
    if (visible) timer = setTimeout(advance, 700);
    else clearTimeout(timer);
  }).observe(document.querySelector('.pipeline'));
}
