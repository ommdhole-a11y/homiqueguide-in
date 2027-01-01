import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { smartGet } from "@/lib/smart";
import ListerPage from "@/components/property/ListerPage";

export const dynamic = "force-dynamic";
const ROLE = { owner: "Property owner", agent: "Property broker", builder: "Builder and developer" };
const load = cache(async (id) => (/^[\w-]{1,40}$/.test(id) ? (await smartGet(`/listed-by/${id}`))?.data : null) || null);

// For people who scan a card, not for search engines: the same homes are
// already on the property and city pages.
export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const d = await load(params.id);
  return d?.name ? pageMeta(`/listed-by/${params.id}`, { title: `All properties by ${d.name}`, description: `See every live property by ${d.name} on HomiqueGuide, with photos, prices and details.`, noindex: true }) : { robots: { index: false } };
}

// Opened by the QR card of any listing: everything that lister has live.
export default async function ListedByPage({ params: paramsPromise, searchParams: searchParamsPromise }) {
  const params = await paramsPromise;
  const searchParams = await searchParamsPromise;
  const d = await load(params.id);
  if (!d) notFound();
  // Builders and brokers with their own page.
  if (d.path) redirect(`${d.path}${searchParams?.utm_source === "qr" ? "?utm_source=qr" : ""}`);
  return <ListerPage {...d} role={ROLE[d.role] || "On HomiqueGuide"} qr={d.listings[0] && { type: "properties", slug: d.listings[0].slug }} />;
}
