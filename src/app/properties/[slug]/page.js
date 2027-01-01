import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  MapPin, Bed, Bath, Maximize, Sofa, Building, Compass, CalendarClock, LayoutGrid, ShieldCheck, Building2, Trees,
  HardHat, Calculator, ArrowRight, ChevronRight, Car, Zap, Dumbbell, Waves, Cctv, Droplets, Wifi, Baby, ArrowUpDown, Flame,
  CheckCircle2, Handshake, IndianRupee, Wallet, Layers, Navigation, FileText, Users,
} from "lucide-react";
import CtaBanner from "@/components/ui/CtaBanner";
import Reveal from "@/components/home/Reveal";
import Gallery from "@/components/property/Gallery";
import PageQr from "@/components/property/PageQr";
import PropertyActions from "@/components/property/PropertyActions";
import ContactButtons from "@/components/property/ContactButtons";
import SectionTabs from "@/components/property/SectionTabs";
import RecordView from "@/components/property/RecordView";
import { createSiteApi, assetUrl, API_BASE } from "@/lib/api";
import { formatCurrency, priceLabel, shortInr, emi } from "@/lib/utils";
import { SITE_URL } from "@/lib/site";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { propertyFaqs } from "@/data/pageFaqs";

export const dynamic = "force-dynamic";

import ListingCard, { TENANT_TEXT, approvalText } from "@/components/property/ListingCard";
import { listingSeo } from "@/lib/listingSeo";
import { dealHref, dealOf, DEALS } from "@/lib/deals";
import RelatedContent from "@/components/related/RelatedContent";
import PropertyPanels, { ReraBox } from "@/components/smart/PropertyPanels";
import { smartGet } from "@/lib/smart";

const REGION = "India";
const api = createSiteApi(REGION);

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  try {
    const res = await api.getProperty(params.slug);
    const property = res.data;
    if (!property) return {};
    const seo = listingSeo(property);
    const description = property.metaDescription || seo.description;
    const url = `${SITE_URL}/properties/${property.slug}`;
    // Link previews (WhatsApp, Facebook, X) use a 1200x630 JPEG of the cover photo.
    const image = property.coverUrl
      ? { url: `${API_BASE}/public/india/properties/${property.slug}/share.jpg`, width: 1200, height: 630, alt: property.coverAlt || property.title }
      : null;
    return {
      title: property.metaTitle || seo.title,
      description,
      alternates: { canonical: url },
      openGraph: { type: "website", siteName: "HomiqueGuide", url, title: seo.title, description, ...(image ? { images: [image] } : {}) },
      twitter: { card: image ? "summary_large_image" : "summary", title: seo.title, description, ...(image ? { images: [image.url] } : {}) },
    };
  } catch {
    return {};
  }
}

const STATUS = { upcoming: "Upcoming launch", under_construction: "Under construction", ready: "Ready to move" };
const PURPOSE = { sale: "For sale", rent: "For rent", project: "New project" };
const monthYear = (ym) => {
  const [y, m] = String(ym || "").split("-").map(Number);
  return y && m ? new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-IN", { month: "short", year: "numeric", timeZone: "UTC" }) : "";
};
const dayMonthYear = (d) => {
  const t = Date.parse(`${d}T00:00:00Z`);
  return Number.isNaN(t) ? "" : new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
};
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1).replace(/_/g, " ") : "");

// Icons for the amenities owners pick most often; anything else gets a tick.
const AMENITY_ICONS = [
  [/lift|elevator/i, ArrowUpDown], [/parking|car/i, Car], [/power|backup|generator/i, Zap], [/gym|fitness/i, Dumbbell],
  [/pool|swim/i, Waves], [/cctv|camera/i, Cctv], [/security|guard|gated/i, ShieldCheck], [/water|rain/i, Droplets],
  [/wifi|internet/i, Wifi], [/play|kids|children/i, Baby], [/garden|park|green|lawn/i, Trees], [/club/i, Building2], [/gas|piped/i, Flame],
];
const amenityIcon = (name) => AMENITY_ICONS.find(([re]) => re.test(name))?.[1] || CheckCircle2;

