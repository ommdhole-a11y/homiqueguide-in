"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { siteFetch } from "@/lib/account";
import { trackEvent } from "@/lib/analytics";
import { Field as Base, checkPerson, mobile } from "@/components/packages/fields";

const Field = (p) => <Base id="bf" {...p} />;

// Enquiry to a builder, about one of their projects or any of them.
export default function BuilderForm({ builder, projects }) {
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  async function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const { city, ...bad } = checkPerson(f); // the city is not asked here
    if (!f.consent) bad.consent = "Tick the box so they can contact you.";
    setErrors(bad);
    if (Object.keys(bad).length) return document.getElementById(`bf-${Object.keys(bad)[0]}`)?.focus();
    setState("sending");
    try {
      await siteFetch("/public/india/callback", { method: "POST", body: { builder: builder.slug, project: f.project, name: f.name, phone: `+91${mobile(f.phone)}`, email: f.email, query: f.query, website: f.website, consent: true } });
      trackEvent("generate_lead", { lead_source: "builder_page" });
      setState("done");
    } catch (err) {
      setErrors({ ...err.fields, form: err.message });
      setState("idle");
    }
  }
  if (state === "done") return (
    <div role="status" className="py-12 text-center">
      <CheckCircle2 aria-hidden="true" className="mx-auto h-12 w-12 text-emerald-600" />
      <h3 className="mt-4 text-xl font-extrabold text-heading">Enquiry sent</h3>
      <p className="mx-auto mt-2 max-w-sm text-body">{builder.name} will call or email you. For a quick answer, call the number on this page.</p>
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className="mt-5 grid gap-4">
      {errors.form && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errors.form}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field k="name" label="Full name" autoComplete="name" error={errors.name} />
        <Field k="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210…" error={errors.phone} />
        <Field k="email" label="Email" type="email" autoComplete="email" spellCheck={false} error={errors.email} />
        {projects.length > 0 && <Field k="project" label="Project" as="select" autoComplete="off"><option value="">Any project</option>{projects.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}</Field>}
      </div>
      <Field k="query" label="Message" optional as="textarea" rows={3} maxLength={1000} autoComplete="off" />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0" />
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-body"><input id="bf-consent" name="consent" type="checkbox" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "bf-consent-e" : undefined} className="mt-0.5 h-5 w-5 shrink-0 accent-primary" /><span>I agree that {builder.name} and HomiqueGuide may call, message or email me about this enquiry.</span></label>
        {errors.consent && <p id="bf-consent-e" className="mt-1 text-xs font-medium text-red-600">{errors.consent}</p>}
      </div>
      <button type="submit" disabled={state === "sending"} className="btn-shine inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 font-bold text-white hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-70">{state === "sending" ? <><Loader2 aria-hidden="true" className="h-5 w-5 animate-spin motion-reduce:animate-none" /> Sending…</> : "Send enquiry"}</button>
    </form>
  );
}
