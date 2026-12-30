import { cache } from "react";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { BadgeCheck, Building2, CalendarClock, CheckCircle2, Clock, Download, Globe, HardHat, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { JsonLd, absUrl, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import { API_BASE, assetUrl, imageSmall, imageSrcSet } from "@/lib/api";
import { smartGet } from "@/lib/smart";
import ToolHero from "@/components/smart/ToolHero";
import ListingCard from "@/components/property/ListingCard";
import BuilderForm from "@/components/builders/BuilderForm";
import { glassBtn, whiteBtn } from "@/components/packages/Sections";

export const dynamic = "force-dynamic";
const load = cache(async (slug) => (/^[a-z0-9-]{2,60}$/.test(slug) ? (await smartGet(`/builders/${slug}`, 30))?.data : null) || null);
const STATUS = { upcoming: "Upcoming", under_construction: "Under construction", ready: "Ready to move" };
const citiesOf = (b) => [...new Set(b.projects.map((p) => p.city).filter(Boolean))];
const placeText = (b) => { const c = citiesOf(b); return c.length > 2 ? `${c.slice(0, 2).join(", ")} and more cities` : c.join(" and ") || b.city; };
const showPhone = (p) => (/^\+91\d{10}$/.test(p) ? `+91 ${p.slice(3, 8)} ${p.slice(8)}` : p);
const count = (n) => `${n} ${n === 1 ? "project" : "projects"}`;
// Same card and spacing as the property pages.
const card = "rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_2px_16px_rgba(15,23,42,0.05)] sm:p-7";
const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const H2 = ({ children, sub }) => <><h2 className="text-balance text-xl font-extrabold tracking-tight text-heading sm:text-2xl">{children}</h2>{sub && <p className="mt-1 text-sm text-muted">{sub}</p>}</>;

export async function generateMetadata({ params }) {
  const b = await load(params.slug);
  if (!b) return {};
  const where = placeText(b);
  return pageMeta(`/builders/${b.slug}`, {
    title: `${b.name}: Projects${where ? ` in ${where}` : ""}`,
    description: `${b.tagline ? `${b.tagline.replace(/[.\s]+$/, "")}. ` : ""}See ${count(b.projects.length)} by ${b.name}${where ? ` in ${where}` : ""} with prices, photos and RERA numbers, and contact the builder.`,
    ...(b.coverUrl || b.projects[0]?.coverUrl ? { image: assetUrl(b.coverUrl || b.projects[0].coverUrl) } : {}),
    noindex: !b.projects.length, // nothing to read yet
  });
}

export default async function BuilderPage({ params, searchParams }) {
  const b = await load(params.slug);
  if (!b) notFound();
  // Old address, for example from a printed QR card.
  if (b.slug !== params.slug) permanentRedirect(`/builders/${b.slug}`);
  const where = placeText(b);
  const kinds = Object.keys(STATUS).filter((k) => b.projects.some((p) => p.projectStatus === k));
  const status = kinds.includes(searchParams?.status) ? searchParams.status : "";
  const shown = status ? b.projects.filter((p) => p.projectStatus === status) : b.projects;
  const wa = b.whatsapp && `https://wa.me/${b.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello ${b.name}, I found you on HomiqueGuide and would like details of your projects.`)}`;
  const facts = [
    [Building2, "Live projects", b.projects.length || ""],
    [MapPin, citiesOf(b).length > 1 ? "Cities" : "City", citiesOf(b).join(", ") || b.city],
    [CalendarClock, "Building since", b.since],
    [CheckCircle2, "Completed", b.delivered],
    [ShieldCheck, "RERA registration", b.reraNumber],
  ].filter((f) => f[2]);
  const ways = [
    [Mail, "Email", b.email && <a href={`mailto:${b.email}`} className={`break-all rounded font-semibold text-primary hover:underline ${ring}`}>{b.email}</a>],
    [MapPin, "Office", b.address && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.name}, ${b.address}`)}`} target="_blank" rel="noopener noreferrer" className={`rounded font-semibold text-primary hover:underline ${ring}`}>{b.address}</a>],
    [Clock, "Office hours", b.hours],
    [Globe, "Website", b.website && <a href={b.website} target="_blank" rel="noopener noreferrer nofollow" className={`break-all rounded font-semibold text-primary hover:underline ${ring}`}>{b.website.replace(/^https?:\/\/(www\.)?|\/$/g, "")}</a>],
  ].filter((r) => r[2]);
  const qr = `${API_BASE}/public/india/builders/${b.slug}/qr`;
  const stamp = encodeURIComponent(b.updatedAt || ""); // a new picture after each change
  return (
    <>
      <JsonLd data={[
        breadcrumbLd([[b.name, `/builders/${b.slug}`]]),
        { "@type": "Organization", name: b.name, url: b.website || absUrl(`/builders/${b.slug}`), telephone: b.phone, ...(b.logoUrl ? { logo: absUrl(assetUrl(b.logoUrl)) } : {}), ...(b.address ? { address: b.address } : {}), ...(b.since ? { foundingDate: String(b.since) } : {}) },
        ...(b.projects.length ? [itemListLd(b.projects.map((p) => [p.title, `/properties/${p.slug}`]))] : []),
      ]} />
      <ToolHero bare crumb={b.name} Icon={HardHat} eyebrow="Builder and developer" before={b.name} highlight={where ? `in ${where}` : "New projects"} lead={b.tagline || `See the projects, prices and RERA numbers of ${b.name}, and contact them directly.`}
        action={<div className="flex flex-wrap gap-3"><a href="#projects" className={whiteBtn}>See {b.projects.length ? count(b.projects.length) : "projects"}</a><a href="#enquiry" className={glassBtn}>Send enquiry</a></div>}>
        <div className="mx-auto max-w-md rounded-3xl bg-white p-6 text-center text-body shadow-2xl shadow-black/25 sm:p-8 lg:mr-0">
          {b.logoUrl ? <img src={assetUrl(b.logoUrl)} alt={`${b.name} logo`} width="240" height="80" className="mx-auto h-20 w-auto max-w-full object-contain" />
            : <span aria-hidden="true" className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-light text-3xl font-extrabold text-primary">{b.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase()}</span>}
          <p translate="no" className="mt-4 text-balance break-words text-lg font-extrabold text-heading">{b.name}</p>
          <a href={`tel:${b.phone}`} className={`mt-1 inline-block rounded text-2xl font-extrabold tabular-nums tracking-tight text-primary hover:underline sm:text-3xl ${ring}`}>{showPhone(b.phone)}</a>
          <div className="mt-5 flex gap-3">
            <a href={`tel:${b.phone}`} className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-primary text-sm font-bold text-primary hover:bg-primary-light ${ring}`}><Phone aria-hidden="true" className="h-4 w-4" /> Call</a>
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-sm font-bold text-slate-950 hover:bg-[#1ebe5a] ${ring}`}><MessageCircle aria-hidden="true" className="h-4 w-4" /> WhatsApp</a>}
          </div>
          <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-5 text-left">
            <img src={`${qr}-code.png?v=${stamp}`} width="112" height="112" alt={`QR code of the ${b.name} page`} className="h-28 w-28 shrink-0 rounded-xl border border-slate-200" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-heading">Scan to open this page</p>
              <p className="mt-0.5 text-xs leading-5 text-muted">All projects, prices and contact details on your phone.</p>
              <a href={`${qr}.png?download=1&v=${stamp}`} className={`mt-1 inline-flex min-h-9 items-center gap-1.5 rounded text-sm font-bold text-primary hover:underline ${ring}`}><Download aria-hidden="true" className="h-4 w-4" /> Download QR card</a>
            </div>
          </div>
        </div>
      </ToolHero>

      <div className="bg-slate-50/70">
        <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 md:py-14 lg:px-8">
          {facts.length > 1 && <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex">{facts.map(([Icon, t, v]) => (
            <div key={t} className="flex min-w-0 flex-1 flex-col items-center rounded-2xl border border-slate-100 bg-white p-4 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-light text-primary"><Icon aria-hidden="true" className="h-5 w-5" /></span>
              <dt className="mt-3 text-xs text-muted">{t}</dt><dd className="mt-0.5 max-w-full break-words text-sm font-bold tabular-nums text-heading">{v}</dd>
            </div>
          ))}</dl>}

          <section id="projects" className="scroll-mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <H2>Projects by {b.name}</H2>
              {kinds.length > 1 && b.projects.length > 3 && <nav aria-label="Project status" className="flex flex-wrap gap-2">{["", ...kinds].map((k) => <Link key={k} href={`/builders/${b.slug}${k ? `?status=${k}` : ""}#projects`} scroll={false} aria-current={status === k ? "true" : undefined} className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold ${ring} ${status === k ? "bg-primary text-white" : "bg-white text-body ring-1 ring-slate-200 hover:text-primary"}`}>{STATUS[k] || "All"}</Link>)}</nav>}
            </div>
            {shown.length ? <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{shown.map((p) => <ListingCard key={p.id} p={p} />)}</div>
              : <div className={`mt-6 text-center ${card}`}><p>No project is live right now. Ask {b.name} what is coming next.</p><a href="#enquiry" className={`mt-4 inline-flex min-h-12 items-center rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary-hover ${ring}`}>Send enquiry</a></div>}
          </section>

          {(b.about || b.highlights.length > 0) && (
            <section id="about" className={`scroll-mt-24 ${b.coverUrl ? "grid gap-7 lg:grid-cols-[1fr_1.2fr] lg:items-center" : ""} ${card}`}>
              {b.coverUrl && <img src={imageSmall(b.coverUrl)} srcSet={imageSrcSet(b.coverUrl)} sizes="(min-width:1024px) 520px, 100vw" width="640" height="440" loading="lazy" alt={`Work by ${b.name}`} className="aspect-[16/11] w-full rounded-2xl object-cover" />}
              <div className="min-w-0">
                <H2>About {b.name}</H2>
                {b.about && <p className="mt-4 max-w-[75ch] whitespace-pre-line break-words text-[15px] leading-7 text-body">{b.about}</p>}
                {b.highlights.length > 0 && <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">{b.highlights.map((h) => <li key={h} className="flex gap-2.5 text-sm font-semibold text-heading"><BadgeCheck aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" /><span className="min-w-0 break-words">{h}</span></li>)}</ul>}
              </div>
            </section>
          )}

          <section id="enquiry" className="grid scroll-mt-24 gap-5 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div className={card}><H2 sub="Tell them the project and home size you want.">Send an enquiry to {b.name}</H2><BuilderForm builder={{ slug: b.slug, name: b.name }} projects={b.projects.map(({ slug, title }) => ({ slug, title }))} /></div>
            <div className={card}>
              <H2>Contact</H2>
              <a href={`tel:${b.phone}`} className={`mt-4 flex min-h-14 items-center gap-3 rounded-2xl bg-primary-light px-4 text-xl font-extrabold tabular-nums text-primary hover:underline ${ring}`}><Phone aria-hidden="true" className="h-5 w-5 shrink-0" />{showPhone(b.phone)}</a>
              {ways.length > 0 && <dl className="mt-2 divide-y divide-slate-100">{ways.map(([Icon, t, v]) => <div key={t} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 py-3.5"><Icon aria-hidden="true" className="row-span-2 mt-0.5 h-5 w-5 text-primary" /><dt className="text-xs text-muted">{t}</dt><dd className="text-[15px] text-heading">{v}</dd></div>)}</dl>}
              <p className="mt-3 text-xs leading-5 text-muted">Prices and dates are given by the builder and can change. Check the project on your state’s RERA website before you book.</p>
            </div>
          </section>

          <section id="qr" className={`grid scroll-mt-24 items-center gap-7 sm:grid-cols-[minmax(0,240px)_1fr] sm:gap-10 ${card}`}>
            <a href={`${qr}.png?v=${stamp}`} target="_blank" rel="noopener noreferrer" className={`mx-auto block w-full max-w-[240px] overflow-hidden rounded-2xl border border-slate-200 ${ring}`}><img src={`${qr}.png?v=${stamp}`} width="1240" height="1754" loading="lazy" alt={`QR card of ${b.name}. Opens this page when scanned.`} className="h-auto w-full" /></a>
            <div>
              <H2>QR card of {b.name}</H2>
              <p className="mt-3 max-w-xl text-[15px] leading-7 text-body">Scan it with any phone camera to open this page, with all projects, prices, photos and contact details. Share the image on WhatsApp, or print the PDF for a site office, brochure or hoarding.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`${qr}.png?download=1&v=${stamp}`} className={`inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary-hover ${ring}`}><Download aria-hidden="true" className="h-4 w-4" /> Download image</a>
                <a href={`${qr}.pdf?download=1&v=${stamp}`} className={`inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-primary px-5 text-sm font-bold text-primary hover:bg-primary-light ${ring}`}><Download aria-hidden="true" className="h-4 w-4" /> Download PDF to print</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
