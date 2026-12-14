// sitemap.xml with every page, every live listing and its photos
// (Google image sitemap entries: <image:image> with the photo URL).
import { SITE_URL } from "@/lib/site";
import { createSiteApi, assetUrl } from "@/lib/api";
import { blogCategories } from "@/data/blog";
import { getPosts } from "@/lib/blog";
import { cities } from "@/data/cities";
import { calculators } from "@/data/calculators";
import { advisorTopics } from "@/data/advisors";

export const revalidate = 3600;

const STATIC = [
  ["/", "daily", 1.0],
  ["/properties", "daily", 0.9],
  ["/cities", "weekly", 0.8],
  ["/blog", "weekly", 0.7],
  ["/calculators", "monthly", 0.7],
  ["/advisor", "monthly", 0.6],
  ["/post-property", "monthly", 0.6],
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

export async function GET() {
  let listings = [];
  try {
    listings = (await createSiteApi("India").getProperties()).data || [];
  } catch {
    listings = [];
  }

  const blogPosts = await getPosts();

  const urls = [
    ...STATIC.map(([path, changefreq, priority]) => ({ path, changefreq, priority })),
    ...cities.map((c) => ({ path: `/cities/${c.slug}`, changefreq: "weekly", priority: 0.7 })),
    ...blogCategories.map((c) => ({ path: `/blog/${c.slug}`, changefreq: "weekly", priority: 0.5 })),
    ...blogPosts.map((p) => ({ path: `/blog/${p.category}/${p.slug}`, lastmod: day(p.date), changefreq: "monthly", priority: 0.6 })),
    ...calculators.map((c) => ({ path: `/calculators/${c.slug}`, changefreq: "monthly", priority: 0.6 })),
    ...advisorTopics.map((a) => ({ path: `/advisor/${a.slug}`, changefreq: "monthly", priority: 0.5 })),
    ...listings.map((p) => ({
      path: `/properties/${p.slug}`,
      lastmod: day(p.updatedAt),
      changefreq: "weekly",
      priority: 0.8,
      images: (p.images || []).map((m) => ({ loc: assetUrl(m.url) })),
    })),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls.map(entry),
    "</urlset>",
  ].join("\n");

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
