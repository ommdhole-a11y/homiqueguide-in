"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Lock } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { API_BASE } from "@/lib/api";

// 90 -> "3 months"; other lengths stay in days.
const time = (d) => (d % 30 ? `${d} days` : d === 30 ? "1 month" : `${d / 30} months`);
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

// Package cards for one audience, with a short question that points to one of
// them. The answer comes from the rules in the admin panel. "Buy now" opens the
// dashboard checkout; it shows as soon as sales are switched on in the admin
// panel (canBuy). Until then the button asks for a call.
const SHOWN = 5; // features on the card before "See all"
const projects = (p) => Number(p.features.map((f) => f.match(/^(\d+) projects? featured/)?.[1]).find(Boolean) || 0);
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
  const seen = (p) => trackEvent("select_item", { item_id: p.code, item_list_name: audience });
  const talk = (p) => { seen(p); window.dispatchEvent(new CustomEvent("hq-plan", { detail: p.name })); };
  const Action = ({ p, dark }) => {
    const cls = `flex min-h-[3.25rem] items-center justify-center gap-2 rounded-xl px-4 text-center text-[17px] font-bold transition ${dark ? "bg-[#FFC65C] text-brand-deep hover:bg-[#FFD98F]" : "bg-primary text-white hover:bg-primary-hover"}`;
    if (p.price === 0) return <Link href="/post-property" onClick={() => seen(p)} className={cls}>Post free <ArrowRight aria-hidden="true" className="h-5 w-5" /></Link>;
    if (!p.canBuy) return <a href="#talk" onClick={() => talk(p)} className={cls}>{p.price ? "Ask for a call" : "Get a quote"}</a>;
    return (
      <>
        <a href={`${dashboardUrl}/checkout?plan=${p.code}`} onClick={() => seen(p)} aria-label={`Buy ${p.name} for ${rupees(p.price)}`} className={cls}><Lock aria-hidden="true" className="h-4 w-4" /> Buy now</a>
        <a href="#talk" onClick={() => talk(p)} className={`mt-1 flex min-h-11 items-center justify-center text-sm font-semibold underline-offset-4 hover:underline ${dark ? "text-white/85" : "text-body"}`}>Ask a question first</a>
      </>
    );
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
      <div className={`mt-6 grid grid-cols-1 items-start gap-4 ${plans.length === 1 ? "" : paid.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4"}`}>
        {plans.map((p) => {
          const mine = pick?.code === p.code;
          const dark = p.popular;
          const soft = dark ? "text-white/80" : "text-body";
          const badge = (mine || dark) && <span className={`rounded-md px-2 py-0.5 text-xs font-bold ${mine ? "bg-emerald-600 text-white" : "bg-[#FFC65C] text-brand-deep"}`}>{mine ? "Fits you" : "Recommended"}</span>;
          const price = <p className={`text-[2.6rem] font-extrabold leading-none tracking-[-0.04em] ${dark ? "text-white" : "text-heading"}`}>{p.price == null ? "On request" : p.price === 0 ? "Free" : rupees(p.price)}</p>;
          const Row = ({ f }) => <li className="flex gap-2.5"><Check aria-hidden="true" className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-[#FFC65C]" : "text-emerald-600"}`} />{f}</li>;
          // The free listing lies on its side, across the row.
          if (p.price === 0) return (
            <article key={p.code} className={`col-span-full flex min-w-0 flex-col gap-6 rounded-[1.5rem] bg-white p-6 ring-1 ring-slate-200 sm:p-9 md:flex-row md:items-center md:gap-12 ${mine ? "!ring-4 !ring-emerald-500" : ""}`}>
              <div className="md:w-64 md:shrink-0"><h3 className="mb-3 text-xl font-extrabold text-heading">{p.name}</h3>{price}<p className="mb-5 mt-3 text-sm leading-6 text-body">{p.description}</p><Action p={p} /></div>
              <ul className="grid flex-1 gap-4 text-heading sm:grid-cols-2">{p.features.map((f) => <Row key={f} f={f} />)}</ul>
            </article>
          );
          // What only this package has comes first.
          const list = [...p.features].sort((x, y) => shared.includes(x) - shared.includes(y));
          const facts = [p.leads && [p.leads, "leads"], projects(p) > 0 && [projects(p), projects(p) === 1 ? "project" : "projects"], p.durationDays && [p.durationDays, "days"]].filter(Boolean);
          const level = paid.indexOf(p);
          return (
            <article key={p.code} className={`relative flex min-w-0 flex-col rounded-[1.5rem] p-6 transition duration-300 hover:-translate-y-1 ${dark ? "bg-brand-deep text-white shadow-xl shadow-brand-deep/25" : "bg-white ring-1 ring-slate-200 hover:shadow-lg hover:shadow-brand-deep/10"} ${mine ? "!ring-4 !ring-emerald-500" : ""}`}>
              <div className="flex min-h-7 items-center justify-between gap-2">
                <div aria-hidden="true" className="flex items-end gap-1">{paid.map((x, i) => <i key={x.code} style={{ height: 10 + i * 5 }} className={`w-1.5 rounded-sm ${i <= level ? (dark ? "bg-[#FFC65C]" : "bg-primary") : dark ? "bg-white/20" : "bg-slate-200"}`} />)}</div>
                {badge}
              </div>
              <h3 className={`mt-3 text-xl font-extrabold ${dark ? "!text-white" : "text-heading"}`}>{p.name}</h3>
              <p className={`mb-5 mt-1 text-sm leading-6 md:min-h-12 ${soft}`}>{p.description}</p>
              {price}
              <p className={`mt-2 text-sm ${soft}`}>{p.price > 0 ? `One payment, ${p.gstRate > 0 ? (p.gstInclusive ? "GST included" : `plus ${p.gstRate}% GST`) : "final price"}` : "Written quote"}</p>
              {audience === "owner" && p.price > 0 && <p className="mt-2 text-sm font-bold text-emerald-700">{rupees(Math.round(p.price / p.durationDays))} per day</p>}
              {facts.length > 0 && <dl className={`mt-5 grid rounded-xl py-3 ${facts.length > 1 ? "grid-cols-[1.25fr_1fr] divide-x" : ""} ${dark ? "divide-white/20 bg-white/10" : "divide-primary/15 bg-primary-light"}`}>{facts.map(([n, l]) => <div key={l} className="flex flex-col-reverse px-3 text-center"><dt className={`text-[13px] ${soft}`}>{l}</dt><dd className={`whitespace-nowrap text-xl font-extrabold tracking-tight ${dark ? "text-white" : "text-heading"}`}>{n}</dd></div>)}</dl>}
              <div className="mt-5"><Action p={p} dark={dark} /></div>
              <ul className={`mt-4 space-y-2.5 border-t pt-5 text-sm ${dark ? "border-white/20 text-white" : "border-slate-200 text-heading"}`}>{list.slice(0, SHOWN).map((f) => <Row key={f} f={f} />)}</ul>
              {list.length > SHOWN && (
                <details className="group mt-1 text-sm">
                  <summary className={`flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-bold [&::-webkit-details-marker]:hidden ${dark ? "text-[#FFC65C]" : "text-primary"}`}><span className="group-open:hidden">See all {list.length} features</span><span className="hidden group-open:inline">Show less</span><ChevronDown aria-hidden="true" className="h-4 w-4 transition group-open:rotate-180" /></summary>
                  <ul className="space-y-2.5 pt-1">{list.slice(SHOWN).map((f) => <Row key={f} f={f} />)}</ul>
                </details>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
