"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { siteFetch } from "@/lib/account";
import { trackEvent } from "@/lib/analytics";

const input = "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-heading outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

// Sends the enquiry to the listing's owner or agent. If the visitor is signed in
// to their HomiqueGuide account it also appears under "My enquiries".
const VISITOR_KEY = "hq_visitor";

export default function EnquiryForm({ region, slug, ownerListing, hideTitle = false, listerName = "" }) {
  const [f, setF] = useState({ name: "", phone: "", email: "", message: "", wantsVisit: false, preferredDate: "", consent: false, website: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const [fields, setFields] = useState({});
  // Fill in name and mobile the visitor already gave on this device.
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(VISITOR_KEY) || "null");
      if (v) setF((s) => ({ ...s, name: s.name || v.name || "", phone: s.phone || v.phone || "" }));
    } catch {}
  }, []);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setFields({});
    try {
      const r = await siteFetch(`/public/${region}/properties/${slug}/enquiry`, { method: "POST", body: f });
      trackEvent("generate_lead", { lead_source: "property_enquiry", property_slug: slug, site_visit: !!f.wantsVisit });
      setDone(r.message);
      try {
        localStorage.setItem(VISITOR_KEY, JSON.stringify({ name: f.name, phone: f.phone }));
      } catch {}
    } catch (err) {
      setError(err.message);
      setFields(err.fields || {});
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-xl bg-emerald-50 p-5 text-sm text-emerald-800">
        <CheckCircle2 className="mb-2 h-6 w-6" />
        {done}
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      {!hideTitle && <h3 className="font-semibold text-heading">{ownerListing ? "Contact the owner / agent" : "Enquire about this property"}</h3>}
      {hideTitle && <p className="text-sm text-body">Leave your details and {listerName && !/homiqueguide/i.test(listerName) ? listerName.split(/\s+/)[0] : "the lister"} will get back to you. Tick “site visit” to pick a day.</p>}
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <div>
        <label htmlFor="enq-name" className="sr-only">Your name</label>
        <input id="enq-name" className={input} placeholder="Your name" value={f.name} onChange={set("name")} autoComplete="name" required />
        {fields.name && <p className="mt-1 text-xs text-red-600">{fields.name}</p>}
      </div>
      <div>
        <label htmlFor="enq-phone" className="sr-only">Mobile number</label>
        <input id="enq-phone" className={input} type="tel" placeholder="Mobile number" value={f.phone} onChange={set("phone")} autoComplete="tel" required />
        {fields.phone && <p className="mt-1 text-xs text-red-600">{fields.phone}</p>}
      </div>
      <div>
        <label htmlFor="enq-email" className="sr-only">Email (optional)</label>
        <input id="enq-email" className={input} type="email" placeholder="Email (optional)" value={f.email} onChange={set("email")} autoComplete="email" />
        {fields.email && <p className="mt-1 text-xs text-red-600">{fields.email}</p>}
      </div>
      <div>
        <label htmlFor="enq-msg" className="sr-only">Message</label>
        <textarea id="enq-msg" className={`${input} min-h-[80px]`} placeholder="I'm interested in this property…" value={f.message} onChange={set("message")} maxLength={1000} />
      </div>
      <label className="flex items-center gap-2 text-sm text-body">
        <input type="checkbox" checked={f.wantsVisit} onChange={set("wantsVisit")} className="h-4 w-4 accent-[#6633EC]" />
        I&apos;d like a site visit
      </label>
      {f.wantsVisit && (
        <div>
          <label htmlFor="enq-date" className="mb-1 block text-xs text-muted">Preferred date</label>
          <input id="enq-date" className={input} type="date" min={today} value={f.preferredDate} onChange={set("preferredDate")} />
        </div>
      )}
      {/* Honeypot: hidden from people, filled by bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enq-website">Website</label>
        <input id="enq-website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
      </div>
      <label className="flex items-start gap-2 text-xs text-body">
        <input type="checkbox" checked={f.consent} onChange={set("consent")} className="mt-0.5 h-4 w-4 accent-[#6633EC]" />
        <span>I agree to share my details with the owner/agent of this property and to be contacted by call, SMS or WhatsApp about it.</span>
      </label>
      {fields.consent && <p className="text-xs text-red-600">{fields.consent}</p>}
      <button type="submit" disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover disabled:opacity-60">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />} Send enquiry
      </button>
    </form>
  );
}
