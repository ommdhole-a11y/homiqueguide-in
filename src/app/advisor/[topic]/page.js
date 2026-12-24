import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { DuoHero, heroMain, heroSide } from "@/components/hero/Hero";
import { Compass } from "lucide-react";
import CtaBanner from "@/components/ui/CtaBanner";
import { advisorTopics, getAdvisorBySlug } from "@/data/advisors";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { advisorFaqs } from "@/data/pageFaqs";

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
      <JsonLd data={breadcrumbLd([["Advisor", "/advisor"], [advisor.title||advisor.name||advisor.metaTitle, `/advisor/${params.topic}`]])} />
      <DuoHero crumb={advisor.title} parents={[["Advisor", "/advisor"]]} Icon={Compass} eyebrow={`${advisor.steps.length} simple steps`} before={`${advisor.title}:`} highlight={HERO[advisor.slug].line} lead={advisor.description} photo={HERO[advisor.slug].photo} photo2={HERO[advisor.slug].photo2} card={HERO[advisor.slug].card} action={<div className="flex flex-wrap gap-3"><a href="#start" className={heroMain}>See the steps</a><Link href={HERO[advisor.slug].link[1]} className={heroSide}>{HERO[advisor.slug].link[0]}</Link></div>} />
      <section id="start" className="scroll-mt-16 py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {advisor.steps.map((step, index) => (
              <div key={step.title} className="flex gap-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {index + 1}
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-heading">{step.title}</h2>
                  <p className="mt-2 leading-relaxed text-body">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/advisor" className="text-sm font-medium text-primary hover:text-primary-hover">
              ← All Advisor Guides
            </Link>
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={advisorFaqs(advisor)} />
      <CtaBanner />
    </>
  );
}
