import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import { advisorTopics, getAdvisorBySlug } from "@/data/advisors";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { advisorFaqs } from "@/data/pageFaqs";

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
      <PageHero title={advisor.title} subtitle={advisor.description} compact />
      <section className="py-12 md:py-16">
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
