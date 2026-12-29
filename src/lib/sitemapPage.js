// Everything on /sitemap comes from here, built from the same data as the XML
// sitemaps, so new posts, listings, cities and tools show up by themselves.
import { STATIC } from "@/lib/sitemaps";
import { createSiteApi } from "@/lib/api";
import { smartGet } from "@/lib/smart";
import { getPosts } from "@/lib/blog";
import { getNewsList } from "@/lib/news";
import { blogCategories } from "@/data/blog";
import { cities } from "@/data/cities";
import { calculators } from "@/data/calculators";
import { advisorTopics } from "@/data/advisors";
import { DEALS, DEAL_KEYS, dealHref } from "@/lib/deals";

const NAMES = { "/": "Home", "/7-12": "7/12 extract guide", "/list-property-with-ai": "List property by voice", "/jai-construction-service": "Jai Construction", "/news-insights": "News and insights", "/for-dealers-builders": "For dealers and builders", "/packages/property-owners": "Packages for property owners", "/packages/brokers-agents": "Packages for brokers and agents", "/packages/builders-developers": "Packages for builders and developers", "/packages/channel-partners": "Channel partner programme", "/packages/compare": "Compare packages", "/faqs": "FAQs" };
const nameOf = (p) => NAMES[p] || p.slice(1).replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());

export async function sitemapGroups() {
  const [live, posts, news, homes, areas] = await Promise.all([
    smartGet("/places/live", 300), getPosts().catch(() => []), getNewsList().catch(() => []),
    createSiteApi("India").getProperties().then((r) => r.data || []).catch(() => []), smartGet("/localities", 600),
  ]);
  const inCity = (k, slug) => homes.some((p) => p.citySlug === slug && DEALS[k].match(p));
  return [
    { title: "Main pages", links: STATIC.filter(([p]) => !DEAL_KEYS.some((k) => DEALS[k].path === p)).map(([p]) => [nameOf(p), p]) },
    { title: "Property in India", links: DEAL_KEYS.map((k) => [DEALS[k].noun, dealHref(k)]) },
    ...DEAL_KEYS.map((k) => ({ title: `${DEALS[k].noun} by city`, links: (live?.data || []).filter((c) => inCity(k, c.slug)).map((c) => [`${DEALS[k].noun} in ${c.name}`, dealHref(k, c.slug)]) })),
    { title: "Live listings", links: homes.map((p) => [p.title, `/properties/${p.slug}`]) },
    { title: "City guides", links: cities.map((c) => [`${c.name} property guide`, `/cities/${c.slug}`]) },
    { title: "Locality reports", links: (areas?.data || []).map((l) => [`${l.locality}, ${l.city}`, `/localities/${l.citySlug}/${l.slug}`]) },
    { title: "Calculators", links: calculators.map((c) => [c.name, `/calculators/${c.slug}`]) },
    { title: "Advisor guides", links: advisorTopics.map((a) => [a.title, `/advisor/${a.slug}`]) },
    ...blogCategories.map((c) => ({ title: `Blog: ${c.name}`, href: `/blog/${c.slug}`, links: posts.filter((p) => p.category === c.slug).map((p) => [p.title, `/blog/${p.category}/${p.slug}`]) })),
    { title: "News", href: "/news-insights", links: news.map((n) => [n.title, `/news-insights/${n.slug}`]) },
  ].filter((g) => g.links.length);
}