function SectionTitle({ children, sub }) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-extrabold tracking-tight text-heading sm:text-2xl">{children}</h2>
      {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
    </div>
  );
}

const card = "rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_2px_16px_rgba(15,23,42,0.05)] sm:p-7";

export default async function PropertyDetailPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  let property = null;
  // Trust, price check, visit times and brochure: always the current values.
  const insights = smartGet(`/properties/${encodeURIComponent(params.slug)}/insights`, 0);
  try {
    const res = await api.getProperty(params.slug);
    property = res.data;
  } catch (error) {
    // Only a listing that is really gone is a 404; a slow or failed read is an error page.
    if (error.status !== 404) throw error;
  }
  if (!property) notFound();
  const info = (await insights)?.data || null;

  let similar = [];
  try {
    const all = (await api.getProperties()).data || [];
    similar = all
      .filter((p) => p.id !== property.id && (property.citySlug ? p.citySlug === property.citySlug : p.city === property.city))
      .sort((a, b) => (b.purpose === property.purpose) - (a.purpose === property.purpose))
      .slice(0, 8);
  } catch {
    similar = [];
  }

  const amenities = Array.isArray(property.amenities) ? property.amenities : [];
  const area = property.carpetArea || property.superArea || property.plotArea || property.area;
  const place = [property.locality, property.city || property.location].filter(Boolean).join(", ");
  const unit = property.areaUnit === "sqft" || !property.areaUnit ? "sq.ft" : property.areaUnit;
  const isProject = property.purpose === "project";
  const isRent = property.purpose === "rent";
  // Rentals: available now, or from the date the owner gave.
  const availableLater = isRent && property.availableFrom && Date.parse(`${property.availableFrom}T00:00:00Z`) > Date.now();
  const status = isProject
    ? STATUS[property.projectStatus]
    : isRent
      ? availableLater ? `Available from ${dayMonthYear(property.availableFrom)}` : "Ready to move in"
      : property.possession === "under_construction" && property.possessionDate
        ? `Possession by ${monthYear(property.possessionDate)}`
        : property.possession ? cap(property.possession) : "";
  const AGE = { new: "New", "0-1": "Under 1 year", "1-5": "1–5 years", "5-10": "5–10 years", "10+": "10+ years" };
  const OWN = { freehold: "Freehold", leasehold: "Leasehold", cooperative: "Co-operative society", poa: "Power of attorney" };
  const parking = [property.coveredParking ? `${property.coveredParking} covered` : "", property.openParking ? `${property.openParking} open` : ""].filter(Boolean).join(", ")
    || (property.coveredParking === 0 && property.openParking === 0 ? "None" : "");

  const highlights = (isProject
    ? [
        { Icon: LayoutGrid, label: "Unit types", value: property.configurations?.join(", ") },
        { Icon: Maximize, label: "Unit sizes", value: property.carpetArea ? `${property.carpetArea}${property.areaMax ? `–${property.areaMax}` : ""} ${unit}` : "" },
        { Icon: CalendarClock, label: "Possession", value: property.possessionDate ? monthYear(property.possessionDate) : STATUS[property.projectStatus] },
        { Icon: Building2, label: "Towers", value: property.totalTowers },
        { Icon: Layers, label: "Floors", value: property.totalFloors },
        { Icon: Building, label: "Total units", value: property.totalUnits },
        { Icon: Trees, label: "Land area", value: property.projectArea ? `${property.projectArea} acres` : "" },
        { Icon: Compass, label: "Facing", value: cap(property.facing) },
      ]
    : [
        ...(property.purpose === "sale" && property.transactionType ? [{ Icon: Handshake, label: "Transaction", value: property.transactionType === "new" ? "New booking" : "Resale" }] : []),
        { Icon: Bed, label: "Bedrooms", value: property.bhk != null ? (Number(property.bhk) === 0 ? "Studio" : `${property.bhk} BHK`) : "" },
        { Icon: Bath, label: "Bathrooms", value: property.bathrooms },
        { Icon: Maximize, label: property.carpetArea ? "Carpet area" : property.plotArea ? "Plot area" : "Area", value: area != null ? `${area} ${unit}` : "" },
        { Icon: Sofa, label: "Furnishing", value: cap(property.furnishing) },
        { Icon: Building, label: "Floor", value: property.floorNo != null ? `${property.floorNo}${property.totalFloors ? ` of ${property.totalFloors}` : ""}` : "" },
        { Icon: Compass, label: "Facing", value: cap(property.facing) },
        { Icon: CalendarClock, label: "Availability", value: status },
        ...(isRent ? [{ Icon: Users, label: property.category === "commercial" ? "Lease to" : "Who can rent", value: TENANT_TEXT[property.preferredTenants] }] : []),
        { Icon: Layers, label: "Balconies", value: property.balconies },
        { Icon: Car, label: "Parking", value: parking },
        { Icon: CalendarClock, label: "Property age", value: isRent ? "" : AGE[property.propertyAge] },
        { Icon: ShieldCheck, label: "Ownership", value: property.purpose === "sale" ? OWN[property.ownership] : "" },
        { Icon: LayoutGrid, label: "Other rooms", value: property.otherRooms?.join(", ") },
      ]
  ).filter((h) => h.value !== undefined && h.value !== null && h.value !== "");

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
    listerPhoto: property.listerPhoto,
    listedBy: property.listedBy,
    canCall: property.canCall,
    ownerListing: property.ownerListing,
  };

  // Prices: big short form ("₹65 L"), with the exact amount underneath.
  const priceTitle = isProject ? "Starting from" : isRent ? "Monthly rent" : "Expected price";
  const bigPrice = !property.price ? "Price on request" : isProject && property.priceMax ? `${shortInr(property.price)} – ${shortInr(property.priceMax)}` : shortInr(property.price);
  const perSqft = !isRent && !isProject && property.price && area && unit === "sq.ft" ? Math.round(property.price / area) : 0;
  // EMI estimate: 80% loan, 8.5% a year, 20 years. Shown with those terms.
  const emiValue = !isRent && property.price ? emi(property.price * 0.8, 8.5, 20) : 0;
  // Sale listings and projects open the home loan calculator with the price filled in.
  const emiCalcUrl = `/calculators/home-loan-emi?price=${property.price || ""}`;
  // Rentals open the rent cost calculator with this listing's figures filled in.
  const rentCalcUrl = `/calculators/rent-cost?${new URLSearchParams({ rent: String(property.price || 0), deposit: String(property.deposit || 0), maintenance: String(property.maintenance || 0) })}`;

  const seo = listingSeo(property);
  const deal = dealOf(property);
  const trust = [
    property.listedBy === "owner" && { Icon: Handshake, text: "Direct from owner" },
    property.reraNumber && { Icon: ShieldCheck, text: "RERA number shared" },
    property.priceNegotiable && { Icon: IndianRupee, text: "Price negotiable" },
  ].filter(Boolean);

  const mapQuery =
    property.latitude != null && property.longitude != null
      ? `${property.latitude},${property.longitude}`
      : [property.address, property.locality, property.city, property.pincode, "India"].filter(Boolean).join(", ");

  const tabs = [
    highlights.length && { id: "highlights", label: "Highlights" },
    { id: "about", label: "About" },
    { id: "pricing", label: isRent ? "Rent" : "Price" },
    amenities.length && { id: "amenities", label: "Amenities" },
    property.floorPlans?.length && { id: "floor-plans", label: "Floor plans" },
    (property.approvals?.length > 0 || info?.rera) && { id: "approvals", label: "Approvals" },
    info && (info.slots.length > 0 || info.canChat) && { id: "visit", label: "Visit" },
    { id: "location", label: "Location" },
  ].filter(Boolean);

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
            ...(isProject && property.priceMax
              ? { priceSpecification: { "@type": "PriceSpecification", minPrice: property.price, maxPrice: property.priceMax, priceCurrency: "INR" } }
              : { price: property.price }),
            availability: property.status === "Sold" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
            businessFunction: isRent ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell",
          },
        }
      : {}),
    contentLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: property.locality || undefined, addressRegion: property.city || undefined, postalCode: property.pincode || undefined, addressCountry: "IN" },
      ...(property.latitude != null && property.longitude != null ? { geo: { "@type": "GeoCoordinates", latitude: property.latitude, longitude: property.longitude } } : {}),
    },
  };

  const summary = (
    <div className={`${card} animate-pop-in`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">{PURPOSE[property.purpose] || "Property"}</span>
        {status && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {status}
          </span>
        )}
        {property.reraNumber && (
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-primary-light px-2.5 py-1.5 text-[11px] font-bold uppercase leading-tight text-primary">
            <ShieldCheck className="h-4 w-4" /> {property.reraName || "RERA"}
          </span>
        )}
      </div>

      {property.approvals?.length > 0 && (
        <p className="mt-3 flex flex-wrap gap-1.5">{property.approvals.map((a) => <a key={a.id} href="#approvals" title={a.name} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white"><ShieldCheck className="h-3.5 w-3.5" /> {approvalText(a)}</a>)}</p>
      )}

      <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-heading text-balance sm:text-[28px]">{seo.name}</h2>
      {sizeText && <p className="mt-1 text-sm font-semibold text-primary">{sizeText}</p>}
      {(property.address || place) && (
        <p className="mt-3 flex items-start gap-2 text-sm text-body">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
          <span className="line-clamp-2">{[property.address, place].filter(Boolean).join(", ")}</span>
        </p>
      )}

      <div className="mt-5 rounded-2xl bg-gradient-to-br from-primary-light via-white to-secondary-light p-4 ring-1 ring-primary/10">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary/80">{priceTitle}</p>
        <p className="mt-1 text-[32px] font-extrabold leading-none tracking-tight text-heading">
          {bigPrice}
          {isRent && property.price ? <span className="text-base font-semibold text-muted"> /month</span> : null}
        </p>
        {property.price ? (
          <p className="mt-2 text-xs text-muted">
            {isProject && property.priceMax ? `${formatCurrency(property.price)} – ${formatCurrency(property.priceMax)}` : formatCurrency(property.price)}
            {perSqft ? ` · ${formatCurrency(perSqft)} per sq.ft` : ""}
          </p>
        ) : null}
      </div>

      {/* Call, WhatsApp and enquiry sit right under the price so they stay on screen. */}
      <div className="mt-4">
        <ContactButtons {...contactProps} variant="inline" />
      </div>

      {emiValue > 0 && (
        <Link href={emiCalcUrl} className="group mt-3 flex items-center gap-3 rounded-2xl border border-slate-100 p-3.5 transition hover:border-primary/30 hover:shadow-sm">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary"><Calculator className="h-5 w-5" /></span>
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">EMI starts at</span>
            <span className="block text-lg font-extrabold text-heading">{formatCurrency(emiValue)}<span className="text-sm font-medium text-muted">/mo</span></span>
            <span className="block text-[11px] text-muted">Approx. · 80% loan at 8.5% for 20 years</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl bg-primary-light px-3 py-2 text-xs font-bold text-primary">Check <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></span>
        </Link>
      )}

      {isRent && property.price > 0 && (
        <Link href={rentCalcUrl} className="group mt-3 flex items-center gap-3 rounded-2xl border border-slate-100 p-3.5 transition hover:border-primary/30 hover:shadow-sm">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary"><Calculator className="h-5 w-5" /></span>
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">To move in</span>
            <span className="block text-lg font-extrabold text-heading">{formatCurrency((property.deposit || 0) + property.price + (property.maintenance || 0))}</span>
            <span className="block text-[11px] text-muted">{property.deposit ? "Deposit + first month" : "First month"}{property.maintenance ? " incl. maintenance" : ""}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl bg-primary-light px-3 py-2 text-xs font-bold text-primary">Calculate <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></span>
        </Link>
      )}

      {trust.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 rounded-2xl border border-dashed border-slate-200 px-3.5 py-2.5">
          {trust.map(({ Icon, text }) => (
            <span key={text} className="inline-flex items-center gap-1.5 text-xs font-medium text-body"><Icon className="h-3.5 w-3.5 text-emerald-600" /> {text}</span>
          ))}
        </div>
      )}

    </div>
  );

  return (
    <>
      <JsonLd data={[{ ...jsonLd, "@context": undefined }, breadcrumbLd([[DEALS[deal].noun, dealHref(deal)], ...(property.citySlug ? [[property.city, dealHref(deal, property.citySlug)]] : []), [property.title, `/properties/${property.slug}`]])]} />

      <div className="bg-slate-50/70 pb-10">
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="hidden items-center gap-1 py-4 text-sm text-muted sm:flex" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href={dealHref(deal)} className="hover:text-primary">{DEALS[deal].noun}</Link>
            {property.city && (
              <>
                <ChevronRight className="h-4 w-4" />
                {property.citySlug ? <Link href={dealHref(deal, property.citySlug)} className="hover:text-primary">{property.city}</Link> : <span>{property.city}</span>}
              </>
            )}
            <ChevronRight className="h-4 w-4" />
            <span className="truncate text-heading">{property.title}</span>
          </nav>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8">
            <div className="min-w-0">
              <Gallery
                images={property.images || []}
                title={property.title}
                overlay={<PropertyActions variant="overlay" region={REGION} slug={property.slug} propertyId={property.id} title={property.title} />}
              />
            </div>

            <aside className="px-4 sm:px-0 lg:row-span-2">
              <div className="space-y-4 lg:sticky lg:top-24">{summary}</div>
            </aside>

            <div className="min-w-0 space-y-6 px-4 sm:px-0">
              <header>
                <h1 className="text-lg font-extrabold leading-snug tracking-tight text-heading sm:text-2xl">{seo.h1}</h1>
              </header>
              <SectionTabs tabs={tabs} />

              {highlights.length > 0 && (
                <Reveal as="section" id="highlights" className={card}>
                  <SectionTitle>Property highlights</SectionTitle>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {highlights.map(({ Icon, label, value }) => (
                      <div key={label} className="group rounded-2xl border border-slate-100 p-4 text-center transition duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-light text-primary transition group-hover:scale-110"><Icon className="h-5 w-5" /></span>
                        <p className="mt-3 text-sm font-bold text-heading">{value}</p>
                        <p className="mt-0.5 text-xs text-muted">{label}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}

              <Reveal as="section" id="about" className={card}>
                <SectionTitle>About this {isProject ? "project" : "property"}</SectionTitle>
                <p className="whitespace-pre-line text-[15px] leading-7 text-body">{property.description}</p>
                {property.builderSlug && (
                  <Link href={`/builders/${property.builderSlug}`} className="group mt-5 flex items-center gap-4 rounded-2xl border border-slate-200 p-4 hover:border-primary/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                    <span className="flex h-14 w-20 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1.5">{property.builderLogo ? <img src={assetUrl(property.builderLogo)} alt="" width="80" height="56" loading="lazy" className="max-h-full max-w-full object-contain" /> : <HardHat aria-hidden="true" className="h-6 w-6 text-primary" />}</span>
                    <span className="min-w-0 flex-1"><span className="block text-xs text-muted">Project by</span><span className="block break-words font-bold text-heading">{property.builderPageName}</span></span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-primary">All projects <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                  </Link>
                )}
                {isProject && ((property.builderName && !property.builderSlug) || property.reraNumber) && (
                  <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                    {property.builderName && !property.builderSlug && (
                      <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                        <HardHat className="h-5 w-5 text-primary" />
                        <div><dt className="text-xs text-muted">Builder</dt><dd className="font-semibold text-heading">{property.builderName}</dd></div>
                      </div>
                    )}
                    {property.reraNumber && (
                      <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                        <ShieldCheck className="h-5 w-5 text-primary" />
                        <div className="min-w-0"><dt className="text-xs text-muted">RERA number</dt><dd className="truncate font-semibold text-heading">{property.reraNumber}</dd></div>
                      </div>
                    )}
                  </dl>
                )}
                {property.videoUrl && (
                  <a href={property.videoUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                    Watch the video tour <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </Reveal>

              <Reveal as="section" id="pricing" className={card}>
                <SectionTitle sub={isRent ? "Figures shared by the owner. Confirm them in the rent agreement." : "Figures shared by the lister. Confirm the final cost sheet before booking."}>{isRent ? "Rent details" : "Price details"}</SectionTitle>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                    <IndianRupee className="h-5 w-5 text-primary" />
                    <div><p className="text-xs text-muted">{priceTitle}</p><p className="font-bold text-heading">{priceLabel(property)}</p></div>
                  </div>
                  {perSqft > 0 && (
                    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                      <Maximize className="h-5 w-5 text-primary" />
                      <div><p className="text-xs text-muted">Price per sq.ft</p><p className="font-bold text-heading">{formatCurrency(perSqft)}</p></div>
                    </div>
                  )}
                  {property.deposit ? (
                    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                      <Wallet className="h-5 w-5 text-primary" />
                      <div><p className="text-xs text-muted">Security deposit</p><p className="font-bold text-heading">{formatCurrency(property.deposit)}</p></div>
                    </div>
                  ) : null}
                  {property.maintenance ? (
                    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                      <Building className="h-5 w-5 text-primary" />
                      <div><p className="text-xs text-muted">Maintenance</p><p className="font-bold text-heading">{formatCurrency(property.maintenance)} / month</p></div>
                    </div>
                  ) : null}
                  {emiValue > 0 && (
                    <Link href={emiCalcUrl} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 transition hover:bg-primary-light">
                      <Calculator className="h-5 w-5 text-primary" />
                      <div className="flex-1"><p className="text-xs text-muted">Estimated EMI</p><p className="font-bold text-heading">{formatCurrency(emiValue)} / month</p></div>
                      <ArrowRight className="h-4 w-4 text-primary" />
                    </Link>
                  )}
                </div>
                {!isRent && property.price > 0 && (
                  <div className="mt-4">
                    <Link href={emiCalcUrl} className="group flex items-center gap-3 rounded-2xl bg-primary p-4 text-white shadow-md shadow-primary/20 transition hover:bg-primary-hover">
                      <Calculator className="h-6 w-6 shrink-0" />
                      <span className="flex-1">
                        <span className="block font-bold">Calculate EMI and total buying cost</span>
                        <span className="block text-xs text-white/80">EMI, down payment, stamp duty and cash needed upfront</span>
                      </span>
                      <ArrowRight className="h-5 w-5 transition group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                )}
                {isRent && property.price > 0 && (
                  <div className="mt-4">
                    <Link href={rentCalcUrl} className="group flex items-center gap-3 rounded-2xl bg-primary p-4 text-white shadow-md shadow-primary/20 transition hover:bg-primary-hover">
                      <Calculator className="h-6 w-6 shrink-0" />
                      <span className="flex-1">
                        <span className="block font-bold">Calculate your total rent cost</span>
                        <span className="block text-xs text-white/80">Move-in amount, monthly cost and total for your stay</span>
                      </span>
                      <ArrowRight className="h-5 w-5 transition group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                )}
              </Reveal>

              {amenities.length > 0 && (
                <Reveal as="section" id="amenities" className={card}>
                  <SectionTitle>Features & amenities</SectionTitle>
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {amenities.map((a) => {
                      const Icon = amenityIcon(a);
                      return (
                        <li key={a} className="flex items-center gap-3 rounded-2xl border border-slate-100 px-3.5 py-3 text-sm font-medium text-heading transition hover:border-primary/20 hover:bg-primary-light/40">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary"><Icon className="h-4 w-4" /></span>
                          {a}
                        </li>
                      );
                    })}
                  </ul>
                </Reveal>
              )}

              {property.floorPlans?.length > 0 && (
                <Reveal as="section" id="floor-plans" className={card}>
                  <SectionTitle>Floor plans</SectionTitle>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {property.floorPlans.map((f) => (
                      <a key={f.url} href={assetUrl(f.url)} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-2xl border border-slate-100 transition hover:shadow-md">
                        {f.url.endsWith(".pdf") ? (
                          <span className="flex items-center gap-3 p-4 text-sm font-semibold text-primary"><FileText className="h-5 w-5" /> {f.caption || "Floor plan (PDF)"}</span>
                        ) : (
                          <img src={assetUrl(f.url)} alt={f.alt || f.caption || "Floor plan"} loading="lazy" className="w-full bg-white object-contain" />
                        )}
                      </a>
                    ))}
                  </div>
                </Reveal>
              )}

              {(property.approvals?.length > 0 || info?.rera) && (
                <section id="approvals" className={`${card} scroll-mt-32`}>
                  <SectionTitle sub="Shared by the lister. Ask for the papers and check them with the office named here.">Approvals and RERA</SectionTitle>
                  {property.approvals?.length > 0 && (
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {property.approvals.map((a) => (
                        <li key={a.id} className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white"><ShieldCheck className="h-5 w-5" /></span>
                          <span><span className="block font-extrabold uppercase text-emerald-800">{approvalText(a)}</span><span className="block text-xs text-body">{a.name}</span></span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <ReraBox rera={info?.rera} name={property.reraName} />
                </section>
              )}

              <PropertyPanels property={property} info={info} />

              <Reveal as="section" id="location" className={card}>
                <SectionTitle>Location</SectionTitle>
                <p className="flex items-start gap-2 text-sm text-body">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {[property.address, property.locality, property.city, property.pincode].filter(Boolean).join(", ")}
                </p>
                <div className="mt-4 overflow-hidden rounded-2xl border border-slate-100 bg-slate-100">
                  <iframe
                    title={`Map of ${place}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=15&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-64 w-full sm:h-80"
                  />
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
                >
                  <Navigation className="h-4 w-4" /> Get directions
                </a>
                <Link href="/property-map" className="ml-2 mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary">
                  <MapPin className="h-4 w-4" /> Homes near here on the map
                </Link>
              </Reveal>

              <div className={card}>
                <PageQr type="properties" slug={property.slug} name={property.listerName || "HomiqueGuide"} title={`All properties by ${property.listerName || "HomiqueGuide"}`} text="Scan to see every live property of this lister, with photos and prices. Download the card to print or share it." />
                <Link href={`/listed-by/${property.id}`} rel="nofollow" prefetch={false} className="btn-shine mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary-hover">See all their properties <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
              </div>

              <div className="flex items-center justify-between px-1">
                <Link href="/properties" className="text-sm font-semibold text-primary hover:text-primary-hover">← All properties</Link>
                <PropertyActions variant="report" region={REGION} slug={property.slug} propertyId={property.id} title={property.title} />
              </div>
            </div>
          </div>

          {similar.length > 0 && (
            <Reveal as="section" className="mt-12 px-4 sm:px-0">
              <div className="mb-5 flex items-end justify-between">
                <h2 className="text-2xl font-extrabold tracking-tight text-heading">Similar properties{property.city ? ` in ${property.city}` : ""}</h2>
                <Link href={dealHref(deal, property.citySlug)} className="hidden text-sm font-semibold text-primary sm:block">View all</Link>
              </div>
              <div className="no-scrollbar -mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
                {similar.map((p) => <div key={p.id} className="w-72 shrink-0 snap-start"><ListingCard p={p} compact /></div>)}
              </div>
            </Reveal>
          )}
        </div>
      </div>

      <RelatedContent showListings={!similar.length} purpose={isRent ? "rent" : "buy"} blog={isRent ? ["renting"] : ["buying", "home-loans"]} />
      <FaqWithGuide faqs={propertyFaqs({ title: property.title, price: priceLabel(property), priceTitle, place, status, isRent, isProject })} />
      <CtaBanner />
      <RecordView property={{ slug: property.slug, title: property.title, price: priceLabel(property), place, cover: property.coverUrl || "", purpose: property.purpose }} />
    </>
  );
}
