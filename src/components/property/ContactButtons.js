"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Phone, MessageSquareText, X, Loader2, ShieldCheck, UserRound, CalendarCheck } from "lucide-react";
import EnquiryForm from "@/components/property/EnquiryForm";
import { assetUrl } from "@/lib/api";
import { siteFetch } from "@/lib/account";
import { trackEvent } from "@/lib/analytics";

// WhatsApp's own green, used only for the WhatsApp button.
const WA = "bg-[#25D366] hover:bg-[#1ebe5a] text-white";
const VISITOR_KEY = "hq_visitor";

function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.56.94.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.24-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.45 9.43m8.04-17.47A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.3l5.7-1.5a11.33 11.33 0 0 0 5.77 1.47c6.27 0 11.37-5.1 11.37-11.36 0-3.04-1.18-5.89-3.33-8.04" />
    </svg>
  );
}

const digits = (phone) => String(phone || "").replace(/\D/g, "");
const pretty = (phone) => {
  const d = digits(phone);
  return d.length === 12 && d.startsWith("91") ? `+91 ${d.slice(2, 7)} ${d.slice(7)}` : phone;
};

// Pre-filled WhatsApp message: what the listing is, its price, size and place,
// and the page link (WhatsApp shows the link with the cover photo).
function whatsappText({ listerName, title, price, size, place, url }) {
  const hi = listerName && !/homiqueguide/i.test(listerName) ? `Hi ${listerName.split(/\s+/)[0]},` : "Hi,";
  return [
    `${hi} I found your property on HomiqueGuide and I'm interested.`,
    "",
    `*${title}*`,
    price && `💰 Price: ${price}`,
    size && `📐 Size: ${size}`,
    place && `📍 Location: ${place}`,
    "",
    `Photos & details: ${url}`,
    "",
    "Is it still available? Please share more details.",
  ]
    .filter((l) => l !== false && l !== undefined && l !== null)
    .join("\n");
}

