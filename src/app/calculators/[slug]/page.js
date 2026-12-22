import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calculator, Check } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ToolHero from "@/components/smart/ToolHero";
import RelatedContent from "@/components/related/RelatedContent";
import { smartGet } from "@/lib/smart";
import CalculatorShell from "@/components/ui/CalculatorShell";
import CalculatorWidget from "@/components/calculators/CalculatorWidget";
import { calculators, getCalculatorBySlug } from "@/data/calculators";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { calculatorFaqs } from "@/data/pageFaqs";

// Hero text for the newer tools; rates on them come from the admin panel.
const HERO = {
  "total-cost": { before: "The price is not the full bill.", highlight: "See the real total.", points: ["Stamp duty for your city", "Registration and GST", "Your own money needed"] },
  "loan-eligibility": { before: "How much home loan", highlight: "can your salary get?", points: ["Your current EMIs counted", "Pick a bank rate", "See the EMI you can carry"] },
  "rent-vs-buy": { before: "Rent or buy?", highlight: "Let your numbers decide.", points: ["EMI against rent", "Price growth you choose", "Savings invested instead"] },
};
export const revalidate = 3600;

export async function generateStaticParams() {
  // rent-cost and home-loan-emi have their own pages (app/calculators/…).
  return calculators.filter((calc) => !["rent-cost", "home-loan-emi"].includes(calc.slug)).map((calc) => ({ slug: calc.slug }));
}

export async function generateMetadata({ params }) {
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) return {};
  return pageMeta(`/calculators/${params.slug}`, { title: calc.metaTitle, description: calc.metaDescription });
}

export default async function CalculatorDetailPage({ params }) {
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) notFound();
  const hero = HERO[calc.slug];
  const config = hero || calc.type === "stamp-duty" ? (await smartGet("/finance-config", 3600))?.data || null : null;

  return (
    <>
      <JsonLd data={breadcrumbLd([["Calculators", "/calculators"], [calc.name, `/calculators/${params.slug}`]])} />
      {hero ? (
        <ToolHero crumb={calc.name} parents={[["Calculators", "/calculators"]]} Icon={Calculator} eyebrow={calc.name} before={hero.before} highlight={hero.highlight} lead={calc.description} action={<a href="#calculator" className="btn-shine inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary">Start now</a>}>
          <ul className="space-y-2">{hero.points.map((p) => <li key={p} className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/15"><Check className="h-4 w-4 shrink-0" />{p}</li>)}</ul>
        </ToolHero>
      ) : <PageHero title={calc.name} subtitle={calc.description} compact />}
      <section id="calculator" className="scroll-mt-20 py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <CalculatorShell title={calc.name} description={calc.description}>
            <CalculatorWidget type={calc.type} config={config} />
          </CalculatorShell>
          <div className="mt-8">
            <Link href="/calculators" className="text-sm font-medium text-primary hover:text-primary-hover">
              ← All Calculators
            </Link>
          </div>
        </div>
      </section>
      {hero && <RelatedContent purpose={calc.slug === "rent-vs-buy" ? "all" : "buy"} blog={calc.blog} current={calc.slug} />}
      <FaqWithGuide faqs={calculatorFaqs(calc)} />
    </>
  );
}
