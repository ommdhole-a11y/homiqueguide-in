"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { AUDIENCE, AUDIENCES } from "@/data/packages";
import { siteFetch } from "@/lib/account";
import { trackEvent } from "@/lib/analytics";
import { Field, checkPerson, mobile, readChoice } from "./fields";


// Callback request (everyone), quote request (builders),
// and the enquiry form on a broker's own page (dealer = page address).
export default function PackageForm({ audience = "", dealer = "", submitLabel }) {
  const [old, setOld] = useState({});
  const [plan, setPlan] = useState("");
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  useEffect(() => {
    setOld(readChoice());
    const on = (e) => { setPlan(e.detail); setOld(readChoice()); };
    window.addEventListener("hq-plan", on);
    return () => window.removeEventListener("hq-plan", on);
  }, []);

  async function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const bad = checkPerson(f);
    if (!dealer && !audience && !f.category) bad.category = "Choose one.";
    if (!f.consent) bad.consent = "Please tick the box so we can contact you.";
    setErrors(bad);
    if (Object.keys(bad).length) { document.getElementById(`pf-${Object.keys(bad)[0]}`)?.focus(); return; }
    setState("sending");
    const who = audience || f.category;
    const choice = old.who === who ? [old.goal, old.type].filter(Boolean).join(", ") : "";
    try {
      await siteFetch("/public/india/callback", { method: "POST", body: {
        ...f, phone: `+91${mobile(f.phone)}`, consent: true, category: who, dealer, choice: [plan && `Package: ${plan}`, f.projects && `Projects: ${f.projects}`, choice].filter(Boolean).join(". "),
      } });
      trackEvent("generate_lead", { lead_source: dealer ? "dealer_page" : `packages_${who}` });
      setState("done");
    } catch (err) {
      setErrors({ ...err.fields, form: err.message });
      setState("idle");
    }
  }
  if (state === "done") return (
    <div role="status" className="py-10 text-center">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><CheckCircle2 className="h-9 w-9" /></span>
      <h3 className="mt-4 text-xl font-extrabold text-heading">We have your request</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-body">{dealer ? "You will get a call or message soon." : "Our team will call or email you. For something urgent, call +91 8878025649."}</p>
    </div>
  );
  const F = (p) => Field({ id: "pf", error: errors[p.k], ...p });
  return (
    <form key={`${old.name || "new"}${old.who || ""}`} onSubmit={submit} noValidate className="space-y-5">
      {errors.form && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errors.form}</p>}
      {plan && <p className="rounded-xl bg-primary-light px-4 py-3 text-sm font-semibold text-primary">Package: {plan}</p>}
      <div className="grid gap-5 sm:grid-cols-2">
        {F({ k: "name", label: "Full name", autoComplete: "name", defaultValue: old.name })}
        {F({ k: "phone", label: "Mobile number", type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "10 digit number", defaultValue: old.phone })}
        {F({ k: "email", label: "Email", type: "email", autoComplete: "email", defaultValue: old.email })}
        {F({ k: "city", label: "City", autoComplete: "address-level2", defaultValue: old.city })}
        {!audience && !dealer && F({ k: "category", label: "I am a", as: "select", defaultValue: old.who || "", children: [<option key="" value="">Choose</option>, ...AUDIENCES.map((k) => <option key={k} value={k}>{AUDIENCE[k].short}</option>)] })}
        {audience === "developer" && F({ k: "projects", label: "How many projects?", as: "select", children: ["One", "Two or three", "More than three"].map((x) => <option key={x}>{x}</option>) })}
      </div>
      {F({ k: "query", label: "What do you need?", optional: true, as: "textarea", rows: 3, maxLength: 1000 })}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0" />
      <div>
        <label className="flex items-start gap-3 text-sm leading-6 text-body"><input id="pf-consent" name="consent" type="checkbox" aria-invalid={Boolean(errors.consent)} className="mt-1 h-4 w-4 shrink-0 accent-[#6633EC]" /><span>{dealer ? "I agree that this broker and HomiqueGuide may call, message or email me about this enquiry." : "I agree that HomiqueGuide may call, message or email me about this request."} See the <a href="/privacy-policy" className="font-semibold text-primary underline">privacy policy</a>.</span></label>
        {errors.consent && <p className="mt-1 text-xs font-medium text-red-600">{errors.consent}</p>}
      </div>
      <button type="submit" disabled={state === "sending"} className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-hover disabled:opacity-60">{state === "sending" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />} {state === "sending" ? "Sending…" : submitLabel || "Request a callback"}</button>
    </form>
  );
}
