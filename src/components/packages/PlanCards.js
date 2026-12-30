"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Sparkles } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { API_BASE } from "@/lib/api";

const SHOW = 6;
// 90 -> "3 months"; other lengths stay in days.
const time = (d) => (d % 30 ? `${d} days` : d === 30 ? "1 month" : `${d / 30} months`);
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

// Package cards for one audience, with a short question that points to one of
// them. The answer comes from the rules in the admin panel.
export default function PlanCards({ plans, audience, finder, dashboardUrl }) {
  const [open, setOpen] = useState({});
  const [answer, setAnswer] = useState("");
  const [pick, setPick] = useState(null);

  async function ask(v) {
    setAnswer(v);
    setPick(null);
    trackEvent("package_finder", { audience, answer: v });
    try {
      const r = await fetch(`${API_BASE}/public/india/recommend?audience=${audience}&${finder.key}=${v}`);
      setPick((await r.json()).data || { none: true });
    } catch {
      setPick(null);
    }
  }
  const btn = "mt-6 block rounded-xl px-4 py-3 text-center text-sm font-bold transition";
  const Action = ({ p }) => {
    const strong = p.popular || pick?.code === p.code ? "bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-hover" : "bg-primary-light text-primary hover:bg-primary hover:text-white";
    const seen = () => trackEvent("select_item", { item_id: p.code, item_list_name: audience });
    if (p.price === 0) return <Link href="/post-property" onClick={seen} className={`${btn} ${strong}`}>Post free</Link>;
    if (p.canBuy) return <a href={`${dashboardUrl}/checkout?plan=${p.code}`} onClick={seen} className={`${btn} ${strong}`}>Buy now</a>;
    return <a href="#talk" onClick={() => { seen(); window.dispatchEvent(new CustomEvent("hq-plan", { detail: p.name })); }} className={`${btn} ${strong}`}>{p.price ? "Ask for a call" : "Get a quote"}</a>;
  };

  return (
    <>
      {finder && plans.length > 1 && (
        <fieldset className="mt-8 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100 sm:p-6">
          <legend className="float-left mb-3 w-full font-bold text-heading">{finder.label}</legend>
          <div className="clear-both flex flex-wrap gap-2">{finder.options.map(([v, l]) => <button key={v} type="button" aria-pressed={answer === v} onClick={() => ask(v)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${answer === v ? "bg-primary text-white" : "bg-slate-100 text-body hover:bg-primary-light hover:text-primary"}`}>{l}</button>)}</div>
          <p role="status" className="mt-3 min-h-5 text-sm text-body">{pick?.code && <><b className="text-heading">{pick.name}</b> fits best. {pick.reason}</>}{pick?.none && "Talk to our team and we will help you choose."}</p>
        </fieldset>
      )}
      <div className={`mt-8 grid gap-5 ${plans.length === 1 ? "max-w-md" : plans.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4"}`}>
        {plans.map((p) => {
          const all = open[p.code];
          const mine = pick?.code === p.code;
          const wide = plans.length === 5 && p.price === 0; // free on its own row, the paid four below
          return (
            <article key={p.code} className={`relative flex flex-col rounded-3xl bg-white p-6 ${wide ? "sm:col-span-2 xl:col-span-4" : ""} transition duration-300 ${mine ? "ring-2 ring-emerald-500 shadow-xl" : p.popular ? "ring-2 ring-primary shadow-xl shadow-primary/15" : "shadow-sm ring-1 ring-slate-200 hover:shadow-lg"}`}>
              {(mine || p.popular) && <span className={`absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-white ${mine ? "bg-emerald-600" : "bg-primary"}`}><Sparkles className="h-3.5 w-3.5" /> {mine ? "Fits you" : "Recommended"}</span>}
              <h3 className="text-lg font-extrabold text-heading">{p.name}</h3>
              <p className={`mt-1 text-sm leading-6 text-body ${wide ? "" : "sm:min-h-12"}`}>{p.description}</p>
              <p className="mt-4 text-3xl font-extrabold tracking-tight text-heading">{p.price == null ? "On request" : p.price === 0 ? "Free" : rupees(p.price)}</p>
              <p className="mt-1 text-sm text-muted">{p.price > 0 ? `${time(p.durationDays)} · ${p.gstRate > 0 ? (p.gstInclusive ? "GST included" : `plus ${p.gstRate}% GST`) : "final price"}` : p.price == null ? "Written quote" : "No payment needed"}</p>
              {audience === "owner" && p.price > 0 && <p className="mt-3 self-start rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">{rupees(Math.round(p.price / p.durationDays))} per day</p>}
              {p.leads && <p className="mt-4 rounded-2xl bg-primary-light px-4 py-3 text-primary"><b className="text-xl">{p.leads}</b> <span className="text-sm font-semibold">leads</span></p>}
              <ul className={`mt-5 text-sm text-body ${wide ? "grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4" : "space-y-2.5"}`}>{p.features.map((f, i) => <li key={f} className={i >= SHOW && !all ? "hidden" : "flex gap-2.5"}><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{f}</li>)}</ul>
              {p.features.length > SHOW && <button type="button" aria-expanded={Boolean(all)} onClick={() => setOpen({ ...open, [p.code]: !all })} className="mt-2 inline-flex items-center gap-1 self-start py-2 text-sm font-bold text-primary">{all ? "Show less" : `See all ${p.features.length} features`} <ChevronDown className={`h-4 w-4 transition ${all ? "rotate-180" : ""}`} /></button>}
              <div className={wide ? "sm:w-60" : "mt-auto"}><Action p={p} /></div>
            </article>
          );
        })}
      </div>
    </>
  );
}
