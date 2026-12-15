// News & Insights: dated news stories written in the admin panel (News &
// Insights section), served by /api/public/:region/news. Kept separate from
// the blog, which holds evergreen guides.

export const NEWS = {
  region: "India",
  country: "India",
  locale: "en-IN",
  timeZone: "Asia/Kolkata",
  heroLead: "Indian property news",
  heroHighlight: "that moves your money",
  heroText:
    "RBI rate decisions, housing sales, tax and RERA changes, reported from the source and explained in plain words so you know what they mean for your EMI, rent or next purchase.",
  // Headline figures for the hero card. Each names its source and date.
  snapshot: [
    { label: "RBI repo rate", value: "6.00%", change: "+0.50 pts", trend: "up", note: "RBI, 4 Dec 2026", icon: "Landmark" },
    { label: "Retail inflation", value: "6.09%", change: "Above 6% limit", trend: "up", note: "October 2026", icon: "Activity" },
    { label: "Top 7 city home sales", value: "1.00 lakh", change: "+3% a year", trend: "up", note: "ANAROCK, Q3 2026", icon: "Building2" },
    { label: "Average home prices", value: "+7%", change: "year on year", trend: "up", note: "ANAROCK, Q3 2026", icon: "TrendingUp" },
  ],
  explainers: [
    { title: "Home loan interest rates explained", href: "/blog/home-loans/home-loan-interest-rates-2026" },
    { title: "Tax benefits on a home loan", href: "/blog/home-loan-finance/tax-benefits-home-loan" },
    { title: "How to file a RERA complaint", href: "/blog/rera/rera-complaint-process" },
    { title: "First-time home buyer checklist", href: "/blog/buying/first-time-home-buyer-checklist" },
  ],
  tools: [
    { title: "Home loan EMI calculator", href: "/calculators/home-loan-emi" },
    { title: "Rent cost calculator", href: "/calculators/rent-cost" },
    { title: "All calculators", href: "/calculators" },
  ],
  email: "contact@homiqueguide.com",
};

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
  const res = await fetch(`${API_BASE}/public/${NEWS.region}${path}`, { next: { revalidate: 60 } });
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
