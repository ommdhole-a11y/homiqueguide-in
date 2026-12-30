// Sitemaps, split by type: /sitemap.xml is the index and points to one file
// per section. Everything is read from the live data on each regeneration,
// so new, changed and deleted posts and listings appear or drop out by themselves.
import { SITE_URL } from "@/lib/site";
import { createSiteApi, assetUrl } from "@/lib/api";
import { blogCategories } from "@/data/blog";
import { getPosts } from "@/lib/blog";
import { getNewsList } from "@/lib/news";
import { cities } from "@/data/cities";
import { calculators } from "@/data/calculators";
import { ADVISOR_UPDATED, advisorTopics } from "@/data/advisors";
import { smartGet } from "@/lib/smart";
import { DEALS, DEAL_KEYS, dealHref } from "@/lib/deals";

export const STATIC = [
  ["/", "daily", 1.0],
  ["/properties", "daily", 0.9],
  ...DEAL_KEYS.map((k) => [DEALS[k].path, "daily", 0.9]),
  ["/property-map", "weekly", 0.7],
  ["/sitemap", "daily", 0.3],
  ["/cities", "weekly", 0.8],
  ["/search", "weekly", 0.8],
  ["/localities", "daily", 0.7],
  ["/document-check", "monthly", 0.7],
  ["/advertise-with-us", "monthly", 0.7],
  ["/packages", "weekly", 0.7],
  ["/packages/property-owners", "weekly", 0.7],
  ["/packages/brokers-agents", "weekly", 0.7],
  ["/packages/builders-developers", "weekly", 0.7],
  ["/packages/channel-partners", "weekly", 0.6],
  ["/packages/compare", "weekly", 0.5],
  ["/how-it-works", "monthly", 0.5],
  ["/faqs", "monthly", 0.5],
  ["/blog", "weekly", 0.7],
  ["/calculators", "monthly", 0.7],
  ["/advisor", "monthly", 0.6],
  ["/post-property", "monthly", 0.6],
  ["/list-property-with-ai", "monthly", 0.6],
  ["/news-insights", "weekly", 0.6],
  ["/7-12", "monthly", 0.6],
  ["/safety-guide", "monthly", 0.5],
  ["/jai-construction-service", "monthly", 0.5],
  ["/about-us", "yearly", 0.4],
  ["/contact-us", "yearly", 0.4],
  ["/write-for-us", "yearly", 0.3],
  ["/privacy-policy", "yearly", 0.2],
  ["/terms-of-service", "yearly", 0.2],
];

const esc = (s) =>
  String(s ?? "").replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]);
const day = (d) => {
  const t = Date.parse(String(d || "").replace(" ", "T") + (String(d || "").includes("Z") || String(d || "").includes("T") ? "" : "Z"));
  return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 10) : undefined;
};

