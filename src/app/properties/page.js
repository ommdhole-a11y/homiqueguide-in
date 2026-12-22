import Link from "next/link";
import { Building2, ShieldCheck, MapPin, Search, ChevronRight, BadgeCheck, Sparkles, Home as HomeIcon, ArrowRight } from "lucide-react";
import Reveal from "@/components/home/Reveal";
import { createSiteApi, imageSmall, imageSrcSet } from "@/lib/api";
import { priceLabel, shortInr } from "@/lib/utils";
import { SITE_URL } from "@/lib/site";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";
import { trustTone, PRICE_LABEL } from "@/lib/smart";

export const dynamic = "force-dynamic";

const api = createSiteApi("India");

// Tabs match the homepage search tabs.
const TABS = [
  { key: "", label: "All" },
  { key: "buy", label: "Buy" },
  { key: "rent", label: "Rent" },
  { key: "new-launch", label: "New launch" },
  { key: "commercial", label: "Commercial" },
  { key: "plots", label: "Plots & land" },
];
const TAB_TEXT = {
  "": { h1: "Properties for sale & rent in India", lead: "Flats, houses, plots and new projects" },
  buy: { h1: "Properties for sale in India", lead: "Flats, independent houses and plots to buy" },
  rent: { h1: "Properties for rent in India", lead: "Flats and houses to rent" },
  "new-launch": { h1: "New launch projects in India", lead: "Builder projects with unit types, prices and possession dates" },
  projects: { h1: "New projects in India", lead: "Builder projects with unit types, prices and possession dates" },
  commercial: { h1: "Commercial property in India", lead: "Offices, shops and showrooms to buy or rent" },
  plots: { h1: "Plots & land for sale in India", lead: "Residential, commercial and agricultural plots" },
};
const TAB_MATCH = {
  buy: (p) => p.purpose === "sale" || p.purpose === "project",
  rent: (p) => p.purpose === "rent",
  "new-launch": (p) => p.purpose === "project",
  projects: (p) => p.purpose === "project",
  commercial: (p) => p.category === "commercial" || p.type === "Commercial",
  plots: (p) => p.category === "land" || p.type === "Land",
};
const STOP_WORDS = ["in", "near", "for", "bhk", "flats", "flat", "rent", "sale"];
const PURPOSE_BADGE = { sale: "For sale", rent: "For rent", project: "New project" };

const clean = (v) => String(v || "").trim().slice(0, 80);
const tabUrl = (tab, q, trusted) => {
  const p = new URLSearchParams();
  if (tab) p.set("tab", tab);
  if (q) p.set("q", q);
  if (trusted) p.set("trust", "70");
  const s = p.toString();
  return `/properties${s ? `?${s}` : ""}`;
};

