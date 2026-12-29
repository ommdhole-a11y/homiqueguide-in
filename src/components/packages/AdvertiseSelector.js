"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Building2, Handshake, Home, KeyRound, Loader2 } from "lucide-react";
import { AUDIENCE, AUDIENCES, packagePath } from "@/data/packages";
import { trackEvent } from "@/lib/analytics";
import { useCity } from "@/components/city/CityProvider";
import { Field, checkPerson, readChoice, saveChoice } from "./fields";

const WHO = { owner: Home, agent: KeyRound, developer: Building2, partner: Handshake };

// First step of /advertise-with-us: who you are, what you want, how to reach
// you. Then the page for that group opens with the answers kept.
export default function AdvertiseSelector() {
  const router = useRouter();
  const { city } = useCity();
  const [who, setWho] = useState("owner");
  const [goal, setGoal] = useState(AUDIENCE.owner.goals[0]);
  const [type, setType] = useState(AUDIENCE.owner.types[0]);
  const [old, setOld] = useState({});
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const c = readChoice();
    setOld(c);
    if (AUDIENCE[c.who]) { setWho(c.who); setGoal(c.goal || AUDIENCE[c.who].goals[0]); if (c.type) setType(c.type); }
  }, []);
  const a = AUDIENCE[who];
  const change = (k) => { setWho(k); setGoal(AUDIENCE[k].goals[0]); setType(AUDIENCE[k].types[0] || ""); };

  function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const bad = checkPerson(f);
    setErrors(bad);
    if (Object.keys(bad).length) { document.getElementById(`adv-${Object.keys(bad)[0]}`)?.focus(); return; }
    saveChoice({ who, goal, type: a.types.length ? type : "", name: f.name.trim(), phone: f.phone.trim(), email: f.email.trim(), city: f.city.trim() });
    trackEvent("package_category_selected", { audience: who, goal });
    setBusy(true);
    router.push(`${packagePath(who)}#packages`);
  }
  const chip = (on) => `rounded-full px-3.5 py-2 text-sm font-semibold transition ${on ? "bg-primary text-white" : "bg-slate-100 text-body hover:bg-primary-light hover:text-primary"}`;
  const key = `${old.name || ""}${city?.slug || ""}`;
  return (
    <form onSubmit={submit} noValidate className="rounded-[1.75rem] bg-white p-5 text-heading shadow-2xl shadow-black/30 sm:p-6">
      <fieldset>
        <legend className="font-extrabold">I am a</legend>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {AUDIENCES.map((k) => { const Icon = WHO[k]; return <button key={k} type="button" aria-pressed={who === k} onClick={() => change(k)} className={`flex items-center gap-2.5 rounded-2xl border-2 px-3 py-3 text-left text-sm font-bold transition ${who === k ? "border-primary bg-primary-light text-primary" : "border-slate-100 text-heading hover:border-primary/40"}`}><Icon className="h-5 w-5 shrink-0" /> {AUDIENCE[k].label}</button>; })}
        </div>
      </fieldset>
      <fieldset className="mt-5">
        <legend className="text-sm font-semibold">I want to</legend>
        <div className="mt-2 flex flex-wrap gap-2">{a.goals.map((g) => <button key={g} type="button" aria-pressed={goal === g} onClick={() => setGoal(g)} className={chip(goal === g)}>{g}</button>)}</div>
      </fieldset>
      {a.types.length > 0 && <fieldset className="mt-4"><legend className="text-sm font-semibold">Property type</legend><div className="mt-2 flex flex-wrap gap-2">{a.types.map((t) => <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={chip(type === t)}>{t}</button>)}</div></fieldset>}
      <div key={key} className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field id="adv" k="name" label="Name" autoComplete="name" defaultValue={old.name} error={errors.name} />
        <Field id="adv" k="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" defaultValue={old.phone} error={errors.phone} />
        <Field id="adv" k="email" label="Email" type="email" autoComplete="email" defaultValue={old.email} error={errors.email} />
        <Field id="adv" k="city" label="City" autoComplete="address-level2" defaultValue={old.city || city?.name || ""} error={errors.city} />
      </div>
      <button type="submit" disabled={busy} className="btn-shine mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-hover disabled:opacity-70">{busy ? <Loader2 className="h-5 w-5 animate-spin" /> : null} Show me packages {!busy && <ArrowRight className="h-5 w-5" />}</button>
      <p className="mt-3 text-center text-xs text-muted">Your details stay in this browser tab until you ask us to call.</p>
    </form>
  );
}
