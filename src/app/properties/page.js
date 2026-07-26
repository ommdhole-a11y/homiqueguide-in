import Link from "next/link";
import { Building2 } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { createSiteApi } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Properties",
  description:
    "Browse residential properties across India's top cities — apartments, villas, and penthouses.",
};

const api = createSiteApi("India");

export default async function PropertiesPage() {
  let properties = [];
  try {
    const res = await api.getProperties();
    properties = res.data || [];
  } catch {
    properties = [];
  }

  return (
    <>
      <PageHero
        title="Properties"
        subtitle="Explore curated residential listings across India's leading cities."
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {properties.length === 0 ? (
            <p className="text-center text-muted">
              No active properties available right now. Please check back soon.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {properties.map((property) => (
                <Link
                  key={property.slug}
                  href={`/properties/${property.slug}`}
                  className="group overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex h-48 items-center justify-center bg-gradient-to-br from-primary-light to-slate-50">
                    <Building2 className="h-14 w-14 text-primary/30" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary">
                        {property.status}
                      </span>
                      <span className="text-xs text-muted">{property.type}</span>
                    </div>
                    <h2 className="mt-3 font-semibold text-heading group-hover:text-primary">
                      {property.title}
                    </h2>
                    <p className="mt-1 text-lg font-semibold text-heading">
                      {formatCurrency(property.price)}
                    </p>
                    <p className="mt-2 text-sm text-muted">
                      {property.bedrooms != null ? `${property.bedrooms} BHK · ` : ""}
                      {property.bathrooms != null ? `${property.bathrooms} Bath · ` : ""}
                      {property.area != null ? `${property.area} sq.ft · ` : ""}
                      {property.city || property.location}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
