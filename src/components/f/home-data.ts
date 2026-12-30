// Home page content in the F look: the CMS home page (Sanity, or the local fallback) plus the latest work and posts.
import { getPosts, getProjects, projectPath, postPath, blogPath } from '../../lib/sanity';
import { getPage } from '../../lib/pages';
import { homeContent } from '../../content/pages/home';
import { getDict, clientLogos, type Locale } from '../../i18n';
import { nb } from './mark';

const LOCAL_WORK: Record<string, string> = { tedee: '/img/work/tedee.jpg', netwise: '/img/work/netwise.jpg', 'old-craft-barbershop': '/img/work/oldcraft.jpg' };

export async function loadHome(language: Locale) {
  const pl = language === 'pl';
  const c = await getPage('homePage', language, homeContent[language]);
  const t = getDict(language);
  const projects = (await getProjects(language)).slice(0, 3).map((p) => ({
    title: p.title,
    href: projectPath(language, p.slug),
    tags: p.tags ?? [],
    image: p.image ?? LOCAL_WORK[p.slug],
  }));
  const posts = (await getPosts(language)).slice(0, 4).map((p) => ({
    title: nb(p.title),
    href: postPath(language, p.slug),
    image: p.image,
    date: new Date(p.publishedAt).toLocaleDateString(pl ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
  }));
  return {
    c,
    projects,
    posts,
    quotes: (c.testimonials.items ?? []).map((q) => ({ quote: nb(q.quote), name: q.name, company: q.company })),
    services: (c.services.items ?? []).map((s) => ({ title: nb(s.title), body: nb(s.body) })),
    business: nb(c.paths.business.text).replace('15-min', '15\u2011min'),
    designerHref: c.paths.designer.cta.href,
    blog: { link: c.blog.linkLabel, href: blogPath(language) },
    email: t.contact.email,
    // The live client list plus five clients added with the refresh
    logos: [...clientLogos, 'atteli', /* Halo Wakacje: back once the project is done */ 'algida', 'habitatorium', 'sto', 'mateusztadla'],
  };
}
export type HomeF = Awaited<ReturnType<typeof loadHome>>;
