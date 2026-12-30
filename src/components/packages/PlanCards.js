"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { API_BASE } from "@/lib/api";

// 90 -> "3 months"; other lengths stay in days.
const time = (d) => (d % 30 ? `${d} days` : d === 30 ? "1 month" : `${d / 30} months`);
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

// Package cards for one audience, with a short question that points to one of
// them. The answer comes from the rules in the admin panel. What every paid
// package has is listed once below the cards, so each card shows only its own.
export default function PlanCards({ plans, audience, finder, dashboardUrl }) {
  const [answer, setAnswer] = useState("");
  const [pick, setPick] = useState(null);
  const paid = plans.filter((p) => p.price !== 0);
  const shared = paid.length > 1 ? paid[0].features.filter((f) => paid.every((p) => p.features.includes(f))) : [];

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
  const Action = ({ p, dark }) => {
    const cls = `flex min-h-[3.1rem] items-center justify-center rounded-xl px-4 text-center font-bold transition ${dark ? "bg-[#FFC65C] text-brand-deep hover:bg-[#FFD98F]" : p.price === 0 ? "bg-primary text-white hover:bg-primary-hover" : "bg-primary-light text-primary hover:bg-primary hover:text-white"}`;
    const seen = () => trackEvent("select_item", { item_id: p.code, item_list_name: audience });
    if (p.price === 0) return <Link href="/post-property" onClick={seen} className={cls}>Post free</Link>;
    if (p.canBuy) return <a href={`${dashboardUrl}/checkout?plan=${p.code}`} onClick={seen} className={cls}>Buy now</a>;
    return <a href="#talk" onClick={() => { seen(); window.dispatchEvent(new CustomEvent("hq-plan", { detail: p.name })); }} className={cls}>{p.price ? "Ask for a call" : "Get a quote"}</a>;
  };

  return (
    <>
      {finder && plans.length > 1 && (
        <fieldset className="mt-6 min-w-0">
          <legend className="font-bold text-heading">{finder.label}</legend>
          <div className="mt-3 flex flex-wrap gap-2">{finder.options.map(([v, l]) => <button key={v} type="button" aria-pressed={answer === v} onClick={() => ask(v)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition ${answer === v ? "border-primary bg-primary text-white" : "border-slate-300 bg-white text-heading hover:border-primary hover:text-primary"}`}>{l}</button>)}</div>
          <p role="status" className="mt-3 min-h-6 text-sm leading-6 text-body">{pick?.code && <><b className="text-heading">{pick.name}</b> fits best. {pick.reason}</>}{pick?.none && "Talk to our team and we will help you choose."}</p>
        </fieldset>
      )}
      <div className={`mt-6 grid grid-cols-1 gap-4 ${plans.length === 1 ? "" : paid.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4"}`}>
        {plans.map((p) => {
          const mine = pick?.code === p.code;
          const dark = p.popular;
          const wide = p.price === 0; // the free listing lies on its side, across the row
          const own = p.features.filter((f) => !shared.includes(f));
          const soft = dark ? "text-white/80" : "text-body";
          return (
            <article key={p.code} className={`relative flex min-w-0 flex-col rounded-[1.5rem] p-6 transition duration-300 ${wide ? "gap-6 sm:col-span-full sm:p-9 md:flex-row md:items-center md:gap-12" : "hover:-translate-y-1"} ${dark ? "bg-brand-deep text-white shadow-xl shadow-brand-deep/25" : "bg-white ring-1 ring-slate-200 hover:shadow-lg hover:shadow-brand-deep/10"} ${mine ? "!ring-4 !ring-emerald-500" : ""}`}>
              <div className={wide ? "md:w-64 md:shrink-0" : ""}>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className={`text-lg font-extrabold ${dark ? "!text-white" : "text-heading"}`}>{p.name}</h3>
                  {(mine || dark) && <span className={`rounded-md px-2 py-0.5 text-xs font-bold ${mine ? "bg-emerald-600 text-white" : "bg-[#FFC65C] text-brand-deep"}`}>{mine ? "Fits you" : "Recommended"}</span>}
                </div>
                <p className={`mt-3 text-4xl font-extrabold tracking-[-0.035em] ${dark ? "text-white" : "text-heading"}`}>{p.price == null ? "On request" : p.price === 0 ? "Free" : rupees(p.price)}</p>
                <p className={`mt-1 text-sm ${soft}`}>{p.price > 0 ? `${time(p.durationDays)}, ${p.gstRate > 0 ? (p.gstInclusive ? "GST included" : `plus ${p.gstRate}% GST`) : "final price"}` : p.price == null ? "Written quote" : "No payment needed"}</p>
                {audience === "owner" && p.price > 0 && <p className="mt-2 text-sm font-bold text-emerald-700">{rupees(Math.round(p.price / p.durationDays))} per day</p>}
                {p.leads && <p className={`mt-4 border-t pt-4 ${dark ? "border-white/20" : "border-slate-200"}`}><b className={`text-2xl font-extrabold tracking-tight ${dark ? "text-white" : "text-heading"}`}>{p.leads}</b> <span className={soft}>leads</span></p>}
                <p className={`mt-3 text-sm leading-6 ${soft}`}>{p.description}</p>
                {wide && <div className="mt-5"><Action p={p} /></div>}
              </div>
              {own.length > 0 && <ul className={wide ? "grid flex-1 gap-4 sm:grid-cols-2" : `mt-4 space-y-2.5 text-sm ${dark ? "text-white" : "text-heading"}`}>{own.map((f) => <li key={f} className="flex gap-2.5"><Check aria-hidden="true" className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-[#FFC65C]" : "text-emerald-600"}`} />{f}</li>)}</ul>}
              {!wide && <div className="mt-auto pt-6"><Action p={p} dark={dark} /></div>}
            </article>
          );
        })}
      </div>
      {shared.length > 0 && (
        <div className="mt-4 rounded-[1.5rem] bg-primary-light p-6 sm:p-8">
          <h3 className="font-extrabold text-heading">In every {audience === "agent" ? "broker" : "builder"} package</h3>
          <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-sm text-heading sm:grid-cols-2 lg:grid-cols-3">{shared.map((f) => <li key={f} className="flex gap-2.5"><Check aria-hidden="true" className="h-5 w-5 shrink-0 text-emerald-600" />{f}</li>)}</ul>
        </div>
      )}
    </>
  );
}
