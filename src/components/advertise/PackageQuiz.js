"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2, Home, KeyRound, RotateCcw } from "lucide-react";
import { AUDIENCE, AUDIENCES, QUIZ, packagePath, pickPlan } from "@/data/packages";
import { trackEvent } from "@/lib/analytics";
import { DASHBOARD_URL } from "@/lib/dashboard";
import { readChoice, saveChoice } from "@/components/packages/fields";
import { rupees } from "./ui";

const WHO = { owner: Home, agent: KeyRound, developer: Building2 };

// Three taps, no typing: who you are, what you want, how much. The answer is
// the smallest package that covers it (rules in data/packages.js).
export default function PackageQuiz({ plans, onCall }) {
  const [step, setStep] = useState(0);
  const [a, setA] = useState({});
  const head = useRef(null);
  const go = (n) => { setStep(n); requestAnimationFrame(() => head.current?.focus({ preventScroll: true })); };
  const quiz = QUIZ[a.who];
  const plan = step === 3 ? pickPlan(plans, a.who, a.need) : null;

  function finish(label, need) {
    const next = { ...a, size: label, need };
    setA(next);
    saveChoice({ ...readChoice(), who: a.who, goal: a.goal, type: a.who === "owner" ? label : "" });
    trackEvent("package_category_selected", { audience: a.who, goal: a.goal });
    go(3);
  }
  const big = "flex min-h-[3.5rem] w-full items-center gap-3 rounded-2xl border-2 border-slate-200 px-4 py-3 text-left font-bold text-heading transition hover:border-primary hover:bg-primary-light";
  const title = ["Who are you?", "What do you want to do?", quiz?.ask, "This fits you"][step];
  return (
    <div className="min-h-[21rem]">
      <div aria-hidden="true" className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-primary-light"><i className="block h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: step > i ? "100%" : "0%" }} /></span>)}</div>
      <h3 ref={head} tabIndex={-1} className="mt-5 text-xl font-extrabold tracking-[-0.01em] text-heading outline-none">{title}</h3>
      <div key={step} className="animate-pop-in mt-4">
        {step === 0 && <div className="grid gap-2.5">{AUDIENCES.map((k) => { const Icon = WHO[k]; return <button key={k} type="button" className={big} onClick={() => { setA({ who: k }); go(1); }}><Icon className="h-6 w-6 shrink-0 text-primary" /> {AUDIENCE[k].label}</button>; })}</div>}
        {step === 1 && <div className="grid gap-2.5">{AUDIENCE[a.who].goals.map((g) => <button key={g} type="button" className={big} onClick={() => { setA({ ...a, goal: g }); go(2); }}>{g}</button>)}</div>}
        {step === 2 && <div className="grid gap-2.5 sm:grid-cols-2">{quiz.options.map(([t, n]) => <button key={t} type="button" className={big} onClick={() => finish(t, n)}>{t}</button>)}</div>}
        {step === 3 && (
          <div role="status">
            <div className="rounded-2xl bg-brand-deep p-5 text-white">
              <p className="text-2xl font-extrabold">{plan ? plan.name : "A written quote"}</p>
              <p className="mt-1 text-white/80">{plan ? (plan.price > 0 ? `${rupees(plan.price)} for ${plan.durationDays} days${plan.leads ? `, ${plan.leads} leads` : ""}` : "Free. No payment needed.") : "We reply with the scope and price in writing."}</p>
              <p className="mt-3 text-sm text-white/80">You chose: {a.goal}, {a.size.toLowerCase()}.</p>
            </div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {a.who === "owner" ? <Link href="/post-property" className="flex min-h-[3.25rem] items-center justify-center gap-2 rounded-xl bg-primary px-4 font-bold text-white transition hover:bg-primary-hover">Post free <ArrowRight className="h-5 w-5" /></Link> : plan?.canBuy ? <a href={`${DASHBOARD_URL}/checkout?plan=${plan.code}`} className="flex min-h-[3.25rem] items-center justify-center rounded-xl bg-primary px-4 font-bold text-white transition hover:bg-primary-hover">Buy now</a> : <button type="button" onClick={() => onCall(plan ? plan.name : "Written quote")} className="min-h-[3.25rem] rounded-xl bg-primary px-4 font-bold text-white transition hover:bg-primary-hover">Ask for a call</button>}
              <Link href={`${packagePath(a.who)}#packages`} className="flex min-h-[3.25rem] items-center justify-center rounded-xl bg-primary-light px-4 font-bold text-primary transition hover:bg-primary hover:text-white">See what is included</Link>
            </div>
          </div>
        )}
      </div>
      {step > 0 && <button type="button" onClick={() => go(step === 3 ? 0 : step - 1)} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-body hover:text-primary">{step === 3 ? <><RotateCcw className="h-4 w-4" /> Start again</> : <><ArrowLeft className="h-4 w-4" /> Back</>}</button>}
    </div>
  );
}
