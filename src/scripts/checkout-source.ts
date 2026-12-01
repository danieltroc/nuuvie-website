/**
 * Ad source → easy.tools checkout. Someone who comes from an ad lands with ?utm_source=…&utm_campaign=…
 * in the address. We keep those parameters for the visit (sessionStorage, this tab only) and add them
 * to the easy.tools checkout link at the moment of the click, so the order can be traced back to the ad.
 * Only utm_* parameters, nothing about the person; no cookies, so no consent is needed.
 */
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const STORE = 'nuuvie:utm';

function remember(): Record<string, string> {
  const fromUrl: Record<string, string> = {};
  const params = new URLSearchParams(location.search);
  for (const k of KEYS) {
    const v = params.get(k);
    if (v) fromUrl[k] = v.slice(0, 200);
  }
  try {
    if (Object.keys(fromUrl).length) {
      sessionStorage.setItem(STORE, JSON.stringify(fromUrl));
      return fromUrl;
    }
    return JSON.parse(sessionStorage.getItem(STORE) ?? '{}');
  } catch {
    return fromUrl;
  }
}

const utm = remember();

if (Object.keys(utm).length) {
  // At the click, not on load: the Typo Toolkit script sets the buy-button hrefs itself
  const addSource = (e: Event) => {
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a || !a.hostname.endsWith('easy.tools')) return;
    const url = new URL(a.href);
    for (const [k, v] of Object.entries(utm)) if (!url.searchParams.has(k)) url.searchParams.set(k, v);
    a.href = url.toString();
  };
  document.addEventListener('click', addSource, true);
  document.addEventListener('auxclick', addSource, true);
  document.addEventListener('contextmenu', addSource, true);
}
