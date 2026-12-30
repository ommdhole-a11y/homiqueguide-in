import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Building2, Check } from "lucide-react";
import { JsonLd, absUrl, itemListLd } from "@/lib/seo";
import { assetUrl, imageSmall, imageSrcSet } from "@/lib/api";
import { STATUS, builderMeta, builderViewport, loadBuilder, placeOf, possessionOf, priceOf } from "@/lib/builders";
import BuilderFrame, { Box, H2, solid } from "@/components/builders/BuilderFrame";
import BuilderContact from "@/components/builders/BuilderContact";

export const dynamic = "force-dynamic";
const citiesOf = (b) => [...new Set(b.projects.map((p) => p.city).filter(Boolean))];

export async function generateMetadata({ params }) {
  const b = await loadBuilder(params.slug);
  if (!b) return {};
  const where = citiesOf(b).slice(0, 2).join(" and ") || b.city;
  return builderMeta(b, `/builders/${b.slug}`, {
    title: `${b.name}: Projects${where ? ` in ${where}` : ""}, Prices and Contact`,
    description: `${b.tagline ? `${b.tagline.replace(/[.\s]+$/, "")}. ` : ""}See ${b.projects.length} ${b.projects.length === 1 ? "project" : "projects"} by ${b.name}${where ? ` in ${where}` : ""} with prices, RERA numbers and photos, and contact the builder.`,
    image: assetUrl(b.coverUrl || b.projects[0]?.coverUrl || ""),
    noindex: !b.projects.length, // nothing to read yet
  });
}

export const generateViewport = async ({ params }) => builderViewport(await loadBuilder(params.slug));

