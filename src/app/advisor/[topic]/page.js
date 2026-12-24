import { JsonLd, breadcrumbLd, guideLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { DuoHero, heroMain, heroSide } from "@/components/hero/Hero";
import { Compass } from "lucide-react";
import CtaBanner from "@/components/ui/CtaBanner";
import { GuideBody } from "@/components/guide/Guide";
import { ADVISOR_UPDATED, ADVISOR_UPDATED_LABEL, advisorTopics, getAdvisorBySlug } from "@/data/advisors";
import FaqWithGuide from "@/components/faq/FaqWithGuide";

// Hero photos and words for each guide.
const HERO = {
  buying: { line: "from budget to keys", photo: "white", photo2: "keys", card: ["Papers before payment", "Check RERA and title first"], link: ["Homes for sale", "/property-for-sale"] },
  selling: { line: "from price to handover", photo: "villa", photo2: "sign", card: ["Post for free", "Buyers contact you directly"], link: ["Post property free", "/post-property"] },
  renting: { line: "from visit to agreement", photo: "loft", photo2: "keys", card: ["Know the move-in cost", "Deposit, rent and brokerage"], link: ["Homes for rent", "/property-for-rent"] },
  investing: { line: "know the return first", photo: "skyline", photo2: "office", card: ["Count every cost", "Then compare the return"], link: ["Work out the return", "/calculators/roi"] },
};

export async function generateStaticParams() {
  return advisorTopics.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({ params }) {
  const advisor = getAdvisorBySlug(params.topic);
  if (!advisor) return {};
  return pageMeta(`/advisor/${params.topic}`, { title: advisor.metaTitle, description: advisor.metaDescription });
}

export default function AdvisorTopicPage({ params }) {
  const advisor = getAdvisorBySlug(params.topic);
  if (!advisor) notFound();

  return (
    <>
      <JsonLd data={[breadcrumbLd([["Advisor", "/advisor"], [advisor.title, `/advisor/${advisor.slug}`]]), guideLd({ path: `/advisor/${advisor.slug}`, title: advisor.metaTitle, description: advisor.metaDescription, updated: ADVISOR_UPDATED, sources: advisor.sources })]} />
      <DuoHero crumb={advisor.title} parents={[["Advisor", "/advisor"]]} Icon={Compass} eyebrow="Free guide, no sign-up" before={`${advisor.title}:`} highlight={HERO[advisor.slug].line} lead={advisor.lead} photo={HERO[advisor.slug].photo} photo2={HERO[advisor.slug].photo2} card={HERO[advisor.slug].card} action={<div className="flex flex-wrap gap-3"><a href="#start" className={heroMain}>Start reading</a><Link href={HERO[advisor.slug].link[1]} className={heroSide}>{HERO[advisor.slug].link[0]}</Link></div>} />
      <GuideBody sections={advisor.sections} sources={advisor.sources} related={advisor.related} updated={ADVISOR_UPDATED_LABEL} />
      <FaqWithGuide faqs={advisor.faqs} />
      <CtaBanner />
    </>
  );
}
