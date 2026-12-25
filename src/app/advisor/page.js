import { withSeo } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureGrid from "@/components/ui/FeatureGrid";
import CtaBanner from "@/components/ui/CtaBanner";
import { advisorTopics } from "@/data/advisors";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { GuideBody } from "@/components/guide/Guide";
import { advisorIndexGuide } from "@/data/pageGuides";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/advisor", {
  title: "Property Advice: Buy, Sell, Rent or Invest in India",
  description:
    "Free step-by-step guides to buying, selling, renting and investing in property in India, with loan limits, RERA rights, TDS and capital gains tax explained.",
});

export default function AdvisorPage() {
  return (
    <>
      <PageHero
        title="Property Advisor"
        subtitle="Step-by-step guides tailored for every stage of your real estate journey in India."
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Choose your path"
            subtitle="Select the guide that matches your current goal."
            align="center"
          />
          <FeatureGrid
            items={advisorTopics.map((topic) => ({
              title: topic.title,
              description: topic.description,
              href: `/advisor/${topic.slug}`,
              linkLabel: "Read guide",
            }))}
            columns={2}
          />
        </div>
      </section>
      <GuideBody id="guide" sections={advisorIndexGuide} />
      <FaqWithGuide faqs={pageFaqs.advisor} />
      <CtaBanner
        title="Need personalised advice?"
        subtitle="Our team can help you navigate complex property decisions."
        primaryLabel="Contact Us"
        primaryHref="/contact-us"
        secondaryLabel="Browse Properties"
        secondaryHref="/properties"
      />
    </>
  );
}
