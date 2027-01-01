import { JsonLd, breadcrumbLd, guideLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import { GuideBody } from "@/components/guide/Guide";
import { ADVISOR_UPDATED, ADVISOR_UPDATED_LABEL, advisorTopics, getAdvisorBySlug } from "@/data/advisors";
import FaqWithGuide from "@/components/faq/FaqWithGuide";

export async function generateStaticParams() {
  return advisorTopics.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const advisor = getAdvisorBySlug(params.topic);
  if (!advisor) return {};
  return pageMeta(`/advisor/${params.topic}`, { title: advisor.metaTitle, description: advisor.metaDescription });
}

export default async function AdvisorTopicPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const advisor = getAdvisorBySlug(params.topic);
  if (!advisor) notFound();

  return (
    <>
      <JsonLd data={[breadcrumbLd([["Advisor", "/advisor"], [advisor.title, `/advisor/${advisor.slug}`]]), guideLd({ path: `/advisor/${advisor.slug}`, title: advisor.metaTitle, description: advisor.metaDescription, updated: ADVISOR_UPDATED, sources: advisor.sources })]} />
      <PageHero title={advisor.title} subtitle={advisor.lead} compact />
      <GuideBody sections={advisor.sections} sources={advisor.sources} related={advisor.related} updated={ADVISOR_UPDATED_LABEL} />
      <FaqWithGuide faqs={advisor.faqs} />
      <CtaBanner />
    </>
  );
}
