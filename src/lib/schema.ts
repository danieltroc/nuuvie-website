/**
 * Structured data (schema.org JSON-LD) so search engines and AI assistants can tell who runs the
 * site, what it sells and who writes the posts. Base.astro puts the studio, Daniel and the website
 * on every page; pages add their own items (product, FAQ, blog post) that point back by @id.
 */
import { socials } from '../i18n';
import type { Locale } from '../i18n';

export const SITE = 'https://www.nuuvie.com';
export const ORG_ID = `${SITE}/#studio`;
export const PERSON_ID = `${SITE}/#daniel`;
export const WEBSITE_ID = `${SITE}/#website`;

const studioSocials = socials.filter((s) => s.label !== 'TikTok').map((s) => s.href);
const danielSocials = socials.filter((s) => s.label === 'TikTok').map((s) => s.href);

export const siteGraph = (locale: Locale, description: string) => [
  {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: 'Nuuvie Studio',
    url: `${SITE}/`,
    logo: `${SITE}/favicon.svg`,
    image: `${SITE}/favicon.svg`,
    description,
    email: 'hej@nuuvie.com',
    address: { '@type': 'PostalAddress', addressLocality: 'Lublin', addressCountry: 'PL' },
    areaServed: ['PL', 'EU'],
    knowsAbout: ['UX design', 'UI design', 'Branding', 'Visual identity', 'Web design', 'Typography'],
    founder: { '@id': PERSON_ID },
    sameAs: studioSocials,
  },
  {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Daniel Troć',
    jobTitle: locale === 'pl' ? 'Projektant UX/UI i marek, założyciel Nuuvie Studio' : 'UX/UI and brand designer, founder of Nuuvie Studio',
    url: `${SITE}${locale === 'pl' ? '' : '/en'}/o-nuuvie`,
    worksFor: { '@id': ORG_ID },
    knowsAbout: ['UX design', 'UI design', 'Branding', 'Typography', 'Font pairing'],
    sameAs: danielSocials,
  },
  {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Nuuvie Studio',
    url: `${SITE}/`,
    inLanguage: ['pl', 'en'],
    publisher: { '@id': ORG_ID },
  },
];

/** Safe to put inside <script>: no "</script>" or HTML comment can break out of it. */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
