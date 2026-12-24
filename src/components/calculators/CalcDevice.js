"use client";

// The hero picture of /calculators: a calculator whose keys are the tools.
// The screen asks each tool's question in turn, or the one under the pointer.
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { CALC_CARD, CALC_FALLBACK, CALC_ICON } from "@/data/calculatorMeta";

export default function CalcDevice({ tools }) {
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => setAt((i) => (i + 1) % tools.length), 2600);
    return () => clearInterval(t);
  }, [held, tools.length]);
  const now = tools[at];
  const card = CALC_CARD[now.slug] || {};
  const pick = (i) => ({ onMouseEnter: () => { setHeld(true); setAt(i); }, onFocus: () => { setHeld(true); setAt(i); } });

  return (
    <div className="relative mx-auto w-full max-w-md" onMouseLeave={() => setHeld(false)}>
      <span aria-hidden="true" className="absolute -left-8 -top-5 z-10 hidden h-14 w-14 -rotate-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-2xl font-extrabold text-white shadow-xl shadow-orange-900/40 motion-safe:animate-[floaty_6s_ease-in-out_infinite] sm:flex">₹</span>
      <span aria-hidden="true" className="absolute -bottom-6 -right-5 z-10 hidden h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-300 to-teal-500 text-white shadow-xl shadow-teal-900/40 motion-safe:animate-[floaty_7s_ease-in-out_1s_infinite] sm:flex"><Home className="h-7 w-7" /></span>
      <div className="rounded-[2rem] border border-white/20 bg-gradient-to-b from-white/20 to-white/5 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-5">
        <Link href={`/calculators/${now.slug}`} className="group block rounded-2xl bg-[#0E0A3A] p-4 ring-1 ring-white/10">
          <span className="flex items-center justify-between text-[11px] font-semibold text-white/55"><span>{now.name}</span><span className="flex gap-1" aria-hidden="true"><i className="h-1.5 w-1.5 rounded-full bg-emerald-400" /><i className="h-1.5 w-1.5 rounded-full bg-white/30" /></span></span>
          <span key={now.slug} className="mt-2 flex min-h-[3.5rem] animate-[fadeUp_.35s_ease-out_both] items-center text-xl font-extrabold leading-tight text-white sm:text-2xl">{card.ask || now.name}</span>
          <span className="mt-1 flex items-center gap-1 text-xs font-bold text-emerald-300">Work it out <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" /></span>
        </Link>
        <ul className="mt-4 grid grid-cols-4 gap-2.5">
          {tools.map((t, i) => {
            const Icon = CALC_ICON[t.slug] || CALC_FALLBACK;
            const c = CALC_CARD[t.slug] || {};
            return (
              <li key={t.slug} className={i === tools.length - 1 && tools.length % 4 === 3 ? "col-span-2" : ""}>
                <Link href={`/calculators/${t.slug}`} aria-label={t.name} {...pick(i)} className={`flex h-[4.4rem] flex-col items-center justify-center gap-1 rounded-2xl text-white shadow-[inset_0_-4px_0_rgba(0,0,0,.18)] ring-1 transition duration-200 hover:-translate-y-0.5 active:translate-y-0.5 ${i === at ? `bg-gradient-to-br ${c.tone} ring-white/50` : "bg-white/15 ring-white/15 hover:bg-white/25"}`}>
                  <Icon className="h-6 w-6" /><span className="text-[11px] font-bold leading-none">{c.key || t.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
