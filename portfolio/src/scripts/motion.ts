import Lenis from 'lenis';

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* 1. Intro sequence starts once fonts are ready (with a hard fallback). */
const ready = () => requestAnimationFrame(() => root.classList.add('is-ready'));
if (document.fonts?.ready) {
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 700))]).then(ready);
} else {
  ready();
}

/* 2. Inertial smooth scrolling (off for reduced motion). */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
  const loop = (time: number) => {
    lenis?.raf(time);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* 3. In-page anchors: smooth, offset for the sticky header, focus moved for keyboard users. */
document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  const hash = link?.getAttribute('href');
  if (!link || !hash || hash === '#') return;
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  e.preventDefault();
  if (lenis) lenis.scrollTo(target, { offset: hash === '#top' ? 0 : -56, duration: 1.3 });
  else target.scrollIntoView();
  history.pushState(null, '', hash);
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
});

/* 4. Scroll reveal. */
const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduce || !('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  items.forEach((el) => io.observe(el));
}

/* 5. Header: progress hairline, hide on scroll down, show on scroll up. */
const header = document.querySelector<HTMLElement>('[data-header]');
const bar = document.querySelector<HTMLElement>('[data-progress]');
let lastY = window.scrollY;
let ticking = false;

const onScroll = () => {
  const y = window.scrollY;
  const max = root.scrollHeight - window.innerHeight;
  if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
  if (header && Math.abs(y - lastY) > 6) {
    const down = y > lastY;
    header.classList.toggle('is-hidden', down && y > 240 && !header.matches(':focus-within'));
    lastY = y;
  }
  ticking = false;
};
window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true },
);
onScroll();

/* 6. Active section in the nav. */
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]'));
if ('IntersectionObserver' in window && navLinks.length) {
  const sections = navLinks
    .map((l) => document.querySelector<HTMLElement>(l.getAttribute('href') ?? ''))
    .filter((s): s is HTMLElement => !!s);
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const l of navLinks) {
          if (l.getAttribute('href') === `#${entry.target.id}`) l.setAttribute('aria-current', 'true');
          else l.removeAttribute('aria-current');
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => spy.observe(s));
}

/* 7. Fine-pointer polish: magnetic buttons and portrait parallax. */
if (finePointer && !reduce) {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22;
      const y = (e.clientY - r.top - r.height / 2) * 0.32;
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => (el.style.translate = '0 0'));
  });

  const frame = document.querySelector<HTMLElement>('[data-pointer]');
  const hero = frame?.closest('section');
  if (frame && hero) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      frame.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      frame.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    });
    hero.addEventListener('pointerleave', () => {
      frame.style.setProperty('--px', '0');
      frame.style.setProperty('--py', '0');
    });
  }
}

/* 8. Count-up for numeric stats. The final value is already in the HTML. */
document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
  const end = Number(el.dataset.count);
  if (reduce || !end) return;
  const begin = performance.now() + 900;
  el.textContent = '0';
  const step = (now: number) => {
    const t = Math.min(Math.max((now - begin) / 1300, 0), 1);
    el.textContent = String(Math.round(end * (1 - Math.pow(1 - t, 3))));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
});
