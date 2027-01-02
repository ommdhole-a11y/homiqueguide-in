import Link from "next/link";
import { MessageCircleQuestion } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { AUDIENCE, AUDIENCES, generalFaqs, packagePath } from "@/data/packages";
import { getPackages } from "@/lib/packages";
import ToolHero from "@/components/smart/ToolHero";
import { Heading, Wrap, glassBtn, whiteBtn } from "@/components/packages/Sections";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";

export const revalidate = 600;
export const metadata = pageMeta("/faqs", {
  title: "FAQs on Listing, Packages, Payments and Leads",
  description: "Answers on posting a property, packages, prices, payment safety, refunds, and lead rules on HomiqueGuide, for owners, brokers and builders.",
});
export default async function FaqsPage() {
  const { online } = await getPackages();
  return (
    <>
      <JsonLd data={breadcrumbLd([["FAQs", "/faqs"]])} />
      <ToolHero crumb="FAQs" Icon={MessageCircleQuestion} eyebrow="Straight answers" before="Ask first." highlight="Decide after." lead="How listing, packages, payments and leads work on HomiqueGuide." action={<div className="flex flex-wrap gap-3"><a href="#all" className={whiteBtn}>General questions</a>{AUDIENCES.map((k) => <a key={k} href={`#${k}`} className={glassBtn}>{AUDIENCE[k].label}</a>)}</div>} />
      <Wrap><div className="space-y-14">{AUDIENCES.map((k) => <div key={k} id={k} className="scroll-mt-24 grid grid-cols-1 gap-6 lg:grid-cols-[260px_minmax(0,1fr)]"><div><Heading title={AUDIENCE[k].label} /><Link href={packagePath(k)} className="mt-3 inline-block text-sm font-bold text-primary underline">Open the page</Link></div><dl className="divide-y divide-slate-100">{AUDIENCE[k].faqs.map((f) => <div key={f.q} className="py-5 first:pt-0"><dt className="font-bold text-heading">{f.q}</dt><dd className="mt-1.5 text-sm leading-7 text-body">{f.a}</dd></div>)}</dl></div>)}</div></Wrap>
      <RelatedContent blog={["selling"]} />
      <div id="all" className="scroll-mt-20" />
      <FaqWithGuide faqs={generalFaqs(online)} />
    </>
  );
}
