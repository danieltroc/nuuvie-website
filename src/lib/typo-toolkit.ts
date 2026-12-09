/**
 * Typo Toolkit 2027: launch date and price windows. One source for the page (src/pages/sklep/
 * typo-toolkit.astro), its script (scripts/typo-toolkit.ts) and the Worker, which keeps the page
 * hidden on nuuvie.com until LAUNCH. Times are Polish time (CET, UTC+1).
 */
export const PATH = '/sklep/typo-toolkit';
/** Sale opens: 30.11.2026, 8:00 */
// Opened early on 29.11 evening (linked only from our own materials, not from the site navigation).
export const LAUNCH = '2026-11-29T21:00:00+01:00';

/** Checkout on easy.tools. Empty = the buy buttons point to the price section. */
export const CHECKOUT = 'https://cart.easy.tools/checkout/nuuvie-studio/typo-toolkit-2027?lang=pl';
/** Free sample: 5 pairs, 9 pages (public/sklep/typo-toolkit/). The Worker hides it before LAUNCH too. */
export const SAMPLE = '/sklep/typo-toolkit/typo-toolkit-2027-probka.pdf';

export type Phase = {
  id: '79';
  /** When this window ends (exclusive); null = open-ended */
  until: string | null;
  price: number;
  /** Name of the window, e.g. "Cena startowa" */
  label: string;
  /** When it ends, in words; null = open-ended */
  untilText: string | null;
  /** The next price; null = this is the last window */
  next: string | null;
  /** Short label for the sticky bar */
  bar: string;
  badge: string | null;
};

// The launch windows (59 zł to 1.12, 69 zł to 7.12) are over; since 8.12 there is one regular price.
export const PHASES: Phase[] = [
  { id: '79', until: null, price: 79, label: 'Cena zestawu', untilText: null, next: null, bar: '79 zł', badge: 'Skill do Claude: +29 zł w koszyku (razem 108 zł)' },
];

export const phaseAt = (now: number) => PHASES.find((p) => !p.until || now < Date.parse(p.until)) ?? PHASES[PHASES.length - 1];
export const isLive = (now: number) => now >= Date.parse(LAUNCH);
