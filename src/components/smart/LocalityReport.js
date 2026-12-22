import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import { smartGet } from "@/lib/smart";
import { shortInr } from "@/lib/utils";
import ToolHero from "@/components/smart/ToolHero";
import ListingCard from "@/components/property/ListingCard";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { localityFaqs } from "@/data/pageFaqs";

const load = ({ city, locality, combo = "" }) => smartGet(`/localities/${encodeURIComponent(city)}/${encodeURIComponent(locality)}${combo ? `?combo=${encodeURIComponent(combo)}` : ""}`);
const pathOf = (p) => `/localities/${p.city}/${p.locality}${p.combo ? `/${p.combo}` : ""}`;
const comboText = (c) => (c || "").replace(/^(\d+)-bhk-for-(\w+)$/, "$1 BHK flats for $2");
const NEAR = { metro: "Stations", school: "Schools", hospital: "Hospitals and clinics", park: "Parks", market: "Markets", bank: "Banks" };

// Fewer than five live homes: the page works but is kept out of Google.
export async function localityMeta({ params }) {
  const d = (await load(params))?.data;
  if (!d) return {};
  const place = `${d.locality}, ${d.city}`;
  const what = params.combo ? `${comboText(params.combo)} in ${place}` : `${place}: Homes, Prices and Rent`;
  return pageMeta(pathOf(params), {
    title: what,
    description: params.combo ? `${d.listings} live ${comboText(params.combo)} in ${place}, with photos, price, trust score and direct contact.` : `${d.listings} live homes in ${place}: ${d.sale.count} for sale and ${d.rent.count} for rent. See median rates from live listings and every home with photos and a trust score.`,
    noindex: !d.index,
  });
}

export default async function LocalityReport({ params }) {
  const d = (await load(params))?.data;
  if (!d) notFound();
  const place = `${d.locality}, ${d.city}`;
  const home = `/localities/${d.citySlug}/${d.slug}`;
  const stats = [["Live homes", d.listings], ["For sale", d.sale.count], ["For rent", d.rent.count], ["Median sale rate", d.sale.medianSqft ? `${shortInr(d.sale.medianSqft)} / sq ft` : "Needs 5 homes"], ["Median rent", d.rent.medianPrice ? `${shortInr(d.rent.medianPrice)} / month` : "Needs 5 homes"]];
  const near = d.amenities ? Object.entries(NEAR).filter(([k]) => d.amenities[k]?.length) : [];
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Localities", "/localities"], [place, home], ...(params.combo ? [[comboText(params.combo), pathOf(params)]] : [])]), itemListLd(d.properties.map((p) => [p.title, `/properties/${p.slug}`]))]} />
      <ToolHero crumb={params.combo ? comboText(params.combo) : d.locality} parents={[["Localities", "/localities"], ...(params.combo ? [[d.locality, home]] : [])]} Icon={MapPin} eyebrow={d.city} before={params.combo ? comboText(params.combo) : "Living in"} highlight={params.combo ? `in ${d.locality}` : d.locality} lead={`${d.listings} live ${d.listings === 1 ? "home" : "homes"} in ${place}. Rates below come only from live listings, so they are asking prices.`} action={<a href="#homes" className="btn-shine inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary">See the homes</a>}>
        <dl className="space-y-2">{stats.map(([k, v]) => <div key={k} className="flex justify-between gap-4 rounded-xl bg-white/15 px-4 py-3 text-sm ring-1 ring-white/15"><dt className="text-white/80">{k}</dt><dd className="font-bold text-white">{v}</dd></div>)}</dl>
      </ToolHero>
      <section className="bg-slate-50/70 py-12"><div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        {d.summary && <div className="rounded-3xl bg-white p-6 shadow-sm"><h2 className="text-xl font-extrabold text-heading">About {d.locality}</h2><p className="mt-3 text-sm leading-7 text-body">{d.summary}</p><p className="mt-2 text-xs text-muted">Written by AI from the numbers on this page.</p></div>}
        {d.combos.length > 0 && <nav aria-label="Homes by size" className="flex flex-wrap gap-2">{params.combo && <Link href={home} className="rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-slate-200">All homes</Link>}{d.combos.map((c) => <Link key={c.slug} href={`${home}/${c.slug}`} aria-current={c.slug === params.combo ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm font-semibold ring-1 ${c.slug === params.combo ? "bg-primary text-white ring-primary" : "bg-white ring-slate-200 hover:ring-primary/50"}`}>{c.label} ({c.listings})</Link>)}</nav>}
        <div id="homes" className="scroll-mt-24"><h2 className="text-2xl font-extrabold text-heading">Live homes in {d.locality}</h2><div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{d.properties.map((p) => <ListingCard key={p.slug} p={p} />)}</div></div>
        {near.length > 0 && <div><h2 className="text-2xl font-extrabold text-heading">What is nearby</h2><p className="mt-1 text-sm text-muted">Within about 2 km, straight-line distance.</p><div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{near.map(([k, label]) => <div key={k} className="rounded-2xl bg-white p-5 shadow-sm"><h3 className="font-bold text-heading">{label}</h3><ul className="mt-2 space-y-1.5 text-sm">{d.amenities[k].slice(0, 5).map((x) => <li key={x.name} className="flex justify-between gap-3"><span>{x.name}</span><span className="shrink-0 text-muted">{x.km} km</span></li>)}</ul></div>)}</div><p className="mt-3 text-xs text-muted">Places: © <a className="underline" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>. The list may be incomplete.</p></div>}
      </div></section>
      <RelatedContent blog={["buying", "renting"]} />
      <FaqWithGuide faqs={localityFaqs({ place, d })} />
    </>
  );
}
