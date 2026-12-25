import { getPosts } from "@/lib/blog";
import { assetUrl } from "@/lib/api";
import { blogCategories } from "@/data/blog";

// News & Insights: dated news stories written in the admin panel (News &
// Insights section), served by /api/public/:region/news. Kept separate from
// the blog, which holds evergreen guides.

export const NEWS = {
  region: "India",
  country: "India",
  locale: "en-IN",
  timeZone: "Asia/Kolkata",
  // Brand colours for the masthead gradient (same as the blog hero).
  brand: { "--news-a": "#120c3a", "--news-b": "#1b1466", "--news-c": "#4a2fc0" },
  heroLead: "Indian property news",
  heroHighlight: "that moves your money",
  heroShort: "RBI rates, home prices, tax and RERA updates, from the source and in plain words.",
  explainers: [
    { title: "Home loan interest rates explained", href: "/blog/home-loans/home-loan-interest-rates-2026", topic: "rates" },
    { title: "Tax benefits on a home loan", href: "/blog/home-loan-finance/tax-benefits-home-loan", topic: "policy" },
    { title: "How to file a RERA complaint", href: "/blog/rera/rera-complaint-process", topic: "policy" },
    { title: "First-time home buyer checklist", href: "/blog/buying/first-time-home-buyer-checklist", topic: "guides" },
  ],
  tools: [
    { title: "Home loan EMI calculator", href: "/calculators/home-loan-emi" },
    { title: "Rent cost calculator", href: "/calculators/rent-cost" },
    { title: "All calculators", href: "/calculators" },
  ],
  email: "contact@homiqueguide.com",
};

// Blog explainers for the sidebar, with the post's cover photo when it has one
// and a topic illustration otherwise.
export async function explainerCards() {
  const posts = await getPosts();
  return NEWS.explainers.map((e) => {
    const p = posts.find((x) => `/blog/${x.category}/${x.slug}` === e.href);
    return { ...e, image: p?.coverUrl ? assetUrl(p.coverUrl) : `/news/${e.topic}.svg`, excerpt: p?.excerpt || "" };
  });
}

// Topic picture for blog posts without a cover photo.
const BLOG_TOPIC = { "market-trends": "market", buying: "guides", "home-loans": "rates", renting: "rentals", selling: "market", investment: "market", rera: "policy", "home-loan-finance": "policy" };

// Newest blog guides as picture cards for the "From the blog" shelf.
export async function blogCards(limit = 4) {
  const posts = [...(await getPosts())].sort((a, b) => String(b.updatedAt || b.date).localeCompare(String(a.updatedAt || a.date)));
  return posts.slice(0, limit).map((p) => ({
    title: p.title,
    href: `/blog/${p.category}/${p.slug}`,
    excerpt: p.excerpt,
    image: p.coverUrl ? assetUrl(p.coverUrl) : `/news/${BLOG_TOPIC[p.category] || "guides"}.svg`,
    imageAlt: p.coverUrl ? p.coverAlt || p.title : "",
    category: blogCategories.find((c) => c.slug === p.category)?.name || "Guide",
  }));
}

// ---- Shared below this line (same on the India, UK and US sites) ----

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, "");

// Mirrors NEWS_CATEGORIES in homiqueguide-server/src/routes/news.js.
export const NEWS_CATEGORIES = [
  { slug: "market", name: "Market & Prices", short: "Market", blurb: "House prices, sales and demand." },
  { slug: "rates", name: "Rates & Loans", short: "Rates", blurb: "Interest rates and what they do to your repayments." },
  { slug: "policy", name: "Policy & Tax", short: "Policy", blurb: "Budgets, tax rules and new laws." },
  { slug: "rentals", name: "Renting", short: "Renting", blurb: "Rules and changes for tenants and landlords." },
  { slug: "development", name: "Development & Infrastructure", short: "Development", blurb: "New homes, projects and transport links." },
];
export const newsCategory = (slug) => NEWS_CATEGORIES.find((c) => c.slug === slug) || NEWS_CATEGORIES[0];

async function load(path) {
  const res = await fetch(`${API_BASE}/public/${NEWS.region}${path}`, { signal: AbortSignal.timeout(8000), next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`News API ${res.status}`);
  return (await res.json()).data;
}

// Published stories, newest first. An empty list if the API is unreachable,
// so the page still renders.
export async function getNewsList() {
  try {
    return (await load("/news")) || [];
  } catch {
    return [];
  }
}

export async function getNewsStory(slug) {
  try {
    return (await load(`/news/${encodeURIComponent(slug)}`)) || null;
  } catch {
    return null;
  }
}

export const newsUrl = (n) => `/news-insights/${n.slug}`;
export const newsImage = (url) => (!url ? "" : url.startsWith("/uploads/") ? `${API_ORIGIN}${url}` : url);

const asDate = (d) => new Date(`${String(d).slice(0, 10)}T00:00:00Z`);
export const formatNewsDate = (d, long = true) =>
  d ? asDate(d).toLocaleDateString(NEWS.locale, { day: "numeric", month: long ? "long" : "short", year: "numeric", timeZone: "UTC" }) : "";

export const todayIso = () => new Intl.DateTimeFormat("en-CA", { timeZone: NEWS.timeZone }).format(new Date());
export const todayLong = () =>
  new Date().toLocaleDateString(NEWS.locale, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: NEWS.timeZone });

// "Today", "Yesterday", "3 days ago", then the date itself.
export function agoLabel(d) {
  if (!d) return "";
  const days = Math.round((asDate(todayIso()) - asDate(d)) / 86400000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return formatNewsDate(d, false);
}

export const readMins = (words) => Math.max(1, Math.round((words || 0) / 220));

// Lead story first (the one marked in the admin, else the newest), breaking
// stories next, then by date.
export function arrangeNews(list) {
  const sorted = [...list].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const lead = sorted.find((n) => n.featured) || sorted[0] || null;
  return { lead, rest: sorted.filter((n) => n !== lead), all: sorted };
}
