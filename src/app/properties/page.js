import Link from "next/link";
import { Building2 } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { createSiteApi, imageSmall, imageSrcSet } from "@/lib/api";
import { priceLabel } from "@/lib/utils";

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
// Which listings each homepage tab shows.
const TAB_MATCH = {
  buy: (p) => p.purpose === "sale" || p.purpose === "project",
  rent: (p) => p.purpose === "rent",
  "new-launch": (p) => p.purpose === "project",
  projects: (p) => p.purpose === "project",
  commercial: (p) => p.category === "commercial" || p.type === "Commercial",
  plots: (p) => p.category === "land" || p.type === "Land",
};
const STOP_WORDS = ["in", "near", "for", "bhk", "flats", "flat", "rent", "sale"];
const PURPOSE_BADGE = { sale: "For sale", rent: "For rent", project: "New project" };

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
  const tabMatch = TAB_MATCH[tab];
  const words = rawQ
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w && !STOP_WORDS.includes(w));
  const properties = all.filter((p) => {
    if (type && p.type !== type) return false;
    if (tabMatch && !tabMatch(p)) return false;
    if (!words.length) return true;
    const hay = [p.title, p.city, p.location, p.locality, p.type, p.builderName, p.bhk != null ? `${p.bhk}` : "", ...(p.configurations || [])]
      .join(" ")
      .toLowerCase();
    return words.some((w) => hay.includes(w));
  });
  const filtered = Boolean(rawQ || type || tabMatch);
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
                  {property.coverUrl ? (
                    // Whole photo, never cropped: blurred copy behind fills the card.
                    <div className="relative h-48 overflow-hidden bg-slate-900">
                      <img src={imageSmall(property.coverUrl)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
                      <img src={imageSmall(property.coverUrl)} srcSet={imageSrcSet(property.coverUrl)} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" alt={property.coverAlt || property.title} loading="lazy" className="relative h-full w-full object-contain" />
                    </div>
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-gradient-to-br from-primary-light to-slate-50">
                      <Building2 className="h-14 w-14 text-primary/30" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary">
                        {PURPOSE_BADGE[property.purpose] || property.status}
                      </span>
                      <span className="text-xs text-muted">{property.type === "Apartment" ? "Flat / Apartment" : property.type}</span>
                    </div>
                    <h2 className="mt-3 font-semibold text-heading group-hover:text-primary">
                      {property.title}
                    </h2>
                    <p className="mt-1 text-lg font-semibold text-heading">{priceLabel(property)}</p>
                    <p className="mt-2 text-sm text-muted">
                      {property.purpose === "project"
                        ? [property.configurations?.join(", "), property.builderName, property.locality || property.city].filter(Boolean).join(" · ")
                        : [
                            property.bhk != null ? `${property.bhk} BHK` : "",
                            property.bathrooms != null ? `${property.bathrooms} Bath` : "",
                            property.area != null ? `${property.area} ${property.areaUnit === "sqft" || !property.areaUnit ? "sq.ft" : property.areaUnit}` : "",
                            property.locality || property.city || property.location,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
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
