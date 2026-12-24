import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calculator, Check, ListChecks, Sigma } from "lucide-react";
import { CALC_HERO, CALC_ICON } from "@/data/calculatorMeta";
import ToolHero from "@/components/smart/ToolHero";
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

export async function generateMetadata({ params }) {
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) return {};
  return pageMeta(`/calculators/${params.slug}`, { title: calc.metaTitle, description: calc.metaDescription });
}

export default async function CalculatorDetailPage({ params }) {
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) notFound();
  const hero = CALC_HERO[calc.slug] || { before: calc.name.replace(/ Calculator$/, ""), highlight: "calculator", points: ["Free to use", "No sign-up", "Instant answer"], purpose: "all", blog: calc.blog || ["buying"] };
  const Icon = CALC_ICON[calc.slug] || Calculator;
  const config = ["stamp-duty", "total-cost", "loan-eligibility", "rent-vs-buy"].includes(calc.type) ? (await smartGet("/finance-config", 300))?.data || null : null;

  return (
    <>
      <JsonLd data={breadcrumbLd([["Calculators", "/calculators"], [calc.name, `/calculators/${params.slug}`]])} />
      <ToolHero crumb={calc.name} parents={[["Calculators", "/calculators"]]} Icon={Icon} eyebrow={calc.name} before={hero.before} highlight={hero.highlight} lead={calc.description} action={<a href="#calculator" className="btn-shine inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary">Start now</a>}>
          <ul className="space-y-2">{hero.points.map((p) => <li key={p} className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/15"><Check className="h-4 w-4 shrink-0" />{p}</li>)}</ul>
      </ToolHero>
      <section id="calculator" className="scroll-mt-20 py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <CalculatorShell title={calc.name} description={calc.description}>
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
