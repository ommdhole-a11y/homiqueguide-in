import Link from "next/link";
import { Building2, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { imageSmall, imageSrcSet } from "@/lib/api";
import { shortInr } from "@/lib/utils";
import { trustTone, PRICE_LABEL } from "@/lib/smart";

const BADGE = { sale: "For sale", rent: "For rent", project: "New project" };
export default function ListingCard({ p }) {
  const unit = p.areaUnit === "sqft" || !p.areaUnit ? "sq.ft" : p.areaUnit;
  const label = PRICE_LABEL[p.priceLabel];
  return (
    <Link href={`/properties/${p.slug}`} className="group block h-full overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
        {p.coverUrl ? (
          <>
            <img src={imageSmall(p.coverUrl)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
            <img src={imageSmall(p.coverUrl)} srcSet={imageSrcSet(p.coverUrl)} sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" alt={p.coverAlt || p.title} loading="lazy" className="relative h-full w-full object-contain transition duration-500 group-hover:scale-105" />
          </>
        ) : <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary-light to-slate-50"><Building2 className="h-14 w-14 text-primary/30" /></div>}
        <span className="absolute left-3 top-3 flex gap-1.5">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow">{BADGE[p.purpose] || "Property"}</span>
          {p.featured && <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-amber-950 shadow">Featured</span>}
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="flex min-w-0 items-center gap-1 text-xs text-muted"><MapPin className="h-3.5 w-3.5 shrink-0" /> <span className="truncate">{[p.locality, p.city].filter(Boolean).join(", ")}</span></p>
          <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ring-1 ${trustTone(p.trustScore)}`}><ShieldCheck className="h-3 w-3" /> Trust {p.trustScore}</span>
        </div>
        <h3 className="mt-1 line-clamp-2 font-bold text-heading transition group-hover:text-primary">{p.title}</h3>
        <p className="mt-1.5 text-sm text-muted">{[p.bhk != null ? `${p.bhk} BHK` : "", p.area != null ? `${p.area} ${unit}` : "", p.type === "Apartment" ? "Flat" : p.type].filter(Boolean).join(" · ")}</p>
        <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-3">
          <div>
            <p className="text-lg font-extrabold text-heading">{p.price ? shortInr(p.price) : "Price on request"}{p.purpose === "rent" && p.price ? <span className="text-xs font-medium text-muted"> /mo</span> : null}</p>
            {label && <p className={`text-xs font-semibold ${label.tone}`}>{label.text}</p>}
          </div>
          <span className="inline-flex items-center gap-1 rounded-xl bg-primary-light px-3 py-1.5 text-xs font-bold text-primary transition group-hover:bg-primary group-hover:text-white">View <ArrowRight className="h-3.5 w-3.5" /></span>
        </div>
      </div>
    </Link>
  );
}
