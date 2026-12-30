import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { assetUrl, imageSmall, imageSrcSet } from "@/lib/api";
import { formatNumber } from "@/lib/utils";
import { STATUS, builderMeta, builderViewport, loadBuilder, placeOf, possessionOf, priceOf } from "@/lib/builders";
import BuilderFrame, { Box, H2, link, solid } from "@/components/builders/BuilderFrame";
import BuilderContact from "@/components/builders/BuilderContact";

export const dynamic = "force-dynamic";
const load = async ({ slug, project }) => { const b = await loadBuilder(slug); const p = b?.projects.find((x) => x.slug === project); return p ? { b, p } : null; };

// Same project as /properties/<slug>, which stays the address for search engines.
export async function generateMetadata({ params }) {
  const d = await load(params);
  return d ? builderMeta(d.b, `/properties/${d.p.slug}`, { title: `${d.p.title} | ${d.b.name}`, description: String(d.p.description || d.p.title).replace(/\s+/g, " ").slice(0, 155), image: assetUrl(d.p.coverUrl) }) : {};
}

const Photo = ({ m, first, className = "" }) => (
  <a href={assetUrl(m.url)} target="_blank" rel="noopener noreferrer" className={`relative block overflow-hidden rounded-xl bg-[var(--b-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--b-strong)] ${className}`}>
    <img src={imageSmall(m.url)} srcSet={imageSrcSet(m.url)} sizes={first ? "(min-width:1024px) 760px, 100vw" : "(min-width:1024px) 370px, 50vw"} width="960" height="600" {...(first ? { fetchPriority: "high" } : { loading: "lazy" })} alt={m.alt || "Photo of the project"} className="absolute inset-0 h-full w-full object-cover" />
  </a>
);

export const generateViewport = async ({ params }) => builderViewport(await loadBuilder(params.slug));

export default async function BuilderProjectPage({ params }) {
  const d = await load(params);
  if (!d) notFound();
  const { b, p } = d;
  const photos = p.images?.length ? p.images : p.coverUrl ? [{ url: p.coverUrl, alt: p.coverAlt }] : [];
  const unit = !p.areaUnit || p.areaUnit === "sqft" ? "sq ft" : p.areaUnit;
  const facts = [
    ["Status", STATUS[p.projectStatus]], ["Possession", p.projectStatus === "ready" ? "" : possessionOf(p)], ["Homes", p.configurations?.join(", ") || p.type],
    ["Area", p.area && `${formatNumber(p.area)}${p.areaMax > p.area ? ` to ${formatNumber(p.areaMax)}` : ""} ${unit}`], ["Towers", p.totalTowers], ["Total Homes", p.totalUnits && formatNumber(p.totalUnits)], ["RERA Number", p.reraNumber],
  ].filter((f) => f[1]);
  return (
    <BuilderFrame b={b} project={p.title}>
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <Link href={`/builders/${b.slug}#projects`} className={`${link} inline-flex min-h-11 items-center gap-2`}><ArrowLeft aria-hidden="true" className="h-4 w-4" /> All Projects</Link>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div className="min-w-0 max-w-3xl"><h1 className="text-balance break-words text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">{p.title}</h1><p className="mt-2 text-lg">{placeOf(p)}</p></div>
          <p className="text-2xl font-extrabold tabular-nums text-slate-900 sm:text-3xl">{priceOf(p)}</p>
        </div>
        {photos.length > 0 && <div className={`mt-7 grid gap-3 ${photos.length > 2 ? "grid-cols-2 lg:grid-cols-[2fr_1fr] lg:grid-rows-2" : ""}`}>{photos.slice(0, photos.length > 2 ? 3 : 1).map((m, i) => <Photo key={m.url} m={m} first={!i} className={i ? "aspect-[4/3] lg:aspect-auto" : photos.length > 2 ? "col-span-2 aspect-[16/10] lg:col-span-1 lg:row-span-2" : "aspect-[16/10] max-h-[560px]"} />)}</div>}
        {photos.length > 3 && <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">{photos.slice(3, 11).map((m) => <li key={m.url}><Photo m={m} className="aspect-[4/3]" /></li>)}</ul>}
      </div>
      <Box>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <H2>About the Project</H2>
            <p className="mt-5 max-w-[68ch] whitespace-pre-line break-words text-pretty text-[17px] leading-8">{p.description || `Ask ${b.name} for the details of this project.`}</p>
            {p.amenities?.length > 0 && <><h3 className="mt-10 text-xl font-extrabold text-slate-900">Amenities</h3><ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3">{p.amenities.map((a) => <li key={a} className="flex min-w-0 gap-2"><Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[var(--b-strong)]" />{a}</li>)}</ul></>}
            {p.floorPlans?.length > 0 && <><h3 className="mt-10 text-xl font-extrabold text-slate-900">Floor Plans</h3><ul className="mt-4 grid gap-4 sm:grid-cols-2">{p.floorPlans.map((m) => <li key={m.url}><Photo m={m} className="aspect-[4/3] border border-slate-200" />{m.caption && <p className="mt-2 text-sm">{m.caption}</p>}</li>)}</ul></>}
          </div>
          <aside aria-label="Key facts" className="self-start rounded-xl border border-slate-200 p-6 lg:sticky lg:top-24">
            <h2 className="text-lg font-extrabold text-slate-900">Key Facts</h2>
            <dl className="mt-3 divide-y divide-slate-200">{facts.map(([t, v]) => <div key={t} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 py-3 text-[15px]"><dt className="text-slate-600">{t}</dt><dd className="break-words font-semibold tabular-nums text-slate-900">{v}</dd></div>)}</dl>
            <a href="#contact" className={`${solid} mt-4 w-full`}>Send an Enquiry</a>
          </aside>
        </div>
      </Box>
      <BuilderContact b={b} project={p} />
    </BuilderFrame>
  );
}
