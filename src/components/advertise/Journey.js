"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, Check, IndianRupee, MapPin, Star, UserPlus } from "lucide-react";
import { useStage } from "./Stage";

const STEPS = [
  ["Post your property", "Add photos, price and location. It is free."],
  ["We review it", "Our team checks the listing before buyers see it."],
  ["Answer your enquiries", "Names and numbers arrive in your dashboard."],
  ["Promote if you want", "Pick a package only when you need more reach."],
];

// One listing going through the four steps. It plays once when seen; after
// that the visitor taps a step to see it on the card.
export default function Journey() {
  const [step, setStep] = useState(3); // finished card until the script runs
  const [play, setPlay] = useState(false);
  const [ref, stage] = useStage(() => { setStep(0); setPlay(true); });
  useEffect(() => {
    if (!play) return undefined;
    if (step >= 3) { setPlay(false); return undefined; }
    const t = setTimeout(() => setStep(step + 1), 1700);
    return () => clearTimeout(t);
  }, [play, step]);
  const s = stage === "wait" ? 0 : step;
  return (
    <div ref={ref} className="mt-7 grid grid-cols-1 items-center gap-8 md:mt-10 md:grid-cols-[minmax(0,400px)_minmax(0,1fr)] md:gap-16">
      <figure>
        <div className="adv-card" data-step={s}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-t-[1.25rem] bg-primary-light">
            <img src="/advertise/homes-900.webp" alt="" loading="lazy" width="900" height="507" className="h-full w-full object-cover object-right" />
            <span className="adv-tag adv-from-3 left-3 bg-amber-300 text-amber-950"><Star className="h-3.5 w-3.5 fill-current" /> Featured</span>
            <span className="adv-tag adv-from-1 right-3 bg-emerald-600 text-white"><BadgeCheck className="h-4 w-4" /> Reviewed</span>
          </div>
          <div className="p-5">
            <p className="text-lg font-extrabold text-heading">2 BHK flat</p>
            <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-body"><span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-primary" /> Baner, Pune</span><span className="flex items-center gap-1"><IndianRupee className="h-4 w-4 text-primary" /> 85 lakh</span></p>
          </div>
          <div className="adv-toast adv-from-2"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white"><UserPlus className="h-4 w-4" /></span><p className="text-sm leading-5"><b className="block text-heading">New enquiry</b><span className="text-body">Name and number received</span></p></div>
        </div>
        <figcaption className="mt-9 text-center text-xs text-muted">Example listing</figcaption>
      </figure>
      <ol className="adv-road" style={{ "--step": s }}>
        {STEPS.map(([t, d], i) => (
          <li key={t}>
            <button type="button" aria-pressed={s === i} onClick={() => { setPlay(false); setStep(i); }} className={`adv-stop ${i <= s ? "is-done" : ""} ${i === s ? "is-now" : ""}`}>
              <span className="adv-num">{i < s ? <Check className="h-5 w-5" strokeWidth={3} /> : i + 1}</span>
              <span><b className="block text-lg font-extrabold leading-snug text-heading sm:text-xl">{t}</b><span className="mt-0.5 block text-[15px] leading-6 text-body">{d}</span></span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
