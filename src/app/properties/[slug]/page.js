import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Bed, Bath, Maximize, Sofa, Building, Compass, CalendarClock, BadgeCheck, LayoutGrid, ShieldCheck, Building2, Trees, HardHat } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import CtaBanner from "@/components/ui/CtaBanner";
import Gallery from "@/components/property/Gallery";
import EnquiryForm from "@/components/property/EnquiryForm";
import PropertyActions from "@/components/property/PropertyActions";
import ContactButtons from "@/components/property/ContactButtons";
import { createSiteApi, assetUrl, API_BASE } from "@/lib/api";
import { formatCurrency, priceLabel } from "@/lib/utils";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const REGION = "India";
const api = createSiteApi(REGION);

export async function generateMetadata({ params }) {
  try {
    const res = await api.getProperty(params.slug);
    const property = res.data;
    if (!property) return {};
    const place = [property.locality, property.city].filter(Boolean).join(", ");
    const description =
      property.metaDescription || [priceLabel(property), place, String(property.description || "").slice(0, 120)].filter(Boolean).join(" · ");
    const url = `${SITE_URL}/properties/${property.slug}`;
    // Link previews (WhatsApp, Facebook, X) use a 1200x630 JPEG of the cover photo.
    const image = property.coverUrl
      ? { url: `${API_BASE}/public/india/properties/${property.slug}/share.jpg`, width: 1200, height: 630, alt: property.coverAlt || property.title }
      : null;
    return {
      title: property.metaTitle || property.title,
      description,
      alternates: { canonical: url },
      openGraph: { type: "website", siteName: "HomiqueGuide", url, title: property.title, description, ...(image ? { images: [image] } : {}) },
      twitter: { card: image ? "summary_large_image" : "summary", title: property.title, description, ...(image ? { images: [image.url] } : {}) },
    };
  } catch {
    return {};
  }
}