// Title and description follow the tab ("Properties for rent in India").
// Free-text searches are not indexed (thin, endless pages); tabs are.
export function generateMetadata({ searchParams = {} }) {
  const tab = TAB_TEXT[searchParams.tab] ? String(searchParams.tab) : "";
  const q = clean(searchParams.q);
  const text = TAB_TEXT[tab];
  const title = q ? `${text.h1.replace(" in India", "")} matching “${q}”` : text.h1;
  const description = `${text.lead} across India. Browse reviewed listings with photos, prices, size and location, and contact owners, agents and builders directly on HomiqueGuide.`;
  const canonical = `${SITE_URL}${tabUrl(tab)}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title: `${title} | HomiqueGuide`, description, url: canonical, type: "website" },
    ...(q || searchParams.type || searchParams.trust ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function PropertiesPage({ searchParams = {} }) {
  let all = [];
  try {
    const res = await api.getProperties();
    all = res.data || [];
  } catch {
    all = [];
  }

  // Filters from the search box and tabs.
  const tab = TAB_TEXT[searchParams.tab] ? String(searchParams.tab) : "";
  const rawQ = clean(searchParams.q);
  const type = clean(searchParams.type);
  const trusted = searchParams.trust === "70";
  const tabMatch = TAB_MATCH[tab];
  const words = rawQ
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w && !STOP_WORDS.includes(w));
  const properties = all.filter((p) => {
    if (type && p.type !== type) return false;
    if (trusted && !(p.trustScore >= 70)) return false;
    if (tabMatch && !tabMatch(p)) return false;
    if (!words.length) return true;
    const hay = [p.title, p.city, p.location, p.locality, p.type, p.builderName, p.bhk != null ? `${p.bhk}` : "", ...(p.configurations || [])]
      .join(" ")
      .toLowerCase();
    return words.some((w) => hay.includes(w));
  });
  const filtered = Boolean(rawQ || type || tabMatch || trusted);
  const text = TAB_TEXT[tab];

  // Real numbers only: counts come from the live listings.
  const cityCounts = Object.entries(
    all.reduce((acc, p) => {
      if (p.city) acc[p.city] = (acc[p.city] || 0) + 1;
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1]);
  const projects = all.filter((p) => p.purpose === "project").length;
  const topCities = cityCounts.slice(0, 3).map(([c]) => c);
  const tabLabel = TABS.find((t) => t.key === tab)?.label || text.h1;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Properties", item: `${SITE_URL}/properties` },
        ...(tab ? [{ "@type": "ListItem", position: 3, name: tabLabel, item: `${SITE_URL}${tabUrl(tab)}` }] : []),
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: text.h1,
      numberOfItems: properties.length,
      itemListElement: properties.slice(0, 30).map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/properties/${p.slug}`, name: p.title })),
    },
  ];

  const chip = "rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-body transition hover:bg-primary-light hover:text-primary";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deep via-[#2E1FA6] to-brand-purple text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-brand-blue/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-8 lg:px-8">
          <nav className="flex items-center gap-1 text-xs text-white/70 sm:text-sm" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            {tab ? (
              <>
                <Link href="/properties" className="hover:text-white">Properties</Link>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-white">{tabLabel}</span>
              </>
            ) : (
              <span className="text-white">Properties</span>
            )}
          </nav>

          <p className="mt-5 inline-flex animate-[fadeUp_.5s_ease-out_both] items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold ring-1 ring-white/25 backdrop-blur">
            <BadgeCheck className="h-3.5 w-3.5" /> Every listing reviewed before it goes live
          </p>
          <h1 className="mt-3 max-w-3xl animate-[fadeUp_.6s_.05s_ease-out_both] text-[28px] font-extrabold leading-[1.15] tracking-tight !text-white text-balance sm:text-4xl lg:text-5xl">
            {text.h1}
          </h1>
          <p className="mt-3 max-w-2xl animate-[fadeUp_.6s_.12s_ease-out_both] text-sm leading-relaxed text-white/85 sm:text-base">
            {text.lead}
            {topCities.length ? ` in ${topCities.join(", ")} and more` : ""} — with real photos, prices, size and location. Contact owners, agents and builders directly.
          </p>

          <form action="/properties" method="get" className="mt-6 flex max-w-2xl animate-[fadeUp_.6s_.18s_ease-out_both] items-center gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-black/20" role="search">
            {tab && <input type="hidden" name="tab" value={tab} />}
            <Search className="ml-2 h-5 w-5 shrink-0 text-muted" />
            <label htmlFor="pq" className="sr-only">Search by city, locality or project</label>
            <input
              id="pq"
              name="q"
              defaultValue={rawQ}
              placeholder="City, locality or project"
              className="min-w-0 flex-1 bg-transparent px-1 py-2.5 text-sm text-heading outline-none placeholder:text-slate-400"
            />
            <button type="submit" className="btn-shine inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-hover active:scale-95">
              Search
            </button>
          </form>

          <Link href="/search" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 hover:underline"><Sparkles className="h-4 w-4" /> Or describe your home in one line, or by voice</Link>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
            <span className="inline-flex items-center gap-1.5"><HomeIcon className="h-4 w-4" /> <strong className="text-white">{all.length}</strong> live listings</span>
            {cityCounts.length > 0 && <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> <strong className="text-white">{cityCounts.length}</strong> {cityCounts.length === 1 ? "city" : "cities"}</span>}
            {projects > 0 && <span className="inline-flex items-center gap-1.5"><Sparkles className="h-4 w-4" /> <strong className="text-white">{projects}</strong> new {projects === 1 ? "project" : "projects"}</span>}
          </div>
        </div>
      </section>

      {/* Tabs stay under the header while scrolling. */}
      <div className="sticky top-[60px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur lg:top-[76px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="no-scrollbar flex gap-2 overflow-x-auto py-3" aria-label="Property type">
            {TABS.map((t) => {
              const active = t.key === tab || (t.key === "new-launch" && tab === "projects");
              return (
                <Link
                  key={t.key || "all"}
                  href={tabUrl(t.key, rawQ)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active ? "bg-primary text-white shadow-md shadow-primary/25" : "bg-slate-100 text-body hover:bg-primary-light hover:text-primary"}`}
                  aria-current={active ? "page" : undefined}
                >
                  {t.label}
                </Link>
              );
            })}
            <Link href={tabUrl(tab, rawQ, !trusted)} aria-current={trusted ? "true" : undefined} className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${trusted ? "bg-emerald-600 text-white" : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"}`}><ShieldCheck className="h-4 w-4" /> Trust 70+</Link>
          </nav>
        </div>
      </div>

      <section className="bg-slate-50/70 py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-lg font-bold text-heading sm:text-xl">
              {properties.length} {properties.length === 1 ? "property" : "properties"}
              {rawQ ? <span className="font-medium text-muted"> for “{rawQ}”</span> : null}
              {type ? <span className="font-medium text-muted"> · {type}</span> : null}
            </h2>
            {cityCounts.length > 1 && (
              <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto">
                {cityCounts.slice(0, 8).map(([city, n]) => (
                  <Link
                    key={city}
                    href={tabUrl(tab, city)}
                    className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${rawQ.toLowerCase() === city.toLowerCase() ? "border-primary bg-primary-light text-primary" : "border-slate-200 bg-white text-body hover:border-primary/40 hover:text-primary"}`}
                  >
                    {city} <span className="text-muted">({n})</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {properties.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center">
              <Building2 className="mx-auto h-12 w-12 text-primary/30" />
              <p className="mt-3 font-semibold text-heading">
                {filtered ? "No properties match your search yet." : "No live properties right now. Please check back soon."}
              </p>
              {filtered && all.length > 0 && (
                <Link href="/properties" className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white">
                  Show all {all.length} properties <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {properties.map((property, i) => (
                <Reveal key={property.slug} delay={Math.min(i % 6, 5) * 60}>
                  <Link
                    href={`/properties/${property.slug}`}
                    className="group block h-full overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                      {property.coverUrl ? (
                        <>
                          {/* Whole photo, never cropped: a blurred copy fills the card. */}
                          <img src={imageSmall(property.coverUrl)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
                          <img
                            src={imageSmall(property.coverUrl)}
                            srcSet={imageSrcSet(property.coverUrl)}
                            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                            alt={property.coverAlt || property.title}
                            loading={i < 3 ? "eager" : "lazy"}
                            className="relative h-full w-full object-contain transition duration-500 group-hover:scale-105"
                          />
                        </>
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary-light to-slate-50">
                          <Building2 className="h-14 w-14 text-primary/30" />
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow">
                        {PURPOSE_BADGE[property.purpose] || property.status}
                      </span>
                      {property.featured && <span className="absolute right-3 top-3 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-amber-950 shadow">Featured</span>}
                    </div>
                    <div className="p-4 sm:p-5">
                      <p className="flex items-center gap-1 text-xs text-muted">
                        <MapPin className="h-3.5 w-3.5" /> {[property.locality, property.city].filter(Boolean).join(", ") || property.location}
                      </p>
                      <h3 className="mt-1 line-clamp-2 font-bold text-heading transition group-hover:text-primary">{property.title}</h3>
                      <p className="mt-2 flex flex-wrap items-center gap-2 text-[11px] font-bold">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ring-1 ${trustTone(property.trustScore)}`}><ShieldCheck className="h-3 w-3" /> Trust {property.trustScore ?? 0}</span>
                        {PRICE_LABEL[property.priceLabel] && <span className={PRICE_LABEL[property.priceLabel].tone}>{PRICE_LABEL[property.priceLabel].text}</span>}
                      </p>
                      <p className="mt-1.5 text-sm text-muted">
                        {property.purpose === "project"
                          ? [property.configurations?.join(", "), property.builderName].filter(Boolean).join(" · ")
                          : [
                              property.bhk != null ? `${property.bhk} BHK` : "",
                              property.bathrooms != null ? `${property.bathrooms} Bath` : "",
                              property.area != null ? `${property.area} ${property.areaUnit === "sqft" || !property.areaUnit ? "sq.ft" : property.areaUnit}` : "",
                              property.type === "Apartment" ? "Flat" : property.type,
                            ]
                              .filter(Boolean)
                              .join(" · ")}
                      </p>
                      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                        <p className="text-lg font-extrabold text-heading" title={priceLabel(property)}>
                          {property.price ? (property.purpose === "project" && property.priceMax ? `${shortInr(property.price)} – ${shortInr(property.priceMax)}` : shortInr(property.price)) : "Price on request"}
                          {property.purpose === "rent" && property.price ? <span className="text-xs font-medium text-muted"> /mo</span> : null}
                        </p>
                        <span className="inline-flex items-center gap-1 rounded-xl bg-primary-light px-3 py-1.5 text-xs font-bold text-primary transition group-hover:bg-primary group-hover:text-white">
                          View <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          {/* Short, factual intro for readers and search engines. */}
          <div className="mt-12 rounded-3xl border border-slate-100 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-extrabold tracking-tight text-heading">Find your next home on HomiqueGuide</h2>
            <p className="mt-3 text-sm leading-7 text-body">
              Every listing here is checked by our team before it goes live. Each one shows real photos, the price, area, location and who listed
              it — owner, agent or builder — so you can compare homes side by side and contact the lister directly by call, WhatsApp or enquiry.
              New projects show unit types, price range, RERA number and possession date where the builder has shared them.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {cityCounts.slice(0, 12).map(([city]) => (
                <Link key={city} href={tabUrl("", city)} className={chip}>
                  Property in {city}
                </Link>
              ))}
              <Link href="/localities" className={chip}>Locality reports</Link>
              <Link href="/document-check" className={chip}>Check property papers</Link>
              <Link href="/cities" className={chip}>City guides</Link>
              <Link href="/calculators/home-loan-emi" className={chip}>EMI calculator</Link>
              <Link href="/post-property" className={chip}>Post your property free</Link>
            </div>
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={pageFaqs.properties} />
    </>
  );
}
