// Variant F, shared client script: buttons, statement video, Cal.com in the footer, e-mail copy, studio clock
// Statement video: if cytat.* is not there yet, fall back to the studio clip; still for reduced motion
document.querySelectorAll<HTMLVideoElement>('[data-vid]').forEach((v) => {
  let swapped = false;
  const swap = () => {
    if (swapped) return; swapped = true;
    v.innerHTML = '<source src="/video/daniel.webm" type="video/webm"><source src="/video/daniel.mp4" type="video/mp4">';
    v.load(); v.play().catch(() => {});
  };
  const srcs = [...v.querySelectorAll('source')];
  srcs[srcs.length - 1]?.addEventListener('error', swap, { once: true });
  if (v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) swap();
  fetch('/video/cytat.mp4', { method: 'HEAD' }).then((r) => { if (!r.ok || !(r.headers.get('content-type') || '').startsWith('video')) swap(); }).catch(swap);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); }
});

// Cal.com inline embed, loaded only when the calendar comes near the screen
const calBox = document.getElementById('rz-cal');
let calLoaded = false;
const loadCal = () => {
  if (calLoaded || !calBox) return; calLoaded = true;
  const w = window as any;
  (function (C: any, A: string, L: string) { const p = function (a: any, ar: any) { a.q.push(ar); }; const d = C.document; C.Cal = C.Cal || function () { const cal = C.Cal; const ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; } if (ar[0] === L) { const api: any = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if (typeof namespace === 'string') { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ['initNamespace', namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(w, 'https://app.cal.com/embed/embed.js', 'init');
  w.Cal('init', 'rz', { origin: 'https://cal.com' });
  calBox.innerHTML = '';
  w.Cal.ns.rz('inline', { elementOrSelector: '#rz-cal', calLink: calBox.dataset.calLink, config: { layout: 'month_view', theme: 'dark' } });
  const ready = () => { const f = calBox.querySelector('iframe'); if (f) f.setAttribute('scrolling', 'no'); if (f && f.offsetHeight > 200) { calBox.classList.add('is-ready'); return true; } return false; };
  const poll = setInterval(() => { if (ready()) clearInterval(poll); }, 100);
  // Cal.com sizes the frame to its content, so the frame never needs its own scrollbar
  new MutationObserver(() => calBox.querySelectorAll('iframe').forEach((f) => f.getAttribute('scrolling') !== 'no' && f.setAttribute('scrolling', 'no'))).observe(calBox, { childList: true, subtree: true });
  setTimeout(() => clearInterval(poll), 20000);
  w.Cal.ns.rz('ui', { theme: 'dark', cssVarsPerTheme: { dark: { 'cal-brand': '#864af9' } }, hideEventTypeDetails: false, layout: 'month_view' });
};
if (calBox && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { loadCal(); io.disconnect(); } }, { rootMargin: '600px' });
  io.observe(calBox.closest('.rz__cta') || calBox);
}

// Joined footer glow: reach a third of the way into the calendar (or just past the button)
{
  const ft = document.querySelector<HTMLElement>('.ft--razem');
  const fit = () => {
    if (!ft) return;
    const rz = ft.querySelector<HTMLElement>('[data-rz]');
    const cal = ft.querySelector<HTMLElement>('.rz__cal');
    const top = ft.getBoundingClientRect().top;
    let reach = 900;
    if (rz?.dataset.rz === 'kalendarz' && cal && cal.offsetHeight) { const r = cal.getBoundingClientRect(); reach = r.top - top + r.height * 0.35; }
    else { const b = ft.querySelector<HTMLElement>('.rz__or'); if (b) reach = b.getBoundingClientRect().bottom - top + 80; }
    // the ellipse's centre sits above the edge, so its visible fade ends near "reach"
    ft.style.setProperty('--rz-reach', `${Math.round(reach / 1.0)}px`);
  };
  fit();
  if (ft && 'ResizeObserver' in window) new ResizeObserver(fit).observe(ft);
}

const MARK_PATH = document.querySelector<SVGPathElement>('.bar .brand svg path')?.getAttribute('d') || '';
// Buttons: one label shown, a copy for the roll, and an arrow (styles pick what they use)
document.querySelectorAll<HTMLAnchorElement>('.vf .btn').forEach((b) => {
  if (b.querySelector('.b__t')) return;
  const label = b.textContent?.trim() || '';
  b.textContent = '';
  const t = document.createElement('span'); t.className = 'b__t';
  const a = document.createElement('span'); a.textContent = label;
  const c = document.createElement('span'); c.textContent = label; c.setAttribute('aria-hidden', 'true');
  t.append(a, c);
  const i = document.createElement('span'); i.className = 'b__i'; i.setAttribute('aria-hidden', 'true');
  const day = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', timeZone: 'Europe/Warsaw' }).format(new Date());
  i.innerHTML = '<svg class="ic ic--arrow" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
    // Daniel's face (112 px WebP, ~2 KB); on hover it spins round and turns into the dotted version
    + '<span class="ic ic--face"><img src="/img/btn/daniel.webp" alt="" width="40" height="40" decoding="async" /><img class="ic--face2" src="/img/btn/daniel-hover.webp" alt="" width="40" height="40" decoding="async" /></span>'
    + `<svg class="ic ic--mark" viewBox="0 0 121 121"><path d="${MARK_PATH}"/></svg>`
    + `<span class="ic ic--day"><b>${day}</b></span>`;
  b.append(t, i);
});

// Copy the e-mail address to the clipboard
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  const box = b.closest('.cp'); const msg = box?.querySelector('.cp__msg');
  const text = b.dataset.copy || '';
  try { await navigator.clipboard.writeText(text); }
  catch { const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
  box?.classList.add('is-copied'); if (msg) msg.textContent = document.documentElement.lang === 'en' ? 'Copied' : 'Skopiowano';
  setTimeout(() => { box?.classList.remove('is-copied'); setTimeout(() => { if (msg && !box?.classList.contains('is-copied')) msg.textContent = ''; }, 250); }, 1800);
}));

// Studio clock in the facts row
const tick = () => document.querySelectorAll<HTMLElement>('[data-clock]').forEach((el) => {
  el.textContent = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' }).format(new Date());
});
tick(); setInterval(tick, 30000);

// Buttons "Wygładza" add their layers once the buttons above are built
import('./wygladza');
// Pixel hovers on boxes and cards (under review)
import('./pixel-hover');
