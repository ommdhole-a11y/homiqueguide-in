"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { createSiteApi } from "@/lib/api";
import { trackEvent } from "@/lib/analytics";
import { useCity } from "@/components/city/CityProvider";

const api = createSiteApi("India");
const TOPICS = ["Buy a property", "Rent a property", "Sell or rent out my property", "Dealer or builder", "Help with my account", "Report a listing", "Something else"];
const input = "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-heading outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10";

export default function ContactForm({ topics = TOPICS, source = "contact" }) {
  const { city } = useCity();
  const [topic, setTopic] = useState(topics[0]);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | done
  const [name, setName] = useState("");

  async function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const phone = String(f.phone || "").replace(/[\s-]/g, "").replace(/^(\+91|0)/, "");
    const bad = {};
    if (String(f.name).trim().length < 2) bad.name = "Enter your name.";
    if (!/^[6-9]\d{9}$/.test(phone)) bad.phone = "Enter a 10 digit mobile number.";
    if (!/^\S+@\S+\.\S{2,}$/.test(String(f.email).trim())) bad.email = "Enter a valid email address.";
    if (String(f.message).trim().length < 5) bad.message = "Tell us a little about what you need.";
    setErrors(bad);
    if (Object.keys(bad).length) { document.getElementById(`cf-${Object.keys(bad)[0]}`)?.focus(); return; }
    setState("sending");
    try {
      await api.submitLead({ name: f.name.trim(), email: f.email.trim(), phone: `+91${phone}`, subject: topic, message: `${f.message.trim()}${f.city?.trim() ? `\nCity: ${f.city.trim()}` : ""}`, source });
      trackEvent("generate_lead", { lead_source: source === "contact" ? "contact_form" : source });
      setName(f.name.trim().split(" ")[0]);
      setState("done");
    } catch (err) {
      setErrors({ form: err.message || "Your message was not sent. Please try again or call us." });
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="py-10 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><CheckCircle2 className="h-9 w-9" /></span>
        <h3 className="mt-4 text-xl font-extrabold text-heading">Thank you, {name}. We have your message.</h3>
        <p className="mt-2 text-sm text-body">Our team will call or email you. For something urgent, call +91 8878025649.</p>
        <button type="button" onClick={() => setState("idle")} className="mt-5 text-sm font-bold text-primary hover:underline">Send another message</button>
      </div>
    );
  }
  const Field = ({ k, label, optional, ...p }) => (
    <div>
      <label htmlFor={`cf-${k}`} className="text-sm font-semibold text-heading">{label}{optional && <span className="font-normal text-muted"> (optional)</span>}</label>
      <input id={`cf-${k}`} name={k} aria-invalid={Boolean(errors[k])} aria-describedby={errors[k] ? `cf-${k}-e` : undefined} className={`${input} ${errors[k] ? "border-red-400" : "border-slate-200"}`} {...p} />
      {errors[k] && <p id={`cf-${k}-e`} className="mt-1 text-xs font-medium text-red-600">{errors[k]}</p>}
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {errors.form && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errors.form}</p>}
      <fieldset>
        <legend className="text-sm font-semibold text-heading">What is this about?</legend>
        <div className="mt-2 flex flex-wrap gap-2">{topics.map((t) => <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${topic === t ? "bg-primary text-white shadow-md shadow-primary/25" : "bg-slate-100 text-body hover:bg-primary-light hover:text-primary"}`}>{t}</button>)}</div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        {Field({ k: "name", label: "Your name", autoComplete: "name", placeholder: "Full name" })}
        {Field({ k: "phone", label: "Mobile number", type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "10 digit number" })}
        {Field({ k: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" })}
        {Field({ k: "city", label: "City", optional: true, defaultValue: city?.name || "", key: city?.slug || "all", placeholder: "e.g. Nagpur" })}
      </div>
      <div>
        <label htmlFor="cf-message" className="text-sm font-semibold text-heading">Your message</label>
        <textarea id="cf-message" name="message" rows={4} maxLength={2000} aria-invalid={Boolean(errors.message)} className={`${input} ${errors.message ? "border-red-400" : "border-slate-200"}`} placeholder="Tell us the area, budget or the problem you face" />
        {errors.message && <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>}
      </div>
      <button type="submit" disabled={state === "sending"} className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-hover disabled:opacity-60">{state === "sending" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />} {state === "sending" ? "Sending…" : "Send message"}</button>
      <p className="text-center text-xs text-muted">We use these details only to answer you. See our <a href="/privacy-policy" className="underline">privacy policy</a>.</p>
    </form>
  );
}
