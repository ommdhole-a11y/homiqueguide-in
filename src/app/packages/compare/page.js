import Link from "next/link";
import { Columns3 } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { getPackages } from "@/lib/packages";
import { AUDIENCE, AUDIENCES, GENERAL_FAQS, packagePath } from "@/data/packages";
import ToolHero from "@/components/smart/ToolHero";
import PlanCompare from "@/components/packages/PlanCompare";
import { Heading, LeadRules, Wrap, glassBtn } from "@/components/packages/Sections";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";

export const dynamic = "force-dynamic";
export const metadata = pageMeta("/packages/compare", {
  title: "Compare Property Packages: Price, Days, Leads, Features",
  description: "See every HomiqueGuide package side by side: price, validity, number of leads and features for brokers and builders. No hidden charges and no auto-renewal.",
});
export default async function ComparePage() {
  const { plans, leadRules } = await getPackages();
  const groups = AUDIENCES.map((k) => [k, plans.filter((p) => p.audience === k)]).filter(([, l]) => l.length > 1);
  return (
    <>
      <JsonLd data={breadcrumbLd([["Packages", "/packages"], ["Compare", "/packages/compare"]])} />
      <ToolHero crumb="Compare" parents={[["Packages", "/packages"]]} Icon={Columns3} eyebrow="Side by side" before="Every package," highlight="every difference." lead="Prices, days, leads and features in one table, so you only pay for what you will use." action={<div className="flex flex-wrap gap-3">{groups.map(([k]) => <a key={k} href={`#${k}`} className={glassBtn}>{AUDIENCE[k].label}</a>)}</div>} />
      {!groups.length && <Wrap><p className="rounded-3xl bg-slate-50 p-10 text-center">Packages could not be loaded. Please try again in a minute.</p></Wrap>}
      {groups.map(([k, list], i) => <Wrap key={k} id={k} className={i % 2 ? "bg-slate-50" : ""}><Heading title={AUDIENCE[k].label} text={AUDIENCE[k].tagline} /><PlanCompare plans={list} title={`Packages for ${AUDIENCE[k].noun} compared`} />{k === "agent" && <LeadRules rules={leadRules} />}<Link href={`${packagePath(k)}#packages`} className="mt-6 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-hover">See {AUDIENCE[k].noun} packages</Link></Wrap>)}
      <RelatedContent blog={["selling"]} />
      <FaqWithGuide faqs={GENERAL_FAQS.slice(1)} />
    </>
  );
}