function Project({ b, p, wide }) {
  const when = possessionOf(p);
  const facts = [["Homes", p.configurations?.join(", ") || p.type], ["Possession", p.projectStatus === "ready" ? "" : when], ["RERA", p.reraNumber]].filter((x) => x[1]);
  return (
    <li className={wide ? "md:col-span-2" : ""}>
      <Link href={`/builders/${b.slug}/${p.slug}`} className={`group block h-full overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-xl hover:shadow-slate-900/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--b-strong)] ${wide ? "md:grid md:grid-cols-[1.35fr_1fr]" : ""}`}>
        <div className={`relative overflow-hidden bg-[var(--b-soft)] ${wide ? "aspect-[16/10] md:aspect-auto md:min-h-[360px]" : "aspect-[16/10]"}`}>
          {p.coverUrl ? <img src={imageSmall(p.coverUrl)} srcSet={imageSrcSet(p.coverUrl)} sizes={wide ? "(min-width:768px) 640px, 100vw" : "(min-width:768px) 560px, 100vw"} width="640" height="400" loading="lazy" alt={p.coverAlt || p.title} className="absolute inset-0 h-full w-full object-cover" /> : <Building2 aria-hidden="true" className="absolute inset-0 m-auto h-16 w-16 text-[var(--b-line)]" />}
        </div>
        <div className="flex flex-col p-5 sm:p-7">
          {STATUS[p.projectStatus] && <p className="text-sm font-bold text-[var(--b-strong)]">{STATUS[p.projectStatus]}</p>}
          <h3 className="mt-1 text-balance break-words text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl">{p.title}</h3>
          <p className="mt-1">{placeOf(p)}</p>
          <p className="mt-4 text-xl font-extrabold tabular-nums text-slate-900">{priceOf(p)}</p>
          {facts.length > 0 && <dl className="mt-4 space-y-1.5 text-[15px]">{facts.map(([t, v]) => <div key={t} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-2"><dt className="text-slate-600">{t}</dt><dd className="break-words font-semibold text-slate-900">{v}</dd></div>)}</dl>}
          <span className="mt-6 inline-flex items-center gap-2 font-bold text-[var(--b-strong)]">View Project <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></span>
        </div>
      </Link>
    </li>
  );
}

export default async function BuilderPage({ params, searchParams }) {
  const b = await loadBuilder(params.slug);
  if (!b) notFound();
  const cover = b.coverUrl || b.projects.find((p) => p.coverUrl)?.coverUrl;
  const cities = citiesOf(b);
  const kinds = Object.keys(STATUS).filter((k) => b.projects.some((p) => p.projectStatus === k));
  const status = kinds.includes(searchParams?.status) ? searchParams.status : "";
  const shown = status ? b.projects.filter((p) => p.projectStatus === status) : b.projects;
  const facts = [
    ["Projects on This Page", b.projects.length || ""],
    [cities.length > 1 ? "Cities" : "City", cities.join(", ") || b.city],
    ["Building Since", b.since],
    ["Completed", b.delivered],
    ["RERA Registration", b.reraNumber],
  ].filter((f) => f[1]);
  return (
    <BuilderFrame b={b}>
      <JsonLd data={[
        { "@type": "Organization", name: b.name, url: b.website || absUrl(`/builders/${b.slug}`), telephone: b.phone, ...(b.logoUrl ? { logo: absUrl(assetUrl(b.logoUrl)) } : {}), ...(b.email ? { email: b.email } : {}), ...(b.address ? { address: b.address } : {}), ...(b.since ? { foundingDate: String(b.since) } : {}) },
        ...(b.projects.length ? [itemListLd(b.projects.map((p) => [p.title, `/properties/${p.slug}`]))] : []),
      ]} />
      <section className="bg-[var(--b)] text-[var(--b-ink)] md:relative">
        <div className={`mx-auto flex max-w-6xl flex-col justify-center px-4 py-12 sm:px-6 md:py-16 ${cover ? "md:min-h-[440px] md:[&>*]:max-w-[calc(50%-3rem)]" : ""}`}>
          <h1 translate="no" className="text-balance break-words text-4xl font-extrabold leading-[1.05] tracking-tight !text-[var(--b-ink)] sm:text-5xl lg:text-6xl">{b.name}</h1>
          {b.tagline && <p className="mt-4 max-w-lg text-pretty text-lg leading-8">{b.tagline}</p>}
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex min-h-12 items-center rounded-lg bg-[var(--b-ink)] px-5 font-bold text-[var(--b)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--b-ink)]">See Projects</a>
            <a href="#contact" className="inline-flex min-h-12 items-center rounded-lg border-2 border-[var(--b-ink)] px-5 font-bold transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--b-ink)]">Send an Enquiry</a>
          </div>
        </div>
        {cover && <div className="relative aspect-[16/10] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-1/2"><img src={imageSmall(cover)} srcSet={imageSrcSet(cover)} sizes="(min-width:768px) 50vw, 100vw" width="960" height="600" fetchPriority="high" alt={`A project by ${b.name}`} className="absolute inset-0 h-full w-full object-cover" /></div>}
      </section>
      {facts.length > 0 && <div className="border-b border-slate-200"><dl className="mx-auto flex max-w-6xl flex-wrap gap-x-12 gap-y-5 px-4 py-7 sm:px-6">{facts.map(([t, v]) => <div key={t} className="min-w-0 max-w-full"><dt className="text-sm text-slate-600">{t}</dt><dd className="mt-0.5 break-words text-lg font-extrabold tabular-nums text-slate-900">{v}</dd></div>)}</dl></div>}

      <Box id="projects">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <H2>Projects</H2>
          {kinds.length > 1 && b.projects.length > 3 && <nav aria-label="Project status" className="flex flex-wrap gap-2">{["", ...kinds].map((k) => <Link key={k} href={`/builders/${b.slug}${k ? `?status=${k}` : ""}#projects`} scroll={false} aria-current={status === k ? "true" : undefined} className={`inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--b-strong)] ${status === k ? "border-[var(--b-strong)] bg-[var(--b-soft)] text-[var(--b-strong)]" : "border-slate-300 text-slate-700 hover:border-slate-900"}`}>{STATUS[k] || "All"}</Link>)}</nav>}
        </div>
        {shown.length ? <ul className="mt-8 grid gap-6 md:grid-cols-2">{shown.map((p, i) => <Project key={p.id} b={b} p={p} wide={shown.length % 2 === 1 && i === 0} />)}</ul>
          : <div className="mt-8 rounded-xl border border-slate-200 p-8"><p>No project is listed right now. Ask {b.name} what is coming next.</p><a href="#contact" className={`${solid} mt-5`}>Send an Enquiry</a></div>}
      </Box>

      {(b.about || b.highlights.length > 0) && (
        <Box id="about" className="border-t border-slate-200">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
            <H2>About {b.name}</H2>
            <div>
              {b.about && <p className="max-w-[68ch] whitespace-pre-line text-pretty text-[17px] leading-8">{b.about}</p>}
              {b.highlights.length > 0 && <ul className={`grid gap-x-8 gap-y-3 sm:grid-cols-2 ${b.about ? "mt-8" : ""}`}>{b.highlights.map((h) => <li key={h} className="flex gap-3 font-semibold text-slate-900"><Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[var(--b-strong)]" /><span className="min-w-0 break-words">{h}</span></li>)}</ul>}
            </div>
          </div>
        </Box>
      )}
      <BuilderContact b={b} />
    </BuilderFrame>
  );
}
