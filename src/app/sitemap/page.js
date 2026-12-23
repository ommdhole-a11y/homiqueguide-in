import Link from "next/link";
import { ListTree } from "lucide-react";
import ToolHero from "@/components/smart/ToolHero";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { sitemapGroups } from "@/lib/sitemapPage";
import { CITY_PHOTOS } from "@/data/cityPhotos";

export const revalidate = 300;
export const metadata = pageMeta("/sitemap", { title: "Sitemap: Every Page on HomiqueGuide", description: "Find any page on HomiqueGuide India: property for sale and rent by city, live listings, calculators, city guides, blog articles, news and help pages." });

const FAQS = [
  { q: "What is this page for?", a: "It lists every public page of HomiqueGuide India in one place, so you can jump straight to a city, listing, tool or article." },
  { q: "How often is it updated?", a: "It is built from live data. New listings, articles and city pages appear here within a few minutes." },
  { q: "I cannot find my listing here. Why?", a: "Only live listings are shown. A listing in review, paused or sold is not in the list. Check its status in your dashboard." },
];
const idOf = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const ext = { target: "_blank", rel: "noreferrer", className: "underline hover:text-primary" };

export default async function SitemapPage() {
  const groups = await sitemapGroups();
  const total = groups.reduce((n, g) => n + g.links.length, 0);
  return (
    <>
      <JsonLd data={breadcrumbLd([["Sitemap", "/sitemap"]])} />
      <ToolHero crumb="Sitemap" Icon={ListTree} eyebrow={`${total} pages`} before="Everything on HomiqueGuide," highlight="one click away" lead="Pick a section to jump to it. The list updates by itself when something new goes live.">
        <ul className="flex flex-wrap gap-2">{groups.map((g) => <li key={g.title}><a href={`#${idOf(g.title)}`} className="inline-flex rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15 hover:bg-white/25">{g.title} ({g.links.length})</a></li>)}</ul>
      </ToolHero>
      <div className="bg-slate-50/70 py-12"><div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        {groups.map((g) => (
          <section key={g.title} id={idOf(g.title)} className="scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-lg font-extrabold text-heading">{g.href ? <Link href={g.href} className="hover:text-primary">{g.title}</Link> : g.title}</h2>
            <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">{g.links.map(([t, h]) => <li key={h} className="min-w-0"><Link href={h} prefetch={false} {...(h === "/post-property" ? { "data-info": "" } : {})} className="block truncate text-sm text-body hover:text-primary hover:underline" title={t}>{t}</Link></li>)}</ul>
          </section>
        ))}
        <section id="credits" className="scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 text-sm leading-6 text-body shadow-sm sm:p-8">
          <h2 className="text-lg font-extrabold text-heading">Data and photo credits</h2>
          <p className="mt-3">City and PIN code data: <a href="https://www.geonames.org/" {...ext}>GeoNames</a> (CC BY 4.0). City from internet address: <a href="https://db-ip.com" {...ext}>IP Geolocation by DB-IP</a> (CC BY 4.0). Maps: <a href="https://www.openstreetmap.org/copyright" {...ext}>OpenStreetMap contributors</a>. Some photos were cropped and resized.</p>
          <ul className="mt-3 grid gap-x-8 gap-y-1.5 text-xs sm:grid-cols-2">{Object.entries(CITY_PHOTOS).map(([slug, p]) => <li key={slug}><a href={p.page} {...ext}>{p.what}</a> by {p.artist || "unknown author"}, {p.licenseUrl ? <a href={p.licenseUrl} {...ext}>{p.license}</a> : p.license}</li>)}</ul>
        </section>
      </div></div>
      <RelatedContent blog={["buying", "renting"]} showTools={false} />
      <FaqWithGuide faqs={FAQS} />
    </>
  );
}
