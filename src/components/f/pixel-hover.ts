// Pixel hovers that go with the "Wygładza" buttons (mouse only, off with reduced motion):
//  • boxes whose background turns grey on hover fill with grey pixels in a dithered order, and empty the same way;
//  • cards with a picture: the picture breaks into big pixels and sharpens in steps, like the buttons.
const ok = matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;

const BOX_PX = 16; // the pixel of the box fill, in CSS px
const STEP = 45; // ms between frames

// [hover target, the element whose background changes] — '' means the target itself
const BOXES: [string, string][] = [
  ['.vf .ab-cells li', ''],
  ['.vf .tq--siatka .tq__grid li', ''],
  ['.vf .lv--sciana li', ''],
  ['.vf .bl__cols a', '.bl__txt'],
  ['.vf .fb-cells a', ''],
];
// [card, its picture]
const CARDS: [string, string][] = [
  ['.vf .pr-item', '.pr-item__pic img'],
  ['.vf .fb-feat', 'img'],
  ['.vf .cs-next__item', 'img'],
  ['.vf .bl a', 'figure img'],
  ['.vf .fb-cells a', 'img'],
];

const shuffle = <T,>(a: T[]) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

if (ok) {
  // ── Boxes: a canvas under the content, painted square by square
  const grey = getComputedStyle(document.querySelector('.vf') || document.documentElement).getPropertyValue('--f-box').trim() || '#f3f3f1';
  BOXES.forEach(([sel, sub]) => document.querySelectorAll<HTMLElement>(sel).forEach((t) => {
    const s = (sub ? t.querySelector<HTMLElement>(sub) : t);
    if (!s || s.dataset.pxbox !== undefined) return;
    s.dataset.pxbox = '';
    // keep the resting background; the grey now comes from the pixels
    s.style.setProperty('background-color', getComputedStyle(s).backgroundColor, 'important');
    s.style.setProperty('transition', 'none', 'important');
    if (getComputedStyle(s).position === 'static') s.style.position = 'relative';
    s.style.isolation = 'isolate';
    const cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';
    s.prepend(cv);
    const ctx = cv.getContext('2d')!;
    let cells: [number, number][] = [], shown = 0, target = 0, timer = 0;
    const layout = () => {
      const dpr = Math.min(2, devicePixelRatio || 1), w = s.offsetWidth, h = s.offsetHeight;
      cv.width = Math.ceil(w * dpr); cv.height = Math.ceil(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const c: [number, number][] = [];
      for (let y = 0; y < h; y += BOX_PX) for (let x = 0; x < w; x += BOX_PX) c.push([x, y]);
      cells = shuffle(c);
      draw();
    };
    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = grey;
      for (let i = 0; i < shown; i++) ctx.fillRect(cells[i][0], cells[i][1], BOX_PX, BOX_PX);
    };
    const go = (to: number) => {
      target = to; clearInterval(timer);
      const step = Math.ceil(cells.length / 5); // five frames either way
      timer = window.setInterval(() => {
        shown = target > shown ? Math.min(target, shown + step) : Math.max(target, shown - step);
        draw();
        if (shown === target) clearInterval(timer);
      }, STEP);
    };
    layout(); new ResizeObserver(layout).observe(s);
    t.addEventListener('pointerenter', () => go(cells.length));
    t.addEventListener('pointerleave', () => go(0));
  }));

  // ── Cards: a canvas over the picture shows it in big pixels, then smaller, then the picture itself
  CARDS.forEach(([sel, imgSel]) => document.querySelectorAll<HTMLElement>(sel).forEach((card) => {
    const img = card.querySelector<HTMLImageElement>(imgSel);
    if (!img || img.dataset.pximg !== undefined) return;
    img.dataset.pximg = '';
    img.style.setProperty('transform', 'none', 'important'); // the pixels replace the zoom
    const box = img.parentElement!;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    const cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated;opacity:0';
    img.after(cv);
    const ctx = cv.getContext('2d')!;
    let timers: number[] = [];
    // draw the picture as cover-fit into a w/b × h/b canvas; CSS scales it back up without smoothing
    const paint = (b: number) => {
      const w = img.offsetWidth, h = img.offsetHeight, iw = img.naturalWidth, ih = img.naturalHeight;
      if (!w || !h || !iw || !ih) return false;
      const cw = Math.max(1, Math.round(w / b)), ch = Math.max(1, Math.round(h / b));
      cv.width = cw; cv.height = ch;
      const k = Math.max(w / iw, h / ih), sw = w / k, sh = h / k;
      ctx.imageSmoothingEnabled = true;
      try { ctx.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, cw, ch); } catch { return false; }
      return true;
    };
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    card.addEventListener('pointerenter', () => {
      clear();
      if (!img.complete) return;
      // block sizes: 1/6, 1/12, 1/24 of the picture's height, then the picture
      const h = img.offsetHeight, steps = [h / 6, h / 12, h / 24];
      steps.forEach((b, i) => timers.push(window.setTimeout(() => { if (paint(b)) cv.style.opacity = '1'; }, i * 80)));
      timers.push(window.setTimeout(() => { cv.style.opacity = '0'; }, steps.length * 80));
    });
    card.addEventListener('pointerleave', () => { clear(); cv.style.opacity = '0'; });
  }));
}
