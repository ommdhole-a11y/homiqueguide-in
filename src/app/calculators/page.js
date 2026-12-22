import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { Calculator } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { calculators } from "@/data/calculators";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { indexFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/calculators", {
  title: "Calculators",
  description:
    "Free property calculators for India: home loan EMI, total cost, loan eligibility, rent vs buy, stamp duty, rental yield, home buying budget, SIP, ROI and area conversion. Simple inputs, instant results.",
});

export default function CalculatorsPage() {
  return (
    <>
      <PageHero
        title="Real Estate Calculators"
        subtitle="Plan your property purchase with our free financial tools."
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {calculators.map((calc) => (
              <Link
                key={calc.slug}
                href={`/calculators/${calc.slug}`}
                className="group rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <Calculator className="h-7 w-7 text-primary" />
                <h2 className="mt-4 font-semibold text-heading group-hover:text-primary">
                  {calc.name}
                </h2>
                <p className="mt-2 text-sm text-body">{calc.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={indexFaqs.calculators()} />
    </>
  );
}
