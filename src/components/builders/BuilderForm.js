"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { siteFetch } from "@/lib/account";
import { trackEvent } from "@/lib/analytics";
import { checkPerson, mobile } from "@/components/packages/fields";

const box = "mt-1.5 w-full rounded-lg border bg-white px-3.5 py-3 text-base text-slate-900 placeholder:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--b-strong)]";
function Field({ k, label, error, as: Tag = "input", children, ...p }) {
  return (
    <div>
      <label htmlFor={`bf-${k}`} className="text-sm font-semibold text-slate-900">{label}</label>
      <Tag id={`bf-${k}`} name={k} aria-invalid={Boolean(error)} aria-describedby={error ? `bf-${k}-e` : undefined} className={`${box} ${error ? "border-red-600" : "border-slate-300"}`} {...p}>{children}</Tag>
      {error && <p id={`bf-${k}-e`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}

// Enquiry to the builder. `project` is the page the visitor is on, if any.
export default function BuilderForm({ builder, projects, project = "" }) {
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
      <CheckCircle2 aria-hidden="true" className="mx-auto h-12 w-12 text-[var(--b-strong)]" />
      <h3 className="mt-4 text-xl font-extrabold text-slate-900">Enquiry Sent</h3>
      <p className="mx-auto mt-2 max-w-sm">{builder.name} will call or email you. For a quick answer, call the number on this page.</p>
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      {errors.form && <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{errors.form}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field k="name" label="Full Name" autoComplete="name" error={errors.name} />
        <Field k="phone" label="Mobile Number" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210…" error={errors.phone} />
      </div>
      <Field k="email" label="Email" type="email" autoComplete="email" spellCheck={false} error={errors.email} />
      {projects.length > 0 && <Field k="project" label="Project" as="select" defaultValue={project} autoComplete="off"><option value="">Any project</option>{projects.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}</Field>}
      <Field k="query" label="Message (Optional)" as="textarea" rows={3} maxLength={1000} autoComplete="off" />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0" />
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-6"><input id="bf-consent" name="consent" type="checkbox" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "bf-consent-e" : undefined} className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--b-strong)]" /><span>I agree that {builder.name} and HomiqueGuide may call, message or email me about this enquiry.</span></label>
        {errors.consent && <p id="bf-consent-e" className="mt-1 text-sm text-red-700">{errors.consent}</p>}
      </div>
      <button type="submit" disabled={state === "sending"} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[var(--b)] px-5 font-bold text-[var(--b-ink)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--b-strong)] disabled:opacity-70">{state === "sending" ? <><Loader2 aria-hidden="true" className="h-5 w-5 animate-spin motion-reduce:animate-none" /> Sending…</> : "Send Enquiry"}</button>
    </form>
  );
}
