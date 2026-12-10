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

const TAB_TITLES = {
  buy: "Properties for sale",
  rent: "Properties for rent",
  "new-launch": "New launch projects",
  commercial: "Commercial properties",
  plots: "Plots & land",
  projects: "Projects",
};
const TAB_TYPES = { commercial: ["Commercial"], plots: ["Land"] };
const STOP_WORDS = ["in", "near", "for", "bhk", "flats", "flat", "rent", "sale"];

export default async function PropertiesPage({ searchParams = {} }) {
  let all = [];
  try {
    const res = await api.getProperties();
    all = res.data || [];
  } catch {
    all = [];
  }

  // Filters from the homepage search box.
  const tab = String(searchParams.tab || "");
  const rawQ = String(searchParams.q || "").trim();
  const type = String(searchParams.type || "");
  const tabTypes = TAB_TYPES[tab];
  const words = rawQ
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w && !STOP_WORDS.includes(w));
  const properties = all.filter((p) => {
    if (type && p.type !== type) return false;
    if (tabTypes && !tabTypes.includes(p.type)) return false;
    if (!words.length) return true;
    const hay = [p.title, p.city, p.location, p.type, p.bedrooms != null ? `${p.bedrooms}` : ""]
      .join(" ")
      .toLowerCase();
    return words.some((w) => hay.includes(w));
  });
  const filtered = Boolean(rawQ || type || tabTypes);
  const heading = TAB_TITLES[tab] || "Properties";
  const summary = `${properties.length} result${properties.length === 1 ? "" : "s"}${
    rawQ ? ` for “${rawQ}”` : ""
  }${type ? ` · ${type}` : ""}`;

  return (
    <>
      <PageHero
        title={heading}
        subtitle={filtered ? summary : "Explore curated residential listings across India's leading cities."}
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {properties.length === 0 ? (
            <div className="text-center text-muted">
              <p>
                {filtered
                  ? "No properties match your search yet."
                  : "No active properties available right now. Please check back soon."}
              </p>
              {filtered && all.length > 0 && (
                <Link href="/properties" className="mt-3 inline-block font-semibold text-primary hover:underline">
                  Show all {all.length} properties →
                </Link>
              )}
            </div>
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
