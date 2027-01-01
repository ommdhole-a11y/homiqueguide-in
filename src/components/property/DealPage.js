import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BedDouble, Building2, Map, MapPin, Search, Sparkles } from "lucide-react";
import ListingCard from "@/components/property/ListingCard";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import ToolHero from "@/components/smart/ToolHero";
import { CityButton } from "@/components/city/CityProvider";
import { createSiteApi } from "@/lib/api";
import { smartGet } from "@/lib/smart";
import { visitorCity } from "@/lib/cityServer";
import { inCity, nearFirst } from "@/lib/city";
import { DEALS, DEAL_KEYS, dealHref } from "@/lib/deals";
import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import { shortInr } from "@/lib/utils";
import { CITY_PHOTOS } from "@/data/cityPhotos";
import { cities as GUIDES } from "@/data/cities";
import { pageFaqs } from "@/data/pageFaqs";

const api = createSiteApi("India");
const ALL = { noun: "Property for sale and rent", label: "All", lead: "Flats, houses, plots, shops and new projects, each checked by our team before it goes live.", blog: ["buying", "renting"], purpose: "all", match: () => true };

// ["nagpur", "2-bhk"] -> { city, bhk }; null when the address is not a real page.
async function resolve(deal, path = []) {
  const parts = [...path];
  let bhk = "";
  if (/^\d{1,2}-bhk$/.test(parts[parts.length - 1] || "")) bhk = String(Number(parts.pop().split("-")[0]));
  if (parts.length > 1 || (bhk && ["plots", "commercial"].includes(deal))) return null;
  let city = null;
  if (parts.length) {
    city = (await smartGet(`/places/city/${encodeURIComponent(parts[0])}`, 3600))?.data || null;
    if (!city || city.slug !== parts[0]) return null;
  }
  let all = [];
  try { all = (await api.getProperties()).data || []; } catch { all = []; }
  const D = DEALS[deal] || ALL;
  const hasBhk = (p) => !bhk || String(p.bhk) === bhk || (p.configurations || []).some((c) => c.startsWith(`${bhk} BHK`));
  const deals = all.filter(D.match);
  const list = deals.filter(hasBhk);
  return { D, city, bhk, all, deals, list, here: city ? list.filter((p) => inCity(p, city)) : list };
}
const nameOf = ({ D, city, bhk }) => `${bhk ? `${bhk} BHK ${D.bhk || "homes"}` : D.noun} in ${city?.name || "India"}`;
const titleCase = (s) => s.replace(/\b(flats|houses|sale|rent|property|projects|plots|land|homes|new)\b/g, (w) => w[0].toUpperCase() + w.slice(1));

export async function dealMeta(deal, path) {
  const r = await resolve(deal, path);
  if (!r) return {};
  const { D, city, bhk, here } = r;
  const priced = here.map((p) => p.price).filter((n) => n > 0);
  const from = priced.length ? ` from ${shortInr(Math.min(...priced))}${deal === "rent" ? " a month" : ""}` : "";
  const name = nameOf(r);
  return pageMeta(dealHref(deal, city?.slug, bhk), {
    title: titleCase(name),
    description: here.length
      ? `${here.length} live ${here.length === 1 ? "listing" : "listings"}${from}: ${name.toLowerCase().replace(/ in .*/, "")} in ${city ? `${city.name}, ${city.state}` : "cities across India"}. See photos, price, size and approvals, then contact the owner, agent or builder.`
      : `${name}. ${D.lead}`,
    noindex: Boolean((city || bhk) && !here.length),
  });
}

