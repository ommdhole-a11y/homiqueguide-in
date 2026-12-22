import Link from "next/link";
import { Check, Rocket } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { smartGet } from "@/lib/smart";
import { DASHBOARD_URL } from "@/lib/dashboard";
import ToolHero from "@/components/smart/ToolHero";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const dynamic = "force-dynamic";
export const metadata = pageMeta("/seller-packages", {
  title: "Seller Packages for Owners, Agents and Builders",
  description: "Posting a property on HomiqueGuide is free. Optional packages give owners, agents and builders a featured place and extra tools. Buyers and tenants never pay.",
});
const WHO = [["owner", "Owners"], ["agent", "Agents"], ["developer", "Builders"]];
export default async function SellerPackagesPage() {
  const plans = (await smartGet("/plans"))?.data || [];
  return (
    <>
      <JsonLd data={breadcrumbLd([["Seller packages", "/seller-packages"]])} />
      <ToolHero crumb="Seller packages" Icon={Rocket} eyebrow="For owners, agents and builders" before="List for free." highlight="Get seen faster." lead="Every listing is free. A package only adds a featured place and extra tools. Buyers and tenants never pay on HomiqueGuide." action={<div className="flex flex-wrap gap-3"><Link href="/post-property" className="btn-shine rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary">Post free</Link><a href="#packages" className="rounded-xl bg-white/15 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/40">See packages</a></div>}>
        <p className="font-bold text-white">Always free</p><ul className="mt-3 space-y-2 text-sm text-white">{["Post a property", "Enquiries, chat and visit booking", "Trust score and listing tips"].map((x) => <li key={x} className="flex gap-2 rounded-xl bg-white/15 px-4 py-3"><Check className="h-4 w-4 shrink-0" />{x}</li>)}</ul>
      </ToolHero>
      <section id="packages" className="scroll-mt-24 bg-slate-50/70 py-12"><div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
        {!plans.length && <p className="rounded-3xl bg-white p-10 text-center">Packages could not be loaded. <Link href="/contact-us" className="font-bold text-primary">Contact us</Link></p>}
        {WHO.map(([k, label]) => { const rows = plans.filter((p) => p.audience === k); return rows.length > 0 && (
          <div key={k}><h2 className="text-2xl font-extrabold text-heading">For {label.toLowerCase()}</h2><div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">{rows.map((p) => (
            <div key={p.code} className="flex flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><h3 className="text-lg font-bold text-heading">{p.name}</h3><p className="mt-1 text-sm text-muted">{p.description}</p><p className="mt-4 text-2xl font-extrabold text-heading">{p.price == null ? "Contact us" : p.price === 0 ? "Free" : `₹${p.price.toLocaleString("en-IN")}`}{p.price > 0 && <span className="text-sm font-medium text-muted"> / {p.durationDays} days</span>}</p><ul className="mt-4 flex-1 space-y-2 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{f}</li>)}</ul>{p.refundPolicy && <p className="mt-3 text-xs text-muted">Refund: {p.refundPolicy}</p>}{p.price > 0 ? <a href={`${DASHBOARD_URL}/packages`} className="mt-5 rounded-xl bg-primary px-4 py-2.5 text-center text-sm font-bold text-white">Choose in dashboard</a> : p.price === 0 ? <Link href="/post-property" className="mt-5 rounded-xl bg-primary px-4 py-2.5 text-center text-sm font-bold text-white">Post free</Link> : <Link href="/contact-us" className="mt-5 rounded-xl border border-primary px-4 py-2.5 text-center text-sm font-bold text-primary">Contact us</Link>}</div>
          ))}</div></div>
        ); })}
      </div></section>
      <RelatedContent blog={["selling"]} />
      <FaqWithGuide faqs={pageFaqs.sellerPackages} />
    </>
  );
}
