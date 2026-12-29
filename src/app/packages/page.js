import Link from "next/link";
import { ArrowRight, Check, Layers } from "lucide-react";
import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import { getPackages } from "@/lib/packages";
import { DASHBOARD_URL } from "@/lib/dashboard";
import { AUDIENCE, AUDIENCES, GENERAL_FAQS, packagePath } from "@/data/packages";
import ToolHero from "@/components/smart/ToolHero";
import PlanCards from "@/components/packages/PlanCards";
import { Categories, FinalCta, Heading, Steps, Wrap, glassBtn, whiteBtn } from "@/components/packages/Sections";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";

export const dynamic = "force-dynamic";
export const metadata = pageMeta("/packages", {
  title: "Property Promotion Packages for Owners, Brokers, Builders",
  description: "Compare HomiqueGuide packages for property owners, brokers, builders and channel partners. Listing is free, prices are shown clearly, and nothing renews by itself.",
});
export default async function PackagesPage() {
  const { plans } = await getPackages();
  const broker = plans.filter((p) => p.audience === "agent");
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Packages", "/packages"]]), itemListLd(AUDIENCES.map((k) => [AUDIENCE[k].label, packagePath(k)]))]} />
      <ToolHero crumb="Packages" Icon={Layers} eyebrow="Owners, brokers, builders and partners" before="Listing is free." highlight="Reach is up to you." lead="Post a property at no cost. Add a package only when you want more leads, a featured place or help with a project." action={<div className="flex flex-wrap gap-3"><a href="#categories" className={whiteBtn}>Find my package</a><Link href="/packages/compare" className={glassBtn}>Compare all</Link></div>}>
        <p className="font-bold text-white">On every package</p>
        <ul className="mt-3 space-y-2 text-sm text-white">{["Full price and tax shown before you pay", "One payment, no auto-renewal", "Receipt in your dashboard", "Buyers and tenants never pay"].map((x) => <li key={x} className="flex gap-2 rounded-xl bg-white/15 px-4 py-3"><Check className="h-4 w-4 shrink-0 text-emerald-300" />{x}</li>)}</ul>
      </ToolHero>
      <Categories text="Each group has its own packages, because an owner with one flat and a builder with three projects need different things." plans={plans} />
      {broker.length > 0 && <Wrap id="packages" className="bg-slate-50"><Heading title="Broker packages" text="For agents and brokerages that want enquiries and a CRM." /><PlanCards plans={broker} audience="agent" finder={AUDIENCE.agent.finder} dashboardUrl={DASHBOARD_URL} /><p className="mt-6"><Link href={packagePath("agent")} className="inline-flex items-center gap-1 text-sm font-bold text-primary">More about broker packages <ArrowRight className="h-4 w-4" /></Link></p></Wrap>}
      <Steps title="How buying works" items={[["Pick a package", "See the price, days and features first."], ["Check your order", "Billing details, tax and the refund rule on one page."], ["Pay safely", "On the payment company's own page."], ["It starts", "Your dashboard shows the package, its end date and your receipt."]]} />
      <div id="talk" className="scroll-mt-24" />
      <RelatedContent blog={["selling"]} />
      <FaqWithGuide faqs={GENERAL_FAQS} />
      <FinalCta title="Want help choosing?" text="Tell us who you are and what you need. We will show you the right page."><Link href="/advertise-with-us" className={whiteBtn}>Show me packages <ArrowRight className="h-4 w-4" /></Link></FinalCta>
    </>
  );
}