// Call / WhatsApp / Enquire for a listing. WhatsApp opens straight away; Call
// shows the number after the visitor shares their name and mobile (or is
// signed in), which also tells the lister who reached out.
export default function ContactButtons({ region, slug, title, price, size, place, listerName, listerPhoto, listedBy, canCall, ownerListing, variant = "card" }) {
  const [dialog, setDialog] = useState(null); // 'call' | 'whatsapp' | null
  const [enquiry, setEnquiry] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", consent: false });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState({});
  const [contact, setContact] = useState(null);
  const url = typeof window !== "undefined" ? `${window.location.origin}/properties/${slug}` : "";

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(VISITOR_KEY) || "null");
      if (saved) setForm((f) => ({ ...f, name: saved.name || "", phone: saved.phone || "" }));
    } catch {}
  }, []);

  const go = (channel, c) => {
    trackEvent(channel === "call" ? "contact_call" : "contact_whatsapp", { property_slug: slug });
    if (channel === "call") {
      window.location.href = `tel:${c.phone}`;
      return;
    }
    const link = `https://api.whatsapp.com/send?phone=${digits(c.whatsapp)}&text=${encodeURIComponent(whatsappText({ listerName: c.name, title, price, size, place, url }))}`;
    const win = window.open(link, "_blank", "noopener");
    if (!win) window.location.href = link;
  };

  const request = async (channel, body) => {
    const r = await siteFetch(`/public/${region}/properties/${slug}/contact`, { method: "POST", body: { channel, ...body } });
    setContact(r.data);
    return r.data;
  };

  // WhatsApp opens straight away, no form: the lister sees the buyer's number
  // in the chat. A tab is opened inside the click so pop-up blockers allow it.
  const openWhatsApp = async () => {
    setError("");
    const tab = window.open("", "_blank");
    if (tab) tab.opener = null;
    setBusy("whatsapp");
    try {
      const c = contact || (await request("whatsapp", {}));
      trackEvent("contact_whatsapp", { property_slug: slug });
      const link = `https://api.whatsapp.com/send?phone=${digits(c.whatsapp)}&text=${encodeURIComponent(whatsappText({ listerName: c.name, title, price, size, place, url }))}`;
      if (tab) tab.location.href = link;
      else window.location.href = link;
    } catch (err) {
      if (tab) tab.close();
      // No WhatsApp number on the listing: send the buyer to the enquiry form.
      setEnquiry(true);
    } finally {
      setBusy(false);
    }
  };

  // Signed-in visitors with a mobile on file go straight through.
  const open = async (channel) => {
    if (channel === "whatsapp") return openWhatsApp();
    setError("");
    setFields({});
    if (contact) {
      setDialog(channel);
      go(channel, contact);
      return;
    }
    setBusy(channel);
    try {
      const c = await request(channel, {});
      setDialog(channel);
      go(channel, c);
    } catch {
      setDialog(channel);
    } finally {
      setBusy(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setFields({});
    try {
      const c = await request(dialog, form);
      try {
        localStorage.setItem(VISITOR_KEY, JSON.stringify({ name: form.name, phone: form.phone }));
      } catch {}
      go(dialog, c);
    } catch (err) {
      setError(err.message);
      setFields(err.fields || {});
    } finally {
      setBusy(false);
    }
  };

  const toEnquiry = () => setEnquiry(true);
  // Close the enquiry sheet with Escape; stop the page scrolling behind it.
  useEffect(() => {
    if (!enquiry && !dialog) return undefined;
    const esc = (e) => e.key === "Escape" && (setEnquiry(false), setDialog(null));
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [enquiry, dialog]);

  const role = listedBy === "owner" ? "Owner" : listedBy === "builder" ? "Builder" : listedBy === "admin" ? "HomiqueGuide" : "Agent";
  const input = "w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm text-heading outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

  const buttons =
    variant === "bar" ? (
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-6px_20px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl gap-2">
          {canCall && (
            <button type="button" onClick={() => open("call")} disabled={busy === "call"} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-primary px-3 py-3 text-sm font-semibold text-primary">
              {busy === "call" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Phone className="h-4 w-4" />} Call
            </button>
          )}
          {canCall && (
            <button type="button" onClick={() => open("whatsapp")} disabled={busy === "whatsapp"} className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-sm font-semibold ${WA}`}>
              {busy === "whatsapp" ? <Loader2 className="h-4 w-4 animate-spin" /> : <WhatsAppIcon className="h-4 w-4" />} WhatsApp
            </button>
          )}
          <button type="button" onClick={toEnquiry} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-3 text-sm font-semibold text-white">
            <MessageSquareText className="h-4 w-4" /> Enquire
          </button>
        </div>
      </div>
    ) : (
      <div className={variant === "inline" ? "" : "rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"}>
        {listerName && (
          <div className="mb-4 flex items-center gap-3">
            {listerPhoto ? <img src={assetUrl(listerPhoto)} alt="" className={listedBy === "builder" ? "h-12 w-16 rounded-xl bg-white object-contain p-1 ring-1 ring-slate-200" : "h-12 w-12 rounded-full object-cover ring-2 ring-primary/15"} /> : <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-light text-primary"><UserRound className="h-5 w-5" /></span>}
            <div className="min-w-0">
              <p className="text-xs text-muted">Posted by</p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold text-heading"><span className="min-w-0 [overflow-wrap:anywhere]">{listerName}</span> <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-body">{role}</span></p>
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          {canCall && (
            <button type="button" onClick={() => open("call")} disabled={busy === "call"} className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary px-4 py-3 text-sm font-semibold text-primary transition hover:bg-primary-light">
              {busy === "call" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Phone className="h-4 w-4" />} Call
            </button>
          )}
          {canCall && (
            <button type="button" onClick={() => open("whatsapp")} disabled={busy === "whatsapp"} className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${WA}`}>
              {busy === "whatsapp" ? <Loader2 className="h-4 w-4 animate-spin" /> : <WhatsAppIcon className="h-4 w-4" />} WhatsApp
            </button>
          )}
          <button type="button" onClick={toEnquiry} className="btn-shine col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-hover active:scale-[0.98]">
            <MessageSquareText className="h-4 w-4" /> Send enquiry / book site visit
          </button>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-muted"><ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Your number is shared only with this lister.</p>
      </div>
    );

  return (
    <>
      {buttons}
      {enquiry && createPortal(
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-900/50 backdrop-blur-[2px] sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="enquiry-title" onClick={(e) => e.target === e.currentTarget && setEnquiry(false)}>
          <div className="animate-sheet-up flex max-h-[92vh] w-full max-w-lg flex-col rounded-t-3xl bg-white shadow-2xl sm:animate-pop-in sm:rounded-3xl">
            <div className="flex items-start gap-3 border-b border-slate-100 px-6 pb-4 pt-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary"><CalendarCheck className="h-5 w-5" /></span>
              <div className="min-w-0 flex-1">
                <h2 id="enquiry-title" className="text-lg font-bold text-heading">Send enquiry / book a site visit</h2>
                <p className="line-clamp-1 text-sm text-muted">{title}{price ? ` · ${price}` : ""}</p>
              </div>
              <button type="button" onClick={() => setEnquiry(false)} aria-label="Close" className="rounded-lg p-1 hover:bg-slate-100"><X className="h-5 w-5 text-muted" /></button>
            </div>
            <div className="overflow-y-auto px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4">
              <EnquiryForm region={region} slug={slug} ownerListing={ownerListing} hideTitle listerName={listerName} />
            </div>
          </div>
        </div>,
        document.body
      )}
      {dialog && createPortal(
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-900/50 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="contact-title" onClick={(e) => e.target === e.currentTarget && setDialog(null)}>
          <div className="animate-sheet-up w-full max-w-md rounded-t-3xl bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-xl sm:animate-pop-in sm:rounded-2xl">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 id="contact-title" className="text-lg font-semibold text-heading">{dialog === "whatsapp" ? "Chat on WhatsApp" : "Call the lister"}</h2>
                <p className="mt-0.5 line-clamp-1 text-sm text-muted">{title}</p>
              </div>
              <button type="button" onClick={() => setDialog(null)} aria-label="Close" className="rounded-lg p-1 hover:bg-slate-100"><X className="h-5 w-5 text-muted" /></button>
            </div>

            {contact ? (
              <div className="space-y-3">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs text-muted">{contact.name || "Lister"}</p>
                  <p className="text-xl font-bold tracking-wide text-heading">{pretty(dialog === "whatsapp" ? contact.whatsapp : contact.phone)}</p>
                </div>
                {dialog === "whatsapp" ? (
                  <button type="button" onClick={() => go("whatsapp", contact)} className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold ${WA}`}>
                    <WhatsAppIcon /> Open WhatsApp with property details
                  </button>
                ) : (
                  <a href={`tel:${contact.phone}`} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white">
                    <Phone className="h-4 w-4" /> Call now
                  </a>
                )}
                <p className="text-xs text-muted">Tell them you found the property on HomiqueGuide. Never pay a token amount before visiting the property.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-3" noValidate>
                <p className="text-sm text-body">Share your name and mobile to see the number. The lister also gets your details so they can reach you.</p>
                {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
                <div>
                  <label htmlFor="ct-name" className="sr-only">Your name</label>
                  <input id="ct-name" className={input} placeholder="Your name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  {fields.name && <p className="mt-1 text-xs text-red-600">{fields.name}</p>}
                </div>
                <div>
                  <label htmlFor="ct-phone" className="sr-only">Mobile number</label>
                  <input id="ct-phone" className={input} type="tel" inputMode="tel" placeholder="Mobile number" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  {fields.phone && <p className="mt-1 text-xs text-red-600">{fields.phone}</p>}
                </div>
                <label className="flex items-start gap-2 text-xs text-body">
                  <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-0.5 h-4 w-4 accent-[#6633EC]" />
                  <span>I agree to share my name and mobile with the lister of this property and to be contacted about it.</span>
                </label>
                {fields.consent && <p className="text-xs text-red-600">{fields.consent}</p>}
                <button type="submit" disabled={busy} className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60 ${dialog === "whatsapp" ? WA : "bg-primary text-white"}`}>
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : dialog === "whatsapp" ? <WhatsAppIcon className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
                  {dialog === "whatsapp" ? "Continue to WhatsApp" : "Show number"}
                </button>
              </form>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
