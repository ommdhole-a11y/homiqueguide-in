import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Building2, Check, Home, KeyRound, LandPlot, Map, MapPin, Store } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import ToolHero from "@/components/smart/ToolHero";
import CityTile, { photoSlug } from "@/components/city/CityTile";
import ListingCard from "@/components/property/ListingCard";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import CtaBanner from "@/components/ui/CtaBanner";
import { cities, getCityBySlug } from "@/data/cities";
import { CITY_PHOTOS } from "@/data/cityPhotos";
import { cityFaqs } from "@/data/pageFaqs";
import { smartGet } from "@/lib/smart";
import { DEALS, DEAL_KEYS, dealHref } from "@/lib/deals";

export const revalidate = 600;
export const dynamicParams = false;
export async function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const city = getCityBySlug(params.slug);
  if (!city) return {};
  return pageMeta(`/cities/${params.slug}`, { title: city.metaTitle, description: city.metaDescription });
}
const ICON = { buy: Home, rent: KeyRound, projects: Building2, commercial: Store, plots: LandPlot };

export default async function CityDetailPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const city = getCityBySlug(params.slug);
  if (!city) notFound();
  const slug = photoSlug(city.slug);
  const photo = CITY_PHOTOS[slug];
  const near = (await smartGet(`/nearby?city=${slug}&limit=9`, 300))?.data?.items || [];
  const inside = near.filter((p) => (p.distanceKm ?? 0) <= 40);
  const homes = inside.length ? inside : near.slice(0, 6);
  const areas = ((await smartGet("/localities", 600))?.data || []).filter((l) => l.citySlug === slug);
  return (
    <>
      <JsonLd data={breadcrumbLd([["Cities", "/cities"], [city.name, `/cities/${params.slug}`]])} />
      <ToolHero crumb={city.name} parents={[["Cities", "/cities"]]} Icon={MapPin} eyebrow={city.state} before={city.name} highlight="property guide" lead={city.description} action={<div className="flex flex-wrap gap-3"><Link href={dealHref("buy", slug)} className="btn-shine inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary">Homes for sale</Link><Link href={dealHref("rent", slug)} className="inline-flex rounded-xl bg-white/15 px-5 py-3 text-sm font-bold ring-1 ring-white/30 hover:bg-white/25">Homes for rent</Link></div>}>
        {photo ? <figure className="overflow-hidden rounded-2xl"><img src={`/cities/${slug}.webp`} alt={`${photo.what}, ${city.name}`} className="aspect-[4/3] w-full object-cover" fetchPriority="high" /><figcaption className="bg-black/40 px-3 py-2 text-xs text-white/85">{photo.what}. Photo: {photo.artist}, {photo.license}. <Link href="/sitemap#credits" className="underline">Credits</Link></figcaption></figure> : null}
      </ToolHero>
      <section className="py-12 md:py-16"><div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div><h2 className="text-2xl font-extrabold tracking-tight text-heading">What are you looking for in {city.name}?</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{DEAL_KEYS.map((k) => { const Icon = ICON[k] || Home; return <li key={k}><Link href={dealHref(k, slug)} className="group flex h-full flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white"><Icon className="h-5 w-5" /></span><span className="text-sm font-bold text-heading group-hover:text-primary">{DEALS[k].noun}</span></Link></li>; })}</ul>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8"><h2 className="text-xl font-extrabold text-heading">Market highlights</h2><ul className="mt-4 space-y-3">{city.highlights.map((h) => <li key={h} className="flex items-start gap-3 text-body"><Check className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />{h}</li>)}</ul></div>
          <div className="rounded-3xl bg-gradient-to-br from-brand-deep to-primary p-6 text-white shadow-xl shadow-primary/20 sm:p-8"><p className="text-sm text-white/80">Indicative average price</p><p className="mt-1 text-3xl font-extrabold">{city.avgPrice}</p><p className="mt-2 text-xs leading-5 text-white/75">A rough guide only. Prices change with the locality, project and floor.</p><Link href="/property-map" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-bold ring-1 ring-white/25 hover:bg-white/25"><Map className="h-4 w-4" /> See homes on the map</Link></div>
        </div>
        {homes.length > 0 && <div><div className="mb-5 flex flex-wrap items-end justify-between gap-3"><h2 className="text-2xl font-extrabold tracking-tight text-heading">{inside.length ? `Live homes in and around ${city.name}` : `Live homes closest to ${city.name}`}</h2><Link href="/properties" className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">All properties <ArrowRight className="h-4 w-4" /></Link></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{homes.map((p) => <ListingCard key={p.slug} p={p} />)}</div></div>}
        {areas.length > 0 && <div><h2 className="text-xl font-extrabold text-heading">Locality reports in {city.name}</h2><ul className="mt-4 flex flex-wrap gap-2">{areas.map((a) => <li key={a.slug}><Link href={`/localities/${a.citySlug}/${a.slug}`} className="inline-flex rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-body hover:bg-primary-light hover:text-primary">{a.locality}</Link></li>)}</ul></div>}
        <div><h2 className="mb-5 text-2xl font-extrabold tracking-tight text-heading">Other city guides</h2><div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">{cities.filter((c) => c.slug !== city.slug).map((c) => <CityTile key={c.slug} slug={c.slug} name={c.name} state={c.state} small />)}</div></div>
      </div></section>
      <RelatedContent blog={["buying", "renting"]} showListings={false} />
      <FaqWithGuide faqs={cityFaqs(city)} />
      <CtaBanner />
    </>
  );
}
