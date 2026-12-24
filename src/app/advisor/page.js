import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { DuoHero, heroMain, heroSide } from "@/components/hero/Hero";
import { Compass } from "lucide-react";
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
      <DuoHero crumb="Property Advisor" Icon={Compass} eyebrow="Free step by step guides" before="Property Advisor." highlight="Know your next step." lead="Buying, selling, renting or investing in India: follow one clear guide, from the first visit to the final papers." photo="white" photo2="keys" card={["Four guides", "Buy, sell, rent, invest"]} action={<div className="flex flex-wrap gap-3"><a href="#start" className={heroMain}>Choose your guide</a><Link href="/calculators" className={heroSide}>Open calculators</Link></div>} />
      <section id="start" className="scroll-mt-16 py-12 md:py-16">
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
