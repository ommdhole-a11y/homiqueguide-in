import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CtaBanner from "@/components/ui/CtaBanner";
import { cities, getCityBySlug } from "@/data/cities";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { cityFaqs } from "@/data/pageFaqs";

export async function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({ params }) {
  const city = getCityBySlug(params.slug);
  if (!city) return {};
  return pageMeta(`/cities/${params.slug}`, { title: city.metaTitle, description: city.metaDescription });
}

export default function CityDetailPage({ params }) {
  const city = getCityBySlug(params.slug);
  if (!city) notFound();

  return (
    <>
      <JsonLd data={breadcrumbLd([["Cities", "/cities"], [city.name, `/cities/${params.slug}`]])} />
      <PageHero
        title={`${city.name} Real Estate Guide`}
        subtitle={city.description}
        compact
      >
        <p className="text-lg font-medium text-primary">
          Avg. Price: {city.avgPrice}
        </p>
      </PageHero>
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-heading">Market Highlights</h2>
          <ul className="mt-4 space-y-3">
            {city.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 text-body">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/properties">Browse Properties</Button>
            <Button href="/calculators/home-loan-emi" variant="outline">
              Calculate EMI
            </Button>
            <Button href={`/search?q=${encodeURIComponent(`Homes in ${city.name}`)}`} variant="outline">Search in {city.name}</Button>
            <Button href="/localities" variant="outline">Locality reports</Button>
          </div>

          <div className="mt-10">
            <Link href="/cities" className="text-sm font-medium text-primary hover:text-primary-hover">
              ← All Cities
            </Link>
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={cityFaqs(city)} />
      <CtaBanner />
    </>
  );
}
