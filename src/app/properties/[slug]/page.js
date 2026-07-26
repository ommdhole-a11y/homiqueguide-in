import { notFound } from "next/navigation";
import Link from "next/link";
import { Building2, MapPin, Bed, Bath, Maximize } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CtaBanner from "@/components/ui/CtaBanner";
import { createSiteApi } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

const api = createSiteApi("India");

export async function generateMetadata({ params }) {
  try {
    const res = await api.getProperty(params.slug);
    const property = res.data;
    if (!property) return {};
    return {
      title: property.metaTitle || property.title,
      description: property.metaDescription || property.description,
    };
  } catch {
    return {};
  }
}

export default async function PropertyDetailPage({ params }) {
  let property = null;
  try {
    const res = await api.getProperty(params.slug);
    property = res.data;
  } catch {
    property = null;
  }

  if (!property) notFound();

  const amenities = Array.isArray(property.amenities) ? property.amenities : [];

  return (
    <>
      <PageHero title={property.title} compact>
        <p className="text-2xl font-semibold text-primary">
          {formatCurrency(property.price)}
        </p>
      </PageHero>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex h-72 items-center justify-center rounded-xl bg-gradient-to-br from-primary-light to-secondary-light md:h-96">
                <Building2 className="h-20 w-20 text-primary/30" />
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-semibold text-heading">Description</h2>
                <p className="mt-3 leading-relaxed text-body">{property.description}</p>
              </div>

              {amenities.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-xl font-semibold text-heading">Amenities</h2>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {amenities.map((amenity) => (
                      <li
                        key={amenity}
                        className="flex items-center gap-2 text-sm text-body"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {amenity}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <div className="sticky top-24 rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-heading">Property Details</h3>
                <dl className="mt-4 space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-body">
                      {property.city || property.location}
                    </span>
                  </div>
                  {property.bedrooms != null && (
                    <div className="flex items-center gap-3 text-sm">
                      <Bed className="h-4 w-4 text-primary" />
                      <span className="text-body">{property.bedrooms} Bedrooms</span>
                    </div>
                  )}
                  {property.bathrooms != null && (
                    <div className="flex items-center gap-3 text-sm">
                      <Bath className="h-4 w-4 text-primary" />
                      <span className="text-body">{property.bathrooms} Bathrooms</span>
                    </div>
                  )}
                  {property.area != null && (
                    <div className="flex items-center gap-3 text-sm">
                      <Maximize className="h-4 w-4 text-primary" />
                      <span className="text-body">{property.area} sq.ft</span>
                    </div>
                  )}
                </dl>
                <div className="mt-6 space-y-3">
                  <Button href="/contact-us" className="w-full">
                    Enquire Now
                  </Button>
                  <Button href="/calculators/home-loan-emi" variant="outline" className="w-full">
                    Calculate EMI
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <Link href="/properties" className="text-sm font-medium text-primary hover:text-primary-hover">
              ← Back to Properties
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
