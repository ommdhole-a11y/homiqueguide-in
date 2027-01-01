import { notFound, permanentRedirect } from "next/navigation";
import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import { smartGet } from "@/lib/smart";
import ListerPage from "@/components/property/ListerPage";
import PackageForm from "@/components/packages/PackageForm";

export const dynamic = "force-dynamic";
const load = async (slug) => (/^[a-z0-9-]{3,50}$/.test(slug) ? (await smartGet(`/dealers/${slug}`))?.data : null);
export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const d = await load(params.slug);
  // A page with only one or two homes says little, so search engines skip it.
  return d ? pageMeta(`/dealers/${d.slug}`, { title: `${d.name}: Properties${d.city ? ` in ${d.city}` : ""}`, description: `See ${d.listings.length} live ${d.listings.length === 1 ? "listing" : "listings"} by ${d.name}${d.city ? ` in ${d.city}` : ""} on HomiqueGuide, with photos, prices and details, and send an enquiry.`, noindex: d.listings.length < 3 }) : {};
}
// The broker's own page, part of the broker packages.
export default async function DealerPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const d = await load(params.slug);
  if (!d) notFound();
  // An address used before, for example on a printed QR card.
  if (d.slug !== params.slug) permanentRedirect(`/dealers/${d.slug}`);
  return (
    <>
      <JsonLd data={[breadcrumbLd([[d.name, `/dealers/${d.slug}`]]), itemListLd(d.listings.map((p) => [p.title, `/properties/${p.slug}`]))]} />
      <ListerPage name={d.name} role="Property broker" person={d.person} city={d.city} photoUrl={d.photoUrl} verified={d.verified} listings={d.listings} qr={{ type: "dealers", slug: d.slug }} enquiry={<PackageForm dealer={d.slug} submitLabel="Send enquiry" />} />
    </>
  );
}
