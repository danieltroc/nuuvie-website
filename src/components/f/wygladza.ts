// Buttons "Wygładza" (data-btn="wygl"): main buttons (.btn) and secondary ones (.acts .link) have pixel corners,
// a pixel being 1/6 of the button's height. On hover a Figma-like selection appears (main buttons: Daniel's cursor
// glides to its corner) and the resolution climbs, 1/6 → 1/12 → 1/24 of the height, to a smooth pill.
import { pix } from './pixel';

const roots = [...document.querySelectorAll<HTMLElement>('.vf[data-btn="wygl"]')];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const span = (cls: string, html = '') => { const s = document.createElement('span'); s.className = cls; s.setAttribute('aria-hidden', 'true'); s.innerHTML = html; return s; };
const CURSOR = '<svg viewBox="0 0 16 18"><path d="M1.5 1.5 14 8.2 8.2 9.6 5.4 15.8Z"/></svg><span class="px__tag"><img src="/img/btn/daniel.webp" alt="" width="16" height="16" decoding="async">Daniel</span>';
const DIAMOND = '<svg viewBox="0 0 12 12"><path d="M6 1 8.2 3.2 6 5.4 3.8 3.2Zm0 5.6 2.2 2.2L6 11 3.8 8.8ZM1 6l2.2-2.2L5.4 6 3.2 8.2Zm5.6 0 2.2-2.2L11 6 8.8 8.2Z"/></svg>';

roots.forEach((root) => {
  const pl = (root.closest('[lang]')?.getAttribute('lang') || document.documentElement.lang) !== 'en';
  const buttons = [...root.querySelectorAll<HTMLElement>('.btn'), ...(root.dataset.drugi === 'obrys' ? root.querySelectorAll<HTMLElement>('.acts .link') : [])];
  buttons.forEach((b) => {
    if (b.querySelector('.px__fill')) return;
    const isMain = b.classList.contains('btn');
    const fill = span('px__fill');
    const inner = isMain ? null : span('px__inner');
    if (inner) fill.append(inner);
    b.prepend(fill);
    const name = isMain ? (pl ? 'Przycisk / Główny' : 'Button / Primary') : (pl ? 'Przycisk / Pomocniczy' : 'Button / Secondary');
    const sel = span('px__sel', `<i></i><i></i><i></i><i></i><em>${DIAMOND}${name}</em><b></b>`);
    b.append(sel);
    if (isMain) b.append(span('px__cur px__cur--in', CURSOR));
    const out = sel.querySelector('b')!;

    let s0 = b.offsetHeight / 6, k = 1, timers: number[] = [];
    const set = (n: number) => {
      k = n;
      const smooth = n >= 8;
      pix(fill, smooth ? 1 : s0 / n); if (inner) pix(inner, smooth ? 1 : s0 / n);
      b.classList.toggle('is-smooth', smooth);
      out.textContent = smooth ? `${Math.round(b.offsetWidth)} × ${Math.round(b.offsetHeight)}` : `${pl ? 'Piksel' : 'Pixel'} ${Math.round(s0 / n)} px`;
    };
    set(1);
    new ResizeObserver(() => { s0 = b.offsetHeight / 6; set(k); }).observe(b);
    const wait = isMain ? 380 : 120;
    const run = (steps: number[][]) => { timers.forEach(clearTimeout); timers = steps.map(([t, n]) => window.setTimeout(() => set(n), t)); };
    const on = () => (still ? set(8) : run([[wait, 2], [wait + 140, 4], [wait + 280, 8]]));
    const off = () => (still ? set(1) : run([[0, 4], [90, 2], [180, 1]]));
    b.addEventListener('pointerenter', on); b.addEventListener('pointerleave', off);
    b.addEventListener('focus', on); b.addEventListener('blur', off);
  });
});
