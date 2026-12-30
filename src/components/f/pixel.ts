// A pill of the element's size drawn in pixels of size s, as a clip-path (s ≤ 1: smooth, the clip is dropped).
// Shared by the buttons (wygladza.ts) and the cards (pixel hover).
export const pix = (el: HTMLElement, s: number, radius?: number) => {
  if (s <= 1) { el.style.clipPath = ''; el.dataset.smooth = ''; return; }
  delete el.dataset.smooth;
  const w = el.offsetWidth, h = el.offsetHeight;
  if (!w || !h) return; // hidden (the phone menu): a ResizeObserver draws it once it shows
  const r = Math.min(radius ?? h / 2, h / 2, w / 2), L: string[] = [], R: string[] = [];
  for (let y0 = 0; y0 < h - 0.01; y0 += s) {
    const y1 = Math.min(h, y0 + s), yc = (y0 + y1) / 2;
    const dy = yc < r ? r - yc : yc > h - r ? yc - (h - r) : 0;
    const x = Math.round((r - Math.sqrt(Math.max(0, r * r - dy * dy))) / s) * s;
    L.push(`${x}px ${y0}px`, `${x}px ${y1}px`); R.push(`${w - x}px ${y0}px`, `${w - x}px ${y1}px`);
  }
  el.style.clipPath = `polygon(${[...L, ...R.reverse()].join(',')})`;
};