export default async function DealPage({ deal = "", path = [] }) {
  const r = await resolve(deal, path);
  if (!r) notFound();
  const { D, city, bhk, all, deals, list } = r;
  // A city in the address wins. Without one, the visitor's own city comes first.
  const mine = city || (await visitorCity());
  const { here, away } = nearFirst(list, mine);
  const name = nameOf(r);
  const where = city ? `in ${city.name}` : "in India";
  const h = name.lastIndexOf(" in ");
  const photo = city && (CITY_PHOTOS[city.slug] ? city.slug : "");
  const sizes = ["plots", "commercial", ""].includes(deal) ? [] : [...new Set(deals.filter((p) => !city || inCity(p, city)).map((p) => p.bhk).filter((n) => n > 0))].sort((a, b) => a - b);
  const counts = Object.values(deals.reduce((m, p) => { if (p.citySlug) (m[p.citySlug] ||= { slug: p.citySlug, name: p.city, n: 0 }).n++; return m; }, {})).sort((a, b) => b.n - a.n);
  const guide = city && GUIDES.find((g) => g.slug === city.slug);
  const pill = (on) => `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${on ? "bg-primary text-white shadow-md shadow-primary/25" : "bg-slate-100 text-body hover:bg-primary-light hover:text-primary"}`;
  const crumbs = [["Properties", "/properties"], ...(deal ? [[D.noun, dealHref(deal)]] : []), ...(city ? [[city.name, dealHref(deal, city.slug)]] : []), ...(bhk ? [[`${bhk} BHK`, dealHref(deal, city?.slug, bhk)]] : [])];
  const Grid = ({ items, eager }) => <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((p, i) => <ListingCard key={p.slug} p={p} eager={eager && i < 3} />)}</div>;
  const faqs = deal ? [...DEALS[deal].faqs(where), pageFaqs.properties[2], pageFaqs.properties[1]] : pageFaqs.properties;

  return (
    <>
      <JsonLd data={[breadcrumbLd(deal || city ? crumbs : crumbs.slice(0, 1)), itemListLd((city ? here : list).slice(0, 30).map((p) => [p.title, `/properties/${p.slug}`]))]} />
      <ToolHero
        crumb={crumbs[crumbs.length - 1][0]} parents={crumbs.slice(0, -1)} Icon={Building2} eyebrow={`${here.length} live ${mine ? `near ${mine.name}` : "across India"}`}
        before={name.slice(0, h)} highlight={name.slice(h + 1)} lead={D.lead}
        action={(
          <div className="space-y-4">
            <form action="/search" method="get" role="search" className="flex max-w-2xl items-center gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-black/20">
              {deal === "rent" && <input type="hidden" name="purpose" value="rent" />}
              {deal === "buy" && <input type="hidden" name="purpose" value="sale" />}
              {deal === "projects" && <input type="hidden" name="purpose" value="project" />}
              <Search className="ml-2 h-5 w-5 shrink-0 text-muted" />
              <input name="q" required aria-label="Search by area, city or budget" placeholder={city ? `Area in ${city.name}, budget…` : "City, area or budget"} className="min-w-0 flex-1 bg-transparent px-1 py-2.5 text-sm text-heading outline-none placeholder:text-slate-400" />
              <button type="submit" className="btn-shine shrink-0 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-hover">Search</button>
            </form>
            <div className="flex flex-wrap items-center gap-2">
              <CityButton dark />
              <Link href="/property-map" className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold ring-1 ring-white/25 hover:bg-white/25"><Map className="h-4 w-4" /> See on map</Link>
              <Link href="/search" className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold ring-1 ring-white/25 hover:bg-white/25"><Sparkles className="h-4 w-4" /> Search by voice</Link>
            </div>
          </div>
        )}
      >
        {photo ? (
          <figure className="overflow-hidden rounded-2xl"><img src={`/cities/${photo}.webp`} alt={`${city.name}, ${city.state}`} width="800" height="500" className="aspect-[16/10] w-full object-cover" /></figure>
        ) : (
          <ul className="grid grid-cols-2 gap-2.5">
            {DEAL_KEYS.map((k) => <li key={k}><Link href={dealHref(k, city?.slug)} className="flex h-full flex-col rounded-2xl bg-white/15 p-4 ring-1 ring-white/15 transition hover:bg-white/25"><span className="text-2xl font-extrabold text-white">{all.filter((p) => DEALS[k].match(p) && (!city || inCity(p, city))).length}</span><span className="text-sm font-semibold text-white/85">{DEALS[k].label}</span></Link></li>)}
          </ul>
        )}
      </ToolHero>

      {/* Stays under the header while scrolling. */}
      <div className="sticky top-[60px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur lg:top-[72px]">
        <nav className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8" aria-label="Kind of property">
          <Link href="/properties" className={pill(!deal)} aria-current={!deal ? "page" : undefined}>All</Link>
          {DEAL_KEYS.map((k) => <Link key={k} href={dealHref(k, city?.slug)} className={pill(k === deal)} aria-current={k === deal ? "page" : undefined}>{DEALS[k].label}</Link>)}
          {sizes.length > 1 && <span className="mx-1 w-px shrink-0 bg-slate-200" aria-hidden="true" />}
          {sizes.length > 1 && sizes.map((n) => <Link key={n} href={dealHref(deal, city?.slug, String(n) === bhk ? "" : n)} className={pill(String(n) === bhk)}><BedDouble className="mr-1 inline h-4 w-4" />{n} BHK</Link>)}
        </nav>
      </div>

      <section className="bg-slate-50/70 py-10 md:py-14">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {here.length > 0 && (
            <div>
              <h2 className="mb-5 text-xl font-extrabold text-heading sm:text-2xl">{here.length} {here.length === 1 ? "property" : "properties"} {mine ? `in and around ${mine.name}` : "across India"}</h2>
              <Grid items={here} eager />
            </div>
          )}
          {!here.length && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <MapPin className="mx-auto h-10 w-10 text-primary/40" />
              <h2 className="mt-3 text-lg font-extrabold text-heading">No live listing {mine ? `in ${mine.name}` : "here"} yet</h2>
              <p className="mx-auto mt-1 max-w-lg text-sm text-body">Get an alert when one is listed, or be the first to post here for free.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link href={`/search?${new URLSearchParams({ q: `${bhk ? `${bhk} BHK ` : ""}${deal === "rent" ? "rent " : ""}${mine?.name || ""}`.trim() || "homes" })}`} className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white">Get an alert</Link>
                <Link href="/post-property" className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-heading hover:border-primary">Post property free</Link>
              </div>
            </div>
          )}
          {away.length > 0 && (
            <div>
              <h2 className="mb-1 text-xl font-extrabold text-heading sm:text-2xl">{here.length ? "In other cities" : `Nearest to ${mine.name}`}</h2>
              <p className="mb-5 text-sm text-muted">Nearest first. Distance is in a straight line.</p>
              <Grid items={away.slice(0, city ? 9 : 60)} />
            </div>
          )}

          <div className="rounded-3xl border border-slate-100 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-extrabold tracking-tight text-heading">{deal ? `Before you choose ${name.toLowerCase().replace(/ in .*/, "")} ${where}` : "How to use these listings"}</h2>
            <p className="mt-3 text-sm leading-7 text-body">{D.about || "Pick buy, rent, new projects, commercial or plots above, then choose your city. Every listing shows real photos, the price, size, area and who posted it, so you can compare and contact the lister directly."}{guide ? ` ${guide.description}` : ""}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              {counts.filter((c) => c.slug !== city?.slug).slice(0, 12).map((c) => <Link key={c.slug} href={dealHref(deal || "buy", c.slug)} className="rounded-full bg-slate-100 px-3 py-1.5 text-body hover:bg-primary-light hover:text-primary">{D.noun} in {c.name} ({c.n})</Link>)}
              {deal && city?.near?.slice(0, 6).filter((c) => !counts.some((x) => x.slug === c.slug)).map((c) => <Link key={c.slug} href={dealHref(deal, c.slug)} className="rounded-full bg-slate-100 px-3 py-1.5 text-body hover:bg-primary-light hover:text-primary">{c.name}</Link>)}
              {guide && <Link href={`/cities/${guide.slug}`} className="inline-flex items-center gap-1 rounded-full bg-primary-light px-3 py-1.5 text-primary">{guide.name} city guide <ArrowRight className="h-3 w-3" /></Link>}
              <Link href="/localities" className="rounded-full bg-slate-100 px-3 py-1.5 text-body hover:bg-primary-light hover:text-primary">Locality reports</Link>
              <Link href="/document-check" className="rounded-full bg-slate-100 px-3 py-1.5 text-body hover:bg-primary-light hover:text-primary">Check property papers</Link>
            </div>
          </div>
        </div>
      </section>
      <RelatedContent showListings={false} blog={D.blog} />
      <FaqWithGuide faqs={faqs} />
    </>
  );
}
