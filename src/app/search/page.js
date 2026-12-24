import Link from "next/link";
import { Building2, Sparkles } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { smartGet } from "@/lib/smart";
import { shortInr } from "@/lib/utils";
import { ReelHero, heroCard, heroSrc } from "@/components/hero/Hero";
import SearchBox from "@/components/smart/SearchBox";
import SaveSearch from "@/components/smart/SaveSearch";
import ListingCard from "@/components/property/ListingCard";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const dynamic = "force-dynamic";
const KEYS = ["q", "city", "purpose", "category", "bhk", "minPrice", "maxPrice", "minTrust", "sort"];
const pick = (sp) => Object.fromEntries(KEYS.map((k) => [k, typeof sp[k] === "string" ? sp[k].slice(0, 300) : ""]).filter(([, v]) => v));
const RELAXED = { locality: "outside that locality", maxPrice: "slightly above your budget", bhk: "with a different BHK", type: "of a different type", furnishing: "with different furnishing" };

// The plain page is indexed; every search result page is not.
export function generateMetadata({ searchParams = {} }) {
  return pageMeta("/search", {
    title: "Smart Property Search in English, Hinglish or by Voice",
    description: "Type or say what you want, like “Pune 2BHK rent under 20,000”. HomiqueGuide finds live homes that match your city, budget and BHK.",
    noindex: Object.keys(pick(searchParams)).length > 0,
  });
}

export default async function SearchPage({ searchParams = {} }) {
  const sp = pick(searchParams);
  const active = Object.keys(sp).length > 0;
  const res = active ? await smartGet(`/search?${new URLSearchParams(sp)}`, 0) : null;
  const f = res?.filters || {};
  const url = (over) => `/search?${new URLSearchParams(Object.entries({ ...sp, ...over }).filter(([, v]) => v))}`;
  const chips = [f.locality, f.city, f.purpose && { sale: "To buy", rent: "To rent", project: "New projects" }[f.purpose], f.bhk != null && `${f.bhk} BHK`, f.type, f.furnishing, f.minPrice && `From ${shortInr(f.minPrice)}`, f.maxPrice && `Up to ${shortInr(f.maxPrice)}`, ...(f.features || []).map((x) => `Near or with ${x}`)].filter(Boolean);
  const pill = (on) => `rounded-full px-4 py-2 text-sm font-semibold transition ${on ? "bg-primary text-white" : "bg-slate-100 text-body hover:bg-primary-light hover:text-primary"}`;
  const examples = ["Pune mein 2BHK rent 25k tak", "Mumbai 3BHK under 1.5 crore", "Nagpur plot 40 lakh tak", "Furnished flat in Thane for rent"];
  return (
    <>
      <JsonLd data={breadcrumbLd([["Smart search", "/search"]])} />
      <ReelHero artOnPhone={!sp.q} crumb="Smart search" Icon={Sparkles} eyebrow="Understands English, Hinglish and Hindi speech" before="Say it your way." highlight="Find your home." lead="Write one simple line with your city, budget and BHK, or tap the mic and speak. No long filter form." left={["loft", "towns", "villa", "plots"].map(heroSrc)} right={["skyline", "cream", "office", "white"].map(heroSrc)} action={<SearchBox defaultValue={sp.q || ""} />}>
        <p className="text-sm font-bold text-heading">Try one of these</p>
        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">{examples.map((e) => <li key={e}><Link href={`/search?q=${encodeURIComponent(e)}`} className={`block h-full text-sm font-semibold text-body transition hover:text-primary hover:ring-primary/40 ${heroCard}`}>“{e}”</Link></li>)}</ul>
      </ReelHero>
      {active && (
        <section id="results" className="scroll-mt-16 bg-slate-50/70 py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {!res ? <p role="alert" className="rounded-2xl bg-white p-8 text-center text-body">Search is not available right now. <Link className="font-bold text-primary" href="/properties">See all properties</Link></p> : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-extrabold text-heading">{res.total} {res.total === 1 ? "home" : "homes"} found</h2>
                    {res.relaxed && res.total > 0 && <p className="mt-1 text-sm font-semibold text-amber-700">No exact match. These are {RELAXED[res.relaxed]}.</p>}
                    <p className="mt-2 flex flex-wrap gap-1.5">{chips.map((c) => <span key={c} className="rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary">{c}</span>)}</p>
                  </div>
                  <SaveSearch filters={f} />
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link href={url({ sort: sp.sort === "price" ? "" : "price" })} className={pill(sp.sort === "price")}>Lowest price first</Link>
                </div>
                {res.data.length ? <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{res.data.map((p) => <ListingCard key={p.slug} p={p} />)}</div> : (
                  <div className="mt-6 rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center"><Building2 className="mx-auto h-12 w-12 text-primary/30" /><p className="mt-3 font-semibold text-heading">No live home matches this yet.</p><p className="mt-1 text-sm text-muted">Tap “Alert me” and we will tell you when one is listed, or <Link href="/properties" className="font-bold text-primary">see all properties</Link>.</p></div>
                )}
              </>
            )}
          </div>
        </section>
      )}
      <RelatedContent blog={["buying", "renting"]} />
      <FaqWithGuide faqs={pageFaqs.search} />
    </>
  );
}
