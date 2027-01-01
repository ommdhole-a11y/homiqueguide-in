import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calculator, Home, ListChecks, Sigma } from "lucide-react";
import { CALC_HERO, CALC_ICON } from "@/data/calculatorMeta";
import CalcHero from "@/components/calculators/CalcHero";
import RelatedContent from "@/components/related/RelatedContent";
import { smartGet } from "@/lib/smart";
import CalculatorShell from "@/components/ui/CalculatorShell";
import CalculatorWidget from "@/components/calculators/CalculatorWidget";
import { calculators, getCalculatorBySlug } from "@/data/calculators";
import CalcGuide from "@/components/calculators/CalcGuide";
import { CALC_GUIDES } from "@/data/calcGuides";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { calculatorFaqs } from "@/data/pageFaqs";

export const revalidate = 3600;

export async function generateStaticParams() {
  // rent-cost and home-loan-emi have their own pages (app/calculators/…).
  return calculators.filter((calc) => !["rent-cost", "home-loan-emi"].includes(calc.slug)).map((calc) => ({ slug: calc.slug }));
}

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) return {};
  return pageMeta(`/calculators/${params.slug}`, { title: calc.metaTitle, description: calc.metaDescription });
}

export default async function CalculatorDetailPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) notFound();
  const hero = CALC_HERO[calc.slug] || { tag: "Free calculator", line: calc.description, lead: "Enter your own numbers and see the answer at once.", chips: ["Instant results", "100% free", "No sign-up"], purpose: "all", blog: calc.blog || ["buying"] };
  const Icon = CALC_ICON[calc.slug] || Calculator;
  const config = ["stamp-duty", "total-cost", "loan-eligibility", "rent-vs-buy"].includes(calc.type) ? (await smartGet("/finance-config", 300))?.data || null : null;

  return (
    <>
      <JsonLd data={breadcrumbLd([["Calculators", "/calculators"], [calc.name, `/calculators/${params.slug}`]])} />
      <CalcHero name={hero.name || calc.name} tag={hero.tag} line={hero.line} lead={hero.lead} chips={hero.chips} Left={Home} Right={Icon} />
      <section id="calculator" className="relative -mt-20 scroll-mt-28 pb-12 sm:-mt-24 md:pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <CalculatorShell title="Enter your details" description="Every result updates as you type.">
            <CalculatorWidget type={calc.type} config={config} />
          </CalculatorShell>
          {hero.how && (
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"><h2 className="flex items-center gap-2 text-lg font-extrabold text-heading"><ListChecks className="h-5 w-5 text-primary" /> How to use it</h2><ol className="mt-4 space-y-3">{hero.how.map((t, i) => <li key={t} className="flex gap-3 text-sm leading-6 text-body"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-light text-xs font-bold text-primary">{i + 1}</span>{t}</li>)}</ol></div>
              <div className="rounded-3xl border border-slate-100 bg-gradient-to-br from-primary-light to-white p-6 shadow-sm"><h2 className="flex items-center gap-2 text-lg font-extrabold text-heading"><Sigma className="h-5 w-5 text-primary" /> How the answer is made</h2><p className="mt-4 text-sm leading-7 text-body">{hero.formula}</p></div>
            </div>
          )}
          <div className="mt-8">
            <Link href="/calculators" className="text-sm font-medium text-primary hover:text-primary-hover">
              ← All Calculators
            </Link>
          </div>
        </div>
      </section>
      <CalcGuide guide={CALC_GUIDES[calc.slug]} ctx={config} />
      <RelatedContent purpose={hero.purpose} blog={hero.blog} current={calc.slug} />
      <FaqWithGuide faqs={calculatorFaqs(calc)} />
    </>
  );
}
