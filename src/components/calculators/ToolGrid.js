"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, MessageCircleQuestion, PencilLine } from "lucide-react";
import { CALC_CARD, CALC_FALLBACK, CALC_GROUPS, CALC_ICON } from "@/data/calculatorMeta";

const groupOf = (slug) => CALC_GROUPS.find((g) => g.slugs.includes(slug))?.title || "More tools";

// All calculators as cards with a filter. The last card fills the open space.
export default function ToolGrid({ tools }) {
  const [tab, setTab] = useState("All");
  const tabs = [["All", tools.length], ...CALC_GROUPS.map((g) => [g.title, tools.filter((t) => g.slugs.includes(t.slug)).length])];
  const list = tools.filter((t) => tab === "All" || groupOf(t.slug) === tab);
  const lg = { 0: "lg:col-span-3", 1: "lg:col-span-2", 2: "lg:col-span-1" }[list.length % 3];
  const sm = list.length % 2 ? "sm:col-span-1" : "sm:col-span-2";
  return (
    <>
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Choose a type of calculator">
        {tabs.map(([t, n]) => <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${tab === t ? "bg-primary text-white shadow-lg shadow-primary/30" : "bg-white text-body ring-1 ring-slate-200 hover:text-primary hover:ring-primary/40"}`}>{t} <span className={`rounded-full px-2 py-0.5 text-xs ${tab === t ? "bg-white/20" : "bg-slate-100"}`}>{n}</span></button>)}
      </div>
      <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((c) => {
          const Icon = CALC_ICON[c.slug] || CALC_FALLBACK;
          const m = CALC_CARD[c.slug] || { tone: "from-slate-500 to-slate-700", soft: "from-slate-50" };
          return (
            <li key={c.slug} hidden={!list.includes(c)}>
              <Link href={`/calculators/${c.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-[0_10px_30px_-18px_rgba(27,20,102,.35)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-22px_rgba(27,20,102,.45)]">
                <span className={`relative flex items-start justify-between overflow-hidden bg-gradient-to-br ${m.tone} p-5`}>
                  <Icon aria-hidden="true" className="absolute -bottom-7 -right-5 h-32 w-32 rotate-12 text-white/15 transition duration-500 group-hover:rotate-0 group-hover:scale-110" strokeWidth={1.5} />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-white ring-1 ring-white/35 backdrop-blur transition duration-300 group-hover:-rotate-6 group-hover:scale-105"><Icon className="h-7 w-7" /></span>
                  <span className="relative rounded-full bg-black/15 px-3 py-1 text-xs font-bold text-white">{groupOf(c.slug)}</span>
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-extrabold leading-snug text-heading group-hover:text-primary">{c.name}</h3>
                  <span className="mt-1.5 text-sm leading-6 text-body">{c.description}</span>
                  {m.need && <span className="mt-4 space-y-2 text-xs leading-5"><span className="flex gap-2 text-muted"><PencilLine className="mt-0.5 h-3.5 w-3.5 shrink-0" /><span><b className="text-heading">You enter:</b> {m.need}</span></span><span className="flex gap-2 text-muted"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" /><span><b className="text-heading">You get:</b> {m.get}</span></span></span>}
                  <span className="mt-auto flex items-center justify-between pt-5 text-sm font-bold text-primary">Open calculator <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${m.tone} text-white transition duration-300 group-hover:rotate-45`}><ArrowUpRight className="h-4 w-4" /></span></span>
                </span>
              </Link>
            </li>
          );
        })}
        <li className={`${sm} ${lg}`}>
          <div className="relative flex h-full min-h-[14rem] flex-col justify-center overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-deep via-[#2E1FA6] to-primary p-7 text-white">
            <MessageCircleQuestion aria-hidden="true" className="absolute -bottom-8 -right-6 h-40 w-40 text-white/10" />
            <p className="relative text-2xl font-extrabold leading-tight text-white">Not sure which one you need?</p>
            <p className="relative mt-2 max-w-md text-sm leading-6 text-white/80">Tell our team what you want to buy, sell or rent. We will help you with the numbers.</p>
            <Link href="/contact-us" className="btn-shine relative mt-5 inline-flex w-fit items-center gap-2 overflow-hidden rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary">Ask our team <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </li>
      </ul>
    </>
  );
}
