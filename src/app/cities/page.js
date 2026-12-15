import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { cities } from "@/data/cities";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { indexFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/cities", {
  title: "City Guides",
  description:
    "City guides for Mumbai, Delhi NCR, Bangalore, Pune, Hyderabad and more: popular areas, property types and links to homes for sale and rent in each city.",
});

export default function CitiesPage() {
  return (
    <>
      <PageHero
        title="City Guides"
        subtitle="Explore property markets, average prices, and investment insights across India."
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => (
              <Link
                key={city.slug}
                href={`/cities/${city.slug}`}
                className="group rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-semibold text-heading group-hover:text-primary">
                      {city.name}
                    </h2>
                    <p className="mt-1 flex items-center gap-1 text-sm text-muted">
                      <MapPin className="h-3.5 w-3.5" />
                      {city.state}
                    </p>
                  </div>
                  <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-medium text-primary">
                    {city.avgPrice}
                  </span>
                </div>
                <p className="mt-4 text-sm text-body line-clamp-2">{city.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={indexFaqs.cities()} />
    </>
  );
}