const STATUS = { upcoming: "Upcoming / pre-launch", under_construction: "Under construction", ready: "Ready to move" };
const monthYear = (ym) => {
  const [y, m] = String(ym || "").split("-").map(Number);
  return y && m ? new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" }) : "";
};
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1).replace(/_/g, " ") : "");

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
  const area = property.carpetArea || property.superArea || property.plotArea || property.area;
  const place = [property.locality, property.city || property.location].filter(Boolean).join(", ");
  const unit = property.areaUnit === "sqft" || !property.areaUnit ? "sq.ft" : property.areaUnit;
  const isProject = property.purpose === "project";
  const projectFacts = [
    { Icon: MapPin, text: place },
    { Icon: HardHat, text: property.builderName ? `By ${property.builderName}` : "" },
    { Icon: LayoutGrid, text: property.configurations?.length ? property.configurations.join(", ") : "" },
    { Icon: Maximize, text: property.carpetArea ? `${property.carpetArea}${property.areaMax ? `–${property.areaMax}` : ""} ${unit} carpet` : "" },
    { Icon: CalendarClock, text: [STATUS[property.projectStatus], property.possessionDate && `Possession ${monthYear(property.possessionDate)}`].filter(Boolean).join(" · ") },
    { Icon: ShieldCheck, text: property.reraNumber ? `RERA: ${property.reraNumber}` : "" },
    { Icon: Building2, text: [property.totalTowers && `${property.totalTowers} towers`, property.totalFloors && `${property.totalFloors} floors`, property.totalUnits && `${property.totalUnits} units`].filter(Boolean).join(" · ") },
    { Icon: Trees, text: property.projectArea ? `${property.projectArea} acres` : "" },
  ].filter((f) => f.text);
  const facts = isProject ? projectFacts : [
    { Icon: MapPin, text: place },
    { Icon: Bed, text: property.bhk != null ? `${property.bhk} BHK` : property.bedrooms != null ? `${property.bedrooms} Bedrooms` : "" },
    { Icon: Bath, text: property.bathrooms != null ? `${property.bathrooms} Bathrooms` : "" },
    { Icon: Maximize, text: area != null ? `${area} ${property.areaUnit === "sqft" || !property.areaUnit ? "sq.ft" : property.areaUnit}${property.carpetArea ? " carpet" : ""}` : "" },
    { Icon: Sofa, text: cap(property.furnishing) },
    { Icon: Building, text: property.floorNo != null ? `Floor ${property.floorNo}${property.totalFloors ? ` of ${property.totalFloors}` : ""}` : "" },
    { Icon: Compass, text: property.facing ? `${cap(property.facing)} facing` : "" },
    { Icon: CalendarClock, text: property.possession ? cap(property.possession) : "" },
  ].filter((f) => f.text);

  const sizeText = isProject
    ? [property.configurations?.join(", "), property.carpetArea && `${property.carpetArea}${property.areaMax ? `–${property.areaMax}` : ""} ${unit}`].filter(Boolean).join(" · ")
    : [property.bhk != null && `${property.bhk} BHK`, area != null && `${area} ${unit}`].filter(Boolean).join(" · ");
  const contactProps = {
    region: REGION,
    slug: property.slug,
    title: property.title,
    price: priceLabel(property),
    size: sizeText,
    place,
    listerName: property.listerName,
    listedBy: property.listedBy,
    canCall: property.canCall,
  };

  // Structured data built only from what the page shows (title, photos, price, place).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: String(property.description || "").slice(0, 500),
    url: `${SITE_URL}/properties/${property.slug}`,
    datePosted: property.createdAt ? String(property.createdAt).slice(0, 10) : undefined,
    image: (property.images || []).slice(0, 10).map((m) => ({ "@type": "ImageObject", url: assetUrl(m.url), caption: m.alt || m.caption || property.title })),
    ...(property.price
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            ...(property.purpose === "project" && property.priceMax
              ? { priceSpecification: { "@type": "PriceSpecification", minPrice: property.price, maxPrice: property.priceMax, priceCurrency: "INR" } }
              : { price: property.price }),
            availability: property.status === "Sold" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
            businessFunction: property.purpose === "rent" ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell",
          },
        }
      : {}),
    contentLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: property.locality || undefined, addressRegion: property.city || undefined, postalCode: property.pincode || undefined, addressCountry: "IN" },
      ...(property.latitude != null && property.longitude != null ? { geo: { "@type": "GeoCoordinates", latitude: property.latitude, longitude: property.longitude } } : {}),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero title={property.title} compact>
        <p className="text-2xl font-semibold text-primary">{priceLabel(property)}</p>
        {isProject && <p className="mt-1 text-sm font-medium text-body">New project{property.builderName ? ` by ${property.builderName}` : ""}</p>}
        {property.priceNegotiable && <p className="mt-1 text-sm text-body">Price negotiable</p>}
      </PageHero>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Gallery images={property.images || []} title={property.title} />

              <div className="mt-5">
                <PropertyActions region={REGION} slug={property.slug} propertyId={property.id} title={property.title} />
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-semibold text-heading">Description</h2>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-body">{property.description}</p>
              </div>

              {(property.maintenance || property.deposit) && (
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {property.maintenance ? <p className="rounded-lg bg-slate-50 p-4 text-sm text-body">Maintenance: <strong className="text-heading">{formatCurrency(property.maintenance)} / month</strong></p> : null}
                  {property.deposit ? <p className="rounded-lg bg-slate-50 p-4 text-sm text-body">Security deposit: <strong className="text-heading">{formatCurrency(property.deposit)}</strong></p> : null}
                </div>
              )}

              {amenities.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-xl font-semibold text-heading">Amenities</h2>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {amenities.map((amenity) => (
                      <li key={amenity} className="flex items-center gap-2 text-sm text-body">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {amenity}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {property.floorPlans?.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-xl font-semibold text-heading">Floor plans</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {property.floorPlans.map((f) => (
                      <a key={f.url} href={assetUrl(f.url)} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg border border-slate-100">
                        {f.url.endsWith(".pdf") ? <span className="block p-4 text-sm text-primary">{f.caption || "Floor plan (PDF)"}</span> : <img src={assetUrl(f.url)} alt={f.alt || f.caption || "Floor plan"} loading="lazy" className="w-full" />}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <ContactButtons {...contactProps} />
              <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-heading">Property Details</h3>
                <dl className="mt-4 space-y-3">
                  {facts.map(({ Icon, text }) => (
                    <div key={text} className="flex items-center gap-3 text-sm">
                      <Icon className="h-4 w-4 text-primary" />
                      <span className="text-body">{text}</span>
                    </div>
                  ))}
                  {property.ownerListing && (
                    <div className="flex items-center gap-3 text-sm">
                      <BadgeCheck className="h-4 w-4 text-emerald-600" />
                      <span className="text-body">Listed by {property.listedBy === "owner" ? "owner" : property.listedBy === "builder" ? "builder" : "agent"} · reviewed by HomiqueGuide</span>
                    </div>
                  )}
                </dl>
                <Button href="/calculators/home-loan-emi" variant="outline" className="mt-6 w-full">
                  Calculate EMI
                </Button>
              </div>
              <div id="enquiry" className="scroll-mt-24 rounded-xl border border-slate-100 bg-white p-6 shadow-sm lg:sticky lg:top-24">
                <EnquiryForm region={REGION} slug={property.slug} ownerListing={property.ownerListing} />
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
      {/* Phones: Call / WhatsApp / Enquire stay at the bottom of the screen. */}
      <ContactButtons {...contactProps} variant="bar" />
      <div className="h-20 lg:hidden" aria-hidden="true" />
    </>
  );
}
