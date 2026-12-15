import { withSeo } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/ui/CtaBanner";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/about-us", {
  title: "About Us",
  description:
    "About HomiqueGuide: an Indian property platform to find homes to buy or rent, list your property free, and get clear guides and calculators for every step.",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About HomiqueGuide India"
        subtitle="Empowering Indian home buyers, sellers, and investors with reliable information and tools."
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Mission" />
          <p className="leading-relaxed text-body">
            HomiqueGuide India was founded to simplify the complex world of Indian real
            estate. We believe every Indian deserves access to clear, unbiased
            information when making one of life&apos;s biggest financial decisions.
          </p>
          <p className="mt-4 leading-relaxed text-body">
            From city guides and property listings to calculators and legal resources,
            we provide the tools and knowledge you need to buy, sell, rent, or invest
            with confidence.
          </p>

          <div className="mt-12">
            <SectionHeading title="What We Offer" />
            <ul className="space-y-3">
              {[
                "Curated property listings across major Indian cities",
                "In-depth city guides with market data and trends",
                "Free financial calculators for EMI, budget, and ROI planning",
                "Expert blog content on buying, selling, RERA, and home loans",
                "Advisor guides for every stage of your property journey",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-body">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={pageFaqs.about} />
      <CtaBanner />
    </>
  );
}
