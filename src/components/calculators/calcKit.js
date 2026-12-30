"use client";

// Shared pieces for the full-page calculators (rent cost, home loan).
import { useEffect, useRef, useState } from "react";
import { IndianRupee } from "lucide-react";
import { shortInr } from "@/lib/utils";

export const money = (value) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Math.round(value || 0));

// Numbers glide to their new value instead of jumping (skipped for reduced motion).
export function useCountUp(target, ms = 450) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      from.current = target;
      setShown(target);
      return undefined;
    }
    const start = performance.now();
    const a = from.current;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = a + (target - a) * eased;
      setShown(v);
      from.current = v;
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return shown;
}

export function Money({ value, className }) {
  return <span className={`tabular-nums ${className || ""}`}>{money(useCountUp(value))}</span>;
}

export function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-lg px-2.5 py-2 text-xs sm:py-1.5 font-semibold transition active:scale-95 ${
        active ? "bg-primary text-white shadow-sm shadow-primary/30" : "bg-white text-body ring-1 ring-slate-200 hover:text-primary hover:ring-primary/40"
      }`}
    >
      {children}
    </button>
  );
}

export function NumberInput({ id, label, value, onChange, helper, chips, placeholder = "0" }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-heading">
        {label}
      </label>
      <div className="group flex items-center rounded-xl border border-slate-200 bg-white px-3 transition focus-within:border-primary focus-within:shadow-[0_0_0_4px_rgba(102,51,236,0.10)] hover:border-primary/40">
        <IndianRupee size={17} className="shrink-0 text-muted transition group-focus-within:text-primary" />
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min="0"
          value={value || ""}
          placeholder={placeholder}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
          className="w-full bg-transparent py-3 pl-2 text-base font-bold text-heading outline-none"
        />
      </div>
      {chips && <div className="mt-2 flex flex-wrap gap-1.5">{chips}</div>}
      {(helper || value >= 100000) && <p className="mt-1.5 text-xs text-muted">{helper || shortInr(value)}</p>}
    </div>
  );
}

export function Slider({ id, label, value, min, max, step = 1, onChange, unit, presets }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-heading">
          {label}
        </label>
        <span key={value} className="animate-pop-in rounded-lg bg-primary-light px-3 py-1.5 text-sm font-bold tabular-nums text-primary">
          {value}
          {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ background: `linear-gradient(to right, #6633EC ${pct}%, #E2E8F0 ${pct}%)` }}
        className="h-2 w-full cursor-pointer appearance-none rounded-full accent-primary"
      />
      <div className="mt-2 flex items-center justify-between text-xs text-muted">
        <span>
          {min}
          {unit}
        </span>
        {presets && (
          <span className="flex gap-1.5">
            {presets.map((p) => (
              <Chip key={p} active={value === p} onClick={() => onChange(p)}>
                {p}
                {unit}
              </Chip>
            ))}
          </span>
        )}
        <span>
          {max}
          {unit}
        </span>
      </div>
    </div>
  );
}

// Shown in place of a result until the visitor has typed their own numbers.
export function AskFirst({ children }) {
  return <p role="status" className="rounded-2xl border-2 border-dashed border-primary/25 bg-primary-light/40 p-6 text-center text-sm font-semibold text-heading">{children}</p>;
}

// Section heading used across the page: small label, H2 and a short intro.
export function SectionTitle({ eyebrow, title, children, center }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
        <span className="h-px w-6 bg-primary/60" />
        {eyebrow}
      </span>
      <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-heading text-balance sm:text-3xl lg:text-[34px]">{title}</h2>
      {children && <p className="mt-4 text-sm leading-7 text-body sm:text-base">{children}</p>}
    </div>
  );
}

