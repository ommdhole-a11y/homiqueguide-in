import Link from "next/link";
import { ArrowRight, MapPin, Map } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { smartGet } from "@/lib/smart";
import { DuoHero, heroCard, heroMain } from "@/components/hero/Hero";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const dynamic = "force-dynamic";
export const metadata = pageMeta("/localities", {
  title: "Locality Reports: Prices, Rent and Homes by Area",
  description: "Compare localities in Indian cities by live homes for sale and rent, median price per sq ft and median rent. Every number comes from live listings on HomiqueGuide.",
});
export default async function LocalitiesPage() {
  const list = (await smartGet("/localities"))?.data || [];
  const byCity = Object.entries(list.reduce((o, l) => ({ ...o, [l.city]: [...(o[l.city] || []), l] }), {}));
  return (
    <>
      <JsonLd data={breadcrumbLd([["Localities", "/localities"]])} />
      <DuoHero crumb="Localities" Icon={Map} eyebrow="Numbers from live listings only" before="Know the area" highlight="before you move in." lead="See how many homes are live, what they cost per sq ft and what they rent for, area by area." photo="towns" photo2="map" card={["Real numbers", "Only from homes listed here"]} action={<a href="#areas" className={heroMain}>Choose an area</a>}>
        {list.length > 0 && <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">{list.slice(0, 4).map((l) => <li key={l.citySlug + l.slug}><Link href={`/localities/${l.citySlug}/${l.slug}`} className={`flex h-full justify-between gap-3 text-sm text-body transition hover:text-primary hover:ring-primary/40 ${heroCard}`}><span>{l.locality}, {l.city}</span><strong className="shrink-0 text-heading">{l.listings} live</strong></Link></li>)}</ul>}
      </DuoHero>
      <section id="areas" className="scroll-mt-24 bg-slate-50/70 py-12"><div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        {!byCity.length && <p className="rounded-3xl bg-white p-10 text-center text-body">Locality reports appear when listings go live. <Link href="/properties" className="font-bold text-primary">See properties</Link></p>}
        {byCity.map(([city, rows]) => (
          <div key={city}><h2 className="text-2xl font-extrabold text-heading">{city}</h2><ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{rows.map((l) => <li key={l.slug}><Link href={`/localities/${l.citySlug}/${l.slug}`} className="group flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg"><span className="rounded-xl bg-primary-light p-2.5 text-primary"><MapPin className="h-5 w-5" /></span><span className="flex-1"><span className="block font-bold text-heading">{l.locality}</span><span className="text-xs text-muted">{l.listings} live {l.listings === 1 ? "home" : "homes"}</span></span><ArrowRight className="h-4 w-4 text-primary transition group-hover:translate-x-1" /></Link></li>)}</ul></div>
        ))}
      </div></section>
      <RelatedContent blog={["buying"]} />
      <FaqWithGuide faqs={pageFaqs.localities} />
    </>
  );
}
