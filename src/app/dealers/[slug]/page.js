import { notFound } from "next/navigation";
import { BadgeCheck, Building2 } from "lucide-react";
import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import { assetUrl } from "@/lib/api";
import { smartGet } from "@/lib/smart";
import ToolHero from "@/components/smart/ToolHero";
import ListingCard from "@/components/property/ListingCard";
import PackageForm from "@/components/packages/PackageForm";
import { Heading, Wrap, glassBtn, whiteBtn } from "@/components/packages/Sections";

export const dynamic = "force-dynamic";
const load = async (slug) => (/^[a-z0-9-]{3,50}$/.test(slug) ? (await smartGet(`/dealers/${slug}`))?.data : null);
export async function generateMetadata({ params }) {
  const d = await load(params.slug);
  // A page with only one or two homes says little, so search engines skip it.
  return d ? pageMeta(`/dealers/${d.slug}`, { title: `${d.name}: Properties${d.city ? ` in ${d.city}` : ""}`, description: `See ${d.listings.length} live ${d.listings.length === 1 ? "listing" : "listings"} by ${d.name}${d.city ? ` in ${d.city}` : ""} on HomiqueGuide, with photos, prices and details, and send an enquiry.`, noindex: d.listings.length < 3 }) : {};
}
// The broker's own page, part of the broker packages.
export default async function DealerPage({ params }) {
  const d = await load(params.slug);
  if (!d) notFound();
  return (
    <>
      <JsonLd data={[breadcrumbLd([[d.name, `/dealers/${d.slug}`]]), itemListLd(d.listings.map((p) => [p.title, `/properties/${p.slug}`]))]} />
      <ToolHero bare crumb={d.name} Icon={d.verified ? BadgeCheck : Building2} eyebrow={d.verified ? "Verified on HomiqueGuide" : "On HomiqueGuide"} before={d.name} highlight={d.city ? `in ${d.city}` : "Property listings"} lead={`${d.person ? `${d.person}. ` : ""}${d.listings.length} live ${d.listings.length === 1 ? "listing" : "listings"} with photos and prices. Send an enquiry and get a reply directly.`} action={<div className="flex flex-wrap gap-3"><a href="#enquiry" className={whiteBtn}>Send an enquiry</a><a href="#listings" className={glassBtn}>See listings</a></div>}>
        <div className="mx-auto flex h-52 w-52 items-center justify-center overflow-hidden rounded-[2rem] bg-white/15 ring-1 ring-white/25">{d.photoUrl ? <img src={assetUrl(d.photoUrl)} alt={d.name} className="h-full w-full object-cover" /> : <span className="text-7xl font-extrabold text-white">{d.name[0]}</span>}</div>
      </ToolHero>
      <Wrap id="listings"><Heading title="Live listings" />{d.listings.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{d.listings.map((p) => <ListingCard key={p.id} p={p} />)}</div> : <p className="mt-6 rounded-3xl bg-slate-50 p-10 text-center">No live listing right now. Send an enquiry with what you need.</p>}</Wrap>
      <Wrap id="enquiry" className="bg-slate-50"><div className="mx-auto max-w-3xl rounded-3xl bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8"><h2 className="text-2xl font-extrabold text-heading">Send an enquiry to {d.name}</h2><p className="mb-6 mt-1 text-sm text-body">Tell them the area, budget and type you want.</p><PackageForm dealer={d.slug} submitLabel="Send enquiry" /></div></Wrap>
    </>
  );
}
