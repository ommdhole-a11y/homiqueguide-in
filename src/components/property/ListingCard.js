import Link from "next/link";
import { Building2, Home, KeyRound, LandPlot, MapPin, ShieldCheck, Store, Users } from "lucide-react";
import { imageSmall, imageSrcSet } from "@/lib/api";
import { shortInr } from "@/lib/utils";
import { PRICE_LABEL } from "@/lib/smart";
import SaveButton from "./SaveButton";

const BADGE = { sale: "For sale", rent: "For rent", project: "New project" };
const kindOf = (p) => (p.category === "land" ? LandPlot : p.category === "commercial" ? Store : p.purpose === "project" ? Building2 : p.purpose === "rent" ? KeyRound : Home);
export const TENANT_TEXT = { family: "Only family", bachelors: "Bachelors", boys: "Only boys", girls: "Only girls", couples: "Couples", students: "Students", professionals: "Working people", company: "Company lease", any: "Anyone" };
export const approvalText = (a) => (a.id === "na" ? "NA order" : a.id === "bank" ? "Bank loan" : `${a.short} approved`);

// The one listing card for the whole site. `compact` is for sliders; `copy` marks
// the repeats an endless slider adds, which keyboards and screen readers skip.
// The title link covers the card; the heart sits above it.
export default function ListingCard({ p, compact = false, eager = false, copy = false }) {
  const Kind = kindOf(p);
  const tabIndex = copy ? -1 : undefined;
  const unit = p.areaUnit === "sqft" || !p.areaUnit ? "sq.ft" : p.areaUnit;
  const label = PRICE_LABEL[p.priceLabel];
  const project = p.purpose === "project";
  const facts = project
    ? [p.configurations?.join(", "), p.builderName]
    : [p.bhk != null && p.category !== "land" ? (Number(p.bhk) === 0 ? "Studio" : `${p.bhk} BHK`) : "", p.area != null ? `${p.area} ${unit}` : "", p.type === "Apartment" ? "Flat" : p.type];
  const price = !p.price ? "Price on request" : project && p.priceMax ? `${shortInr(p.price)} – ${shortInr(p.priceMax)}` : shortInr(p.price);
  const tenants = p.purpose === "rent" && p.preferredTenants && p.preferredTenants !== "any" ? TENANT_TEXT[p.preferredTenants] : "";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_6px_20px_-10px_rgba(27,20,102,0.25)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_48px_-20px_rgba(102,51,236,0.4)] motion-reduce:transform-none">
      <div className="relative aspect-[8/5] shrink-0 overflow-hidden bg-slate-900">
        {p.coverUrl ? (
          <>
            {/* Whole photo, never cropped: a blurred copy fills the frame. */}
            <img src={imageSmall(p.coverUrl)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
            <img src={imageSmall(p.coverUrl)} srcSet={imageSrcSet(p.coverUrl)} sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" alt={p.coverAlt || p.title} loading={eager ? "eager" : "lazy"} className="relative h-full w-full object-contain transition duration-500 group-hover:scale-105" />
          </>
        ) : <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary-light to-slate-50"><Building2 className="h-14 w-14 text-primary/30" /></div>}
        {p.featured && <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow">Featured</span>}
        {p.approvals?.length > 0 && <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold uppercase text-white shadow"><ShieldCheck className="h-3.5 w-3.5" /> {approvalText(p.approvals[0])}{p.approvals.length > 1 ? ` +${p.approvals.length - 1}` : ""}</span>}
      </div>
      <div className={`flex flex-1 flex-col ${compact ? "p-4" : "p-4 sm:p-5"}`}>
        <p className="flex min-w-0 items-center gap-1 text-xs text-muted"><MapPin className="h-3.5 w-3.5 shrink-0" /> <span className="truncate">{[p.locality, p.city].filter(Boolean).join(", ") || p.location}</span>{p.distanceKm > 0 && <span className="ml-auto shrink-0 font-semibold text-primary">{p.distanceKm < 10 ? p.distanceKm : Math.round(p.distanceKm)} km</span>}</p>
        <h3 className={`mt-1.5 line-clamp-2 font-bold leading-snug text-heading transition group-hover:text-primary ${compact ? "text-[15px]" : "text-base"}`}><Link href={`/properties/${p.slug}`} tabIndex={tabIndex} className="after:absolute after:inset-0 after:rounded-3xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-primary">{p.title}</Link></h3>
        <p className="mt-1.5 truncate text-sm text-muted">{facts.filter(Boolean).join(" · ")}</p>
        {tenants && <p className="mt-1.5 inline-flex w-fit items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-700"><Users className="h-3 w-3" /> {tenants}</p>}
        <div className="mt-auto pt-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary-light px-3 py-1.5 text-xs font-bold text-primary"><Kind className="h-4 w-4" aria-hidden="true" /> {BADGE[p.purpose] || "Property"}</span>
            <div className="min-w-0 text-right">
              <p className={`font-extrabold leading-tight text-heading ${price.length > 12 ? "text-sm" : compact ? "text-lg" : "text-xl"}`}>{price}{p.purpose === "rent" && p.price ? <span className="text-xs font-medium text-muted"> /mo</span> : null}</p>
              {label && !compact && <p className={`text-xs font-semibold ${label.tone}`}>{label.text}</p>}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-200 pt-2.5">
            <SaveButton id={p.id} title={p.title} tabIndex={tabIndex} />
            <span aria-hidden="true" className="inline-flex min-h-10 items-center rounded-xl bg-primary px-4 text-sm font-bold text-white transition group-hover:bg-secondary">View details</span>
          </div>
        </div>
      </div>
    </article>
  );
}