function entry({ path, lastmod, changefreq, priority, images = [] }) {
  return [
    "  <url>",
    `    <loc>${esc(SITE_URL + path)}</loc>`,
    lastmod && `    <lastmod>${lastmod}</lastmod>`,
    changefreq && `    <changefreq>${changefreq}</changefreq>`,
    priority != null && `    <priority>${priority.toFixed(1)}</priority>`,
    ...images.slice(0, 1000).map((img) =>
      [`    <image:image>`, `      <image:loc>${esc(img.loc)}</image:loc>`, `    </image:image>`].join("\n")
    ),
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n");
}


async function listings() {
  try {
    return (await createSiteApi("India").getProperties()).data || [];
  } catch {
    return [];
  }
}

// Each section returns [{ path, lastmod?, changefreq?, priority?, images? }].
export const SECTIONS = {
  pages: async () => [
    ...STATIC.map(([path, changefreq, priority]) => ({ path, changefreq, priority })),
    ...calculators.map((c) => ({ path: `/calculators/${c.slug}`, changefreq: "monthly", priority: 0.6 })),
    // Pages in a builder's own name.
    ...((await smartGet("/builders", 600))?.data || []).filter((b) => b.projects > 0).map((b) => ({ path: `/builders/${b.slug}`, lastmod: day(b.updatedAt), changefreq: "weekly", priority: 0.7 })),
    ...advisorTopics.map((a) => ({ path: `/advisor/${a.slug}`, lastmod: ADVISOR_UPDATED, changefreq: "monthly", priority: 0.5 })),
  ],
  posts: async () =>
    (await getPosts()).map((p) => ({ path: `/blog/${p.category}/${p.slug}`, lastmod: day(p.updatedAt || p.date), changefreq: "monthly", priority: 0.6 })),
  categories: async () => {
    const posts = await getPosts();
    return blogCategories
      .filter((c) => posts.some((p) => p.category === c.slug))
      .map((c) => ({ path: `/blog/${c.slug}`, lastmod: day(posts.filter((p) => p.category === c.slug).map((p) => p.updatedAt || p.date).sort().pop()), changefreq: "weekly", priority: 0.5 }));
  },
  news: async () => (await getNewsList()).map((n) => ({ path: `/news-insights/${n.slug}`, lastmod: day(n.updatedAt || n.date), changefreq: "weekly", priority: 0.6 })),
  // City guides, plus every "rent in Nagpur" page (and size) with a live home.
  cities: async () => {
    const homes = await listings();
    const deals = new Map();
    for (const p of homes) for (const k of DEAL_KEYS) {
      if (!p.citySlug || !DEALS[k].match(p)) continue;
      const sizes = ["plots", "commercial"].includes(k) ? [] : p.configurations?.length ? p.configurations.map((c) => /^(\d+) BHK/.exec(c)?.[1]) : [p.bhk];
      for (const path of [dealHref(k, p.citySlug), ...sizes.filter((n) => n > 0).map((n) => dealHref(k, p.citySlug, n))]) deals.set(path, [day(p.updatedAt), deals.get(path)].filter(Boolean).sort().pop());
    }
    return [...cities.map((c) => ({ path: `/cities/${c.slug}`, changefreq: "weekly", priority: 0.7 })), ...[...deals].map(([path, lastmod]) => ({ path, lastmod, changefreq: "daily", priority: 0.8 }))];
  },
  // Only areas and sizes with five or more live homes; the rest are noindex.
  localities: async () =>
    ((await smartGet("/localities", 600))?.data || []).filter((l) => l.listings >= 5).flatMap((l) => {
      const path = `/localities/${l.citySlug}/${l.slug}`;
      return [path, ...(l.combos || []).filter((c) => c.listings >= 5).map((c) => `${path}/${c.slug}`)].map((p) => ({ path: p, lastmod: day(l.updatedAt), changefreq: "daily", priority: 0.6 }));
    }),
  properties: async () =>
    (await listings()).map((p) => ({ path: `/properties/${p.slug}`, lastmod: day(p.updatedAt), changefreq: "weekly", priority: 0.8 })),
  // Listing photos and blog cover images, attached to the page they belong to.
  images: async () => [
    ...(await listings())
      .filter((p) => (p.images || []).length || p.coverUrl)
      .map((p) => ({ path: `/properties/${p.slug}`, lastmod: day(p.updatedAt), images: ((p.images || []).length ? p.images.map((m) => m.url) : [p.coverUrl]).map((u) => ({ loc: assetUrl(u) })) })),
    ...(await getPosts()).filter((p) => p.coverUrl).map((p) => ({ path: `/blog/${p.category}/${p.slug}`, lastmod: day(p.updatedAt || p.date), images: [{ loc: assetUrl(p.coverUrl) }] })),
  ],
};

const MAX = 45000; // below Google's 50,000 URLs per file

const xmlResponse = (xml) => new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=600" } });

export async function sectionResponse(name) {
  const urls = (await SECTIONS[name]()).slice(0, MAX);
  const seen = new Set();
  const unique = urls.filter((u) => !seen.has(u.path) && seen.add(u.path));
  return xmlResponse(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
      ...unique.map(entry),
      "</urlset>",
    ].join("\n")
  );
}

export async function indexResponse() {
  const parts = [];
  for (const name of Object.keys(SECTIONS)) {
    const urls = await SECTIONS[name]();
    if (!urls.length) continue;
    const last = urls.map((u) => u.lastmod).filter(Boolean).sort().pop();
    parts.push(["  <sitemap>", `    <loc>${SITE_URL}/sitemap-${name}.xml</loc>`, last && `    <lastmod>${last}</lastmod>`, "  </sitemap>"].filter(Boolean).join("\n"));
  }
  return xmlResponse(['<?xml version="1.0" encoding="UTF-8"?>', '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...parts, "</sitemapindex>"].join("\n"));
}
