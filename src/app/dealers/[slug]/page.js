import { notFound, permanentRedirect } from "next/navigation";
import { BadgeCheck, Building2 } from "lucide-react";
import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import { assetUrl } from "@/lib/api";
import { smartGet } from "@/lib/smart";
import PageQr from "@/components/property/PageQr";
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
  // An address used before, for example on a printed QR card.
  if (d.slug !== params.slug) permanentRedirect(`/dealers/${d.slug}`);
  return (
    <>
      <JsonLd data={[breadcrumbLd([[d.name, `/dealers/${d.slug}`]]), itemListLd(d.listings.map((p) => [p.title, `/properties/${p.slug}`]))]} />
      <ToolHero bare crumb={d.name} Icon={d.verified ? BadgeCheck : Building2} eyebrow={d.verified ? "Verified on HomiqueGuide" : "On HomiqueGuide"} before={d.name} highlight={d.city ? `in ${d.city}` : "Property listings"} lead={`${d.person ? `${d.person}. ` : ""}${d.listings.length} live ${d.listings.length === 1 ? "listing" : "listings"} with photos and prices. Send an enquiry and get a reply directly.`} action={<div className="flex flex-wrap gap-3"><a href="#enquiry" className={whiteBtn}>Send an enquiry</a><a href="#listings" className={glassBtn}>See listings</a></div>}>
        <div className="mx-auto w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl shadow-black/20">
          <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-3xl bg-primary-light">{d.photoUrl ? <img src={assetUrl(d.photoUrl)} alt={d.name} width="112" height="112" className="h-full w-full object-contain" /> : <span className="text-5xl font-extrabold text-primary">{d.name[0]}</span>}</div>
          <p className="mt-3 break-words text-lg font-extrabold text-heading">{d.name}</p>
          <PageQr type="dealers" slug={d.slug} name={d.name} text="All listings, prices and photos on your phone." className="mt-5 border-t border-slate-100 pt-5" />
        </div>
      </ToolHero>
      <Wrap id="listings"><Heading title="Live listings" />{d.listings.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{d.listings.map((p) => <ListingCard key={p.id} p={p} />)}</div> : <p className="mt-6 rounded-3xl bg-slate-50 p-10 text-center">No live listing right now. Send an enquiry with what you need.</p>}</Wrap>
      <Wrap id="enquiry" className="bg-slate-50"><div className="mx-auto max-w-3xl rounded-3xl bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8"><h2 className="text-2xl font-extrabold text-heading">Send an enquiry to {d.name}</h2><p className="mb-6 mt-1 text-sm text-body">Tell them the area, budget and type you want.</p><PackageForm dealer={d.slug} submitLabel="Send enquiry" /></div></Wrap>
    </>
  );
}
