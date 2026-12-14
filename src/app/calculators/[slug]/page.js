import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CalculatorShell from "@/components/ui/CalculatorShell";
import CalculatorWidget from "@/components/calculators/CalculatorWidget";
import { calculators, getCalculatorBySlug } from "@/data/calculators";

export async function generateStaticParams() {
  // rent-cost has its own page (app/calculators/rent-cost).
  return calculators.filter((calc) => calc.slug !== "rent-cost").map((calc) => ({ slug: calc.slug }));
}

export async function generateMetadata({ params }) {
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) return {};
  return {
    title: calc.metaTitle,
    description: calc.metaDescription,
  };
}

export default function CalculatorDetailPage({ params }) {
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) notFound();

  return (
    <>
      <PageHero title={calc.name} subtitle={calc.description} compact />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <CalculatorShell title={calc.name} description={calc.description}>
            <CalculatorWidget type={calc.type} />
          </CalculatorShell>
          <div className="mt-8">
            <Link href="/calculators" className="text-sm font-medium text-primary hover:text-primary-hover">
              ← All Calculators
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
