import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, IndianRupee } from "lucide-react";
import { JsonLd, breadcrumbLd, itemListLd, withSeo } from "@/lib/seo";
import ToolHero from "@/components/smart/ToolHero";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { calculators } from "@/data/calculators";
import { CALC_GROUPS } from "@/data/calculatorMeta";
import { HUB_GUIDE } from "@/data/calcGuides";
import CalcDevice from "@/components/calculators/CalcDevice";
import CalcGuide from "@/components/calculators/CalcGuide";
import ToolGrid from "@/components/calculators/ToolGrid";
import { indexFaqs } from "@/data/pageFaqs";

export const revalidate = 600;
export const metadata = withSeo("/calculators", {
  title: "Property Calculators: EMI, Stamp Duty, Rent and More",
  description: "Free property calculators for India: home loan EMI, home budget, loan eligibility, stamp duty by state, total cost, rent vs buy, rental yield, ROI and area conversion.",
});

// In the order of the groups; one added later without a group still shows up.
const order = CALC_GROUPS.flatMap((g) => g.slugs);
const tools = [...order.map((s) => calculators.find((c) => c.slug === s)).filter(Boolean), ...calculators.filter((c) => !order.includes(c.slug))].map(({ slug, name, description }) => ({ slug, name, description }));

export default function CalculatorsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Calculators", "/calculators"]]), itemListLd(calculators.map((c) => [c.name, `/calculators/${c.slug}`]))]} />
      <ToolHero bare crumb="Calculators" Icon={Calculator} eyebrow={`${calculators.length} free property calculators`} before="Know the full cost" highlight="before you say yes" lead="Find your home budget, monthly EMI, stamp duty, rent and return. Type your own numbers and see the answer at once, with the formula behind it." action={<>
        <div className="flex flex-wrap gap-3"><Link href="/calculators/home-buying-budget" className="btn-shine relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-primary shadow-lg shadow-black/20">Find my home budget <ArrowRight className="h-4 w-4" /></Link><Link href="/calculators/home-loan-emi" className="inline-flex rounded-xl bg-white/15 px-6 py-3.5 text-sm font-bold ring-1 ring-white/30 transition hover:bg-white/25">Calculate EMI</Link></div>
        <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/90">{["No sign-up", "Rates for every state", "Uses RBI loan limits"].map((t) => <li key={t} className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> {t}</li>)}</ul>
      </>}>
        <CalcDevice tools={tools} />
      </ToolHero>

      <section className="bg-gradient-to-b from-primary-light/60 to-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight text-heading text-balance sm:text-4xl">All property calculators</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-body">For buying, renting, investing and measuring land. Each card shows what you need to enter and what you will get.</p>
          <ToolGrid tools={tools} />
          <p className="mt-8 flex items-start gap-2 text-sm text-muted"><IndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> All results are estimates from the numbers you enter. Confirm the final amount with your bank, builder or the sub-registrar.</p>
        </div>
      </section>
      <CalcGuide guide={HUB_GUIDE} />
      <RelatedContent blog={["home-loans", "buying"]} showTools={false} />
      <FaqWithGuide faqs={indexFaqs.calculators()} />
    </>
  );
}
