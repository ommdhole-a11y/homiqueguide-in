import { AlertTriangle, CalendarDays, FileQuestion, Gauge } from "lucide-react";
import { shortInr } from "@/lib/utils";
import BookSlots from "./BookSlots";
import { ChatOwner, OfferButton, ProjectAsk } from "./PropertySmart";

const card = "rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_2px_16px_rgba(15,23,42,0.05)] sm:p-7";
const Title = ({ Icon, children }) => <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold tracking-tight text-heading sm:text-2xl"><Icon className="h-6 w-6 text-primary" /> {children}</h2>;
const day = (s) => (s ? new Date(`${String(s).slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "");
const RERA = {
  unchecked: "Number given by the lister. We have not checked it yet.",
  verified: "Our team found this number on the state RERA site.",
  not_found: "Our team could not find this number on the state RERA site.",
  mismatch: "The details on the state RERA site do not match this listing.",
};

// What we know about the RERA number from the state site.
export function ReraBox({ rera, name = "RERA" }) {
  if (!rera) return null;
  return <div className={`mt-4 rounded-2xl p-4 text-sm ${rera.status === "verified" && !rera.delayed ? "bg-emerald-50 text-emerald-900" : rera.status === "unchecked" ? "bg-slate-50 text-body" : "bg-amber-50 text-amber-900"}`}><p className="font-bold">{name} {rera.number}{rera.delayed ? " · Delayed" : ""}</p><p className="mt-1">{RERA[rera.status] || RERA.unchecked}{rera.checkedAt ? ` Last checked ${day(rera.checkedAt)}.` : ""}{rera.delayed ? ` The completion date on record was ${rera.completion}.` : ""}</p></div>;
}

export function ScamBanner() {
  return (
    <aside aria-label="Safety warning" className="rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
      <p className="flex items-center gap-2 font-bold"><AlertTriangle className="h-5 w-5" /> Do not pay before you visit</p>
      <p className="mt-1">Never pay a token, visit fee or gate pass charge, and never scan a QR code to “receive” money. If you lose money, call <a href="tel:1930" className="font-bold underline">1930</a> at once and report it on <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="font-bold underline">cybercrime.gov.in</a>. <a href="/safety-guide" className="font-bold underline">Safety guide</a></p>
    </aside>
  );
}

export default function PropertyPanels({ property, info }) {
  if (!info) return <ScamBanner />;
  const { price, slots, canChat, hasBrochure } = info;
  const per = property.purpose === "rent" ? "per sq ft a month" : "per sq ft";
  const pos = price.enough ? Math.min(96, Math.max(4, 50 + price.diffPct)) : 50;
  return (
    <>
      {property.price > 0 && property.purpose !== "project" && (
        <section id="fair-price" className={`${card} scroll-mt-32`}>
          <Title Icon={Gauge}>Fair price check</Title>
          {price.enough ? (
            <>
              <p className="text-sm text-body">This home is <strong className="text-heading">{shortInr(price.perSqft)} {per}</strong>. The middle rate of {price.samples} similar live homes in {price.place} is <strong className="text-heading">{shortInr(price.medianSqft)}</strong>, so it is {Math.abs(price.diffPct) < 1 ? "about the same" : `${Math.abs(price.diffPct)}% ${price.diffPct < 0 ? "lower" : "higher"}`}.</p>
              <div className="relative mt-5 h-3 rounded-full bg-gradient-to-r from-emerald-400 via-amber-300 to-red-400" aria-hidden="true"><span className="absolute -top-1.5 h-6 w-2 -translate-x-1/2 rounded-full bg-heading ring-2 ring-white" style={{ left: `${pos}%` }} /></div>
              <p className="mt-2 flex justify-between text-xs text-muted" aria-hidden="true"><span>Lower</span><span>Area rate</span><span>Higher</span></p>
            </>
          ) : <p className="text-sm text-body">There are not enough similar live homes nearby to compare this price. We show a rate only when we have at least five.</p>}
          <div className="mt-5"><OfferButton slug={property.slug} /></div>
        </section>
      )}

      {hasBrochure && <section id="ask" className={`${card} scroll-mt-32`}><Title Icon={FileQuestion}>Ask about this project</Title><p className="-mt-2 mb-4 text-sm text-body">Answers come only from the builder&apos;s brochure, with the page number.</p><ProjectAsk slug={property.slug} /></section>}

      {(slots.length > 0 || canChat) && (
        <section id="visit" className={`${card} scroll-mt-32`}>
          <Title Icon={CalendarDays}>Visit or ask the lister</Title>
          {slots.length > 0 && <BookSlots propertyId={property.id} slots={slots} />}
          {canChat && <div className={slots.length ? "mt-6 border-t border-slate-100 pt-5" : ""}><ChatOwner propertyId={property.id} /></div>}
        </section>
      )}
      <ScamBanner />
    </>
  );
}
