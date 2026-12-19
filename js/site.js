// PT DONYA TRANS NUSANTARA: the page's own behaviour.
// 1. hero photographs change every 6 seconds, each fading in over the one before (dots to choose, a pause button; still under reduced motion)
// 2. gallery filters and a full-screen viewer
// 3. blocks marked data-fade fade in as they enter the screen and out as they leave it

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. hero slides
{
  const hero = document.querySelector('.hero--slides');
  if (hero) {
    const slides = [...hero.querySelectorAll('.hero__slide')];
    const dots = [...hero.querySelectorAll('.hero__dot')];
    const pause = hero.querySelector('.hero__pause');
    let i = 0, timer = null, paused = reduced, turn = 0, done = 0;
    // a photograph enters only once it is loaded, so it never fades in half drawn
    const ready = (s) => { s.loading = 'eager'; return s.decode().catch(() => {}); };
    const show = async (n) => {
      const next = (n + slides.length) % slides.length, mine = ++turn;
      if (next === i) return;
      await ready(slides[next]);
      if (mine !== turn) return;
      const before = i; i = next;
      clearTimeout(done);
      slides.forEach((s, k) => { s.classList.toggle('is-on', k === i); s.classList.toggle('is-out', k === before); });
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      done = setTimeout(() => { slides.forEach((s) => s.classList.remove('is-out')); ready(slides[(i + 1) % slides.length]); }, 1900);
    };
    const start = () => { clearInterval(timer); if (!paused) timer = setInterval(() => show(i + 1), 6000); };
    dots.forEach((d, k) => d.addEventListener('click', () => { show(k); start(); }));
    const setPause = (p) => {
      paused = p; hero.classList.toggle('is-paused', p); pause.setAttribute('aria-pressed', String(p));
      pause.setAttribute('aria-label', p ? 'Play the photographs' : 'Pause the photographs');
      pause.innerHTML = p
        ? '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2.5v9l7-4.5z" fill="currentColor"/></svg>'
        : '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2v10M10 2v10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      start();
    };
    if (pause) pause.addEventListener('click', () => setPause(!paused));
    if (reduced && pause) setPause(true);
    document.addEventListener('visibilitychange', () => { if (document.hidden) clearInterval(timer); else start(); });
    start();
  }
}

// 2. gallery
{
  const items = [...document.querySelectorAll('.gallery__item')];
  const filters = [...document.querySelectorAll('.gfilter')];
  filters.forEach((f) => f.addEventListener('click', () => {
    const cat = f.dataset.filter;
    filters.forEach((g) => g.setAttribute('aria-pressed', String(g === f)));
    items.forEach((it) => { it.hidden = cat !== 'all' && it.dataset.cat !== cat; });
  }));
  const viewer = document.querySelector('.viewer');
  if (viewer && viewer.showModal) {
    const img = viewer.querySelector('.viewer__img');
    let cur = 0;
    const shown = () => items.filter((it) => !it.hidden);
    const open = (n) => {
      const list = shown(); cur = (n + list.length) % list.length;
      const src = list[cur].querySelector('img');
      img.src = src.dataset.full || src.currentSrc || src.src; img.alt = src.alt;
    };
    items.forEach((it) => it.addEventListener('click', () => { open(shown().indexOf(it)); viewer.showModal(); }));
    viewer.querySelector('.viewer__btn--close').addEventListener('click', () => viewer.close());
    viewer.querySelector('.viewer__btn--prev').addEventListener('click', () => open(cur - 1));
    viewer.querySelector('.viewer__btn--next').addEventListener('click', () => open(cur + 1));
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') open(cur - 1); if (e.key === 'ArrowRight') open(cur + 1); });
  }
}

// 3. fade in and out on scroll
if (document.documentElement.classList.contains('fade-ready')) {
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-in', e.isIntersecting)), { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
  document.querySelectorAll('[data-fade]').forEach((el) => io.observe(el));
}
