"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Home,
  Wallet,
  ShieldCheck,
  Calculator,
  IndianRupee,
  TrendingUp,
  ArrowRight,
  Info,
  ChevronDown,
  CheckCircle2,
  Building2,
  Receipt,
  CalendarDays,
  Lightbulb,
  PiggyBank,
  Sparkles,
  Zap,
  KeyRound,
  ChevronRight,
  Coins,
} from "lucide-react";
import Reveal from "@/components/home/Reveal";
import { rentCostFaqs as faqs } from "@/data/rentCostFaqs";

// Full rent cost calculator page for tenants. Rental listings link here with
// ?rent=&deposit=&maintenance= so the listing's figures are filled in.

const money = (value) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Math.round(value || 0));

// Numbers glide to their new value instead of jumping (skipped for reduced motion).
function useCountUp(target, ms = 450) {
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

function Money({ value, className }) {
  return <span className={`tabular-nums ${className || ""}`}>{money(useCountUp(value))}</span>;
}

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition active:scale-95 ${
        active ? "bg-primary text-white shadow-sm shadow-primary/30" : "bg-white text-body ring-1 ring-slate-200 hover:text-primary hover:ring-primary/40"
      }`}
    >
      {children}
    </button>
  );
}

function NumberInput({ id, label, value, onChange, helper, chips }) {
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
          value={value}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
          className="w-full bg-transparent py-3 pl-2 text-base font-bold text-heading outline-none"
        />
      </div>
      {chips && <div className="mt-2 flex flex-wrap gap-1.5">{chips}</div>}
      {helper && <p className="mt-1.5 text-xs text-muted">{helper}</p>}
    </div>
  );
}

function Slider({ id, label, value, min, max, step = 1, onChange, unit, presets }) {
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

const costItems = [
  { icon: Home, title: "Monthly House Rent", description: "The amount you pay your landlord every month to occupy the property." },
  { icon: ShieldCheck, title: "Security Deposit", description: "An upfront refundable amount held by the landlord, subject to your agreement and applicable deductions." },
  { icon: Building2, title: "Society Maintenance", description: "Regular charges for building upkeep, security, lifts and common facilities." },
  { icon: Receipt, title: "Brokerage Charges", description: "A one-time service fee paid to a property agent when a rental transaction is completed." },
];

const steps = [
  { number: "01", title: "Calculate Your Move-in Cost", formula: "Security Deposit + First Month's Rent + Maintenance + Brokerage", detail: "This is the estimated amount you need before occupying the property." },
  { number: "02", title: "Calculate Monthly Rental Cost", formula: "Monthly Rent + Monthly Maintenance", detail: "This gives you the recurring housing expense, excluding one-time charges." },
  { number: "03", title: "Calculate Total Cost of Stay", formula: "Total Rent Over Stay + Maintenance Over Stay + Brokerage", detail: "Rent increases are applied after every 12 months according to your selected percentage." },
  { number: "04", title: "Calculate Suggested Salary", formula: "Monthly Rental Cost ÷ 0.30", detail: "This uses a budgeting guideline where housing expenses account for 30% of take-home income." },
];

const checks = [
  { icon: Receipt, title: "Read the Rental Agreement", detail: "Check the monthly rent, agreement duration, notice period, rent revision, maintenance responsibility and payment dates. Keep a signed copy for your records." },
  { icon: ShieldCheck, title: "Understand Deposit Refund Terms", detail: "Confirm when your security deposit will be returned and what deductions are permitted. Record the property's condition before moving in." },
  { icon: CalendarDays, title: "Check the Agreement Duration", detail: "Many rental arrangements use 11-month terms. However, registration requirements depend on applicable central and state laws. Do not assume every 11-month agreement is exempt from registration." },
  { icon: Building2, title: "Confirm Maintenance Charges", detail: "Ask whether society maintenance, water charges, parking and other common expenses are included in rent or billed separately." },
];

// Section heading used across the page: small label, H2 and a short intro.
function SectionTitle({ eyebrow, title, children, center }) {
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

function RentCostPage() {
  const searchParams = useSearchParams();

  const [rent, setRent] = useState(20000);
  const [deposit, setDeposit] = useState(40000);
  const [maintenance, setMaintenance] = useState(0);
  const [brokerage, setBrokerage] = useState(0);
  const [months, setMonths] = useState(11);
  const [increase, setIncrease] = useState(5);
  const [openFaq, setOpenFaq] = useState(0);
  const [fromListing, setFromListing] = useState(false);

  useEffect(() => {
    const urlRent = Number(searchParams.get("rent"));
    const urlDeposit = Number(searchParams.get("deposit"));
    const urlMaintenance = Number(searchParams.get("maintenance"));
    const hasRent = searchParams.has("rent") && Number.isFinite(urlRent) && urlRent > 0;
    const initialRent = hasRent ? urlRent : 20000;
    setFromListing(hasRent);
    setRent(initialRent);
    setDeposit(searchParams.has("deposit") && Number.isFinite(urlDeposit) && urlDeposit >= 0 ? urlDeposit : initialRent * 2);
    setMaintenance(searchParams.has("maintenance") && Number.isFinite(urlMaintenance) && urlMaintenance >= 0 ? urlMaintenance : 0);
  }, [searchParams]);

  const monthlyCost = rent + maintenance;
  const moveInCost = deposit + rent + maintenance + brokerage;
  const totalRent = Array.from({ length: months }, (_, i) => rent * Math.pow(1 + increase / 100, Math.floor(i / 12))).reduce((t, a) => t + a, 0);
  const totalStayCost = totalRent + maintenance * months + brokerage;
  const suggestedSalary = monthlyCost / 0.3;
  const years = Math.ceil(months / 12);
  const rentByYear = Array.from({ length: years }, (_, y) => ({ year: y + 1, rent: rent * Math.pow(1 + increase / 100, y) }));

  // Share of each part in the move-in amount, for the bar.
  const parts = [
    { label: "Deposit", value: deposit, color: "bg-primary" },
    { label: "First month's rent", value: rent, color: "bg-secondary" },
    { label: "Maintenance", value: maintenance, color: "bg-sky-400" },
    { label: "Brokerage", value: brokerage, color: "bg-amber-400" },
  ].filter((p) => p.value > 0);

  const resultCards = [
    { label: "Monthly Rental Cost", value: monthlyCost, description: "Monthly rent + maintenance", icon: Wallet },
    { label: "Total Cost of Stay", value: totalStayCost, description: `Total for ${months} months, including brokerage`, icon: Calculator },
    { label: "Refundable Security Deposit", value: deposit, description: "Expected deposit before any deductions", icon: ShieldCheck },
    { label: "Suggested Monthly Salary", value: suggestedSalary, description: "Housing costs within 30% of income", icon: TrendingUp },
  ];

  const depositMonths = rent ? deposit / rent : 0;

  return (
    <div className="w-full overflow-x-clip bg-white text-body">
      {/* SECTION 1: HERO */}
      <section className="relative isolate overflow-hidden px-4 pb-28 pt-10 sm:px-6 sm:pb-32 sm:pt-14">
        <div className="gradient-hero absolute inset-0 -z-10" />
        <div className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-20 top-10 -z-10 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
        {/* Floating decorations (hidden on small screens) */}
        <span className="absolute left-[8%] top-40 hidden rounded-2xl bg-white p-3 text-primary shadow-lg shadow-primary/10 motion-safe:animate-[floaty_6s_ease-in-out_infinite] lg:block">
          <KeyRound size={26} />
        </span>
        <span className="absolute right-[9%] top-28 hidden rounded-2xl bg-white p-3 text-amber-500 shadow-lg shadow-primary/10 motion-safe:animate-[floaty_7s_ease-in-out_1s_infinite] lg:block">
          <Coins size={26} />
        </span>

        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center gap-1 text-xs text-muted">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight size={13} />
            <Link href="/calculators" className="hover:text-primary">Calculators</Link>
            <ChevronRight size={13} />
            <span className="font-semibold text-heading">Rent Cost Calculator</span>
          </nav>

          <div className="mx-auto max-w-3xl text-center motion-safe:animate-[fadeUp_0.6s_ease-out_both]">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold tracking-wide text-primary shadow-sm ring-1 ring-primary/10 backdrop-blur">
              <Sparkles size={14} />
              FREE RENT CALCULATOR FOR INDIA
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-heading text-balance sm:text-5xl lg:text-[56px]">
              <span className="bg-gradient-to-r from-primary via-secondary to-brand-blue bg-clip-text text-transparent">Rent Cost Calculator</span>
              <span className="mt-2 block text-2xl font-bold text-heading sm:text-3xl lg:text-4xl">Know your total house renting cost in India</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-body sm:text-base">
              Planning to rent a flat or house? Calculate your monthly rent, security deposit, maintenance, brokerage and total moving-in expenses in
              seconds, before choosing your next home.
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-2 text-xs font-semibold text-heading sm:gap-3 sm:text-sm">
              {[
                [Zap, "Instant results"],
                [CheckCircle2, "100% free"],
                [ShieldCheck, "No sign-up needed"],
              ].map(([Icon, text]) => (
                <li key={text} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-sm ring-1 ring-slate-100">
                  <Icon size={15} className="text-primary" /> {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 2: CALCULATOR (overlaps the hero) */}
      <section className="relative -mt-20 px-4 pb-14 sm:-mt-24 sm:px-6 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <div
            id="rent-calculator"
            className="scroll-mt-28 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_24px_60px_-20px_rgba(27,20,102,0.25)] motion-safe:animate-[fadeUp_0.7s_ease-out_0.15s_both]"
          >
            {fromListing && (
              <p className="flex items-center gap-2 border-b border-primary/10 bg-primary-light px-5 py-2.5 text-xs font-semibold text-primary sm:px-9">
                <Sparkles size={14} /> Filled in from the property you were viewing. Change any value to compare.
              </p>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
              {/* INPUT PANEL */}
              <div className="p-5 sm:p-8 lg:p-9">
                <div className="mb-7 flex items-center gap-3">
                  <div className="rounded-xl bg-gradient-to-br from-primary to-secondary p-3 text-white shadow-md shadow-primary/30">
                    <Home size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-heading">Enter Your Rental Details</h2>
                    <p className="mt-0.5 text-xs text-muted">Every result updates as you type.</p>
                  </div>
                </div>

                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">Every month</h3>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <NumberInput id="rc-rent" label="Monthly Rent" value={rent} onChange={setRent} />
                  <NumberInput id="rc-maint" label="Monthly Maintenance" value={maintenance} onChange={setMaintenance} helper="Enter 0 if it is included in rent" />
                </div>

                <h3 className="mb-3 mt-7 text-xs font-bold uppercase tracking-wider text-muted">One-time, before moving in</h3>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <NumberInput
                    id="rc-deposit"
                    label="Security Deposit"
                    value={deposit}
                    onChange={setDeposit}
                    helper={rent ? `${+depositMonths.toFixed(1)} months of rent · refundable as per agreement` : "Refundable as per agreement"}
                    chips={[1, 2, 3, 6].map((m) => (
                      <Chip key={m} active={rent > 0 && deposit === rent * m} onClick={() => setDeposit(rent * m)}>
                        {m}× rent
                      </Chip>
                    ))}
                  />
                  <NumberInput
                    id="rc-broker"
                    label="Brokerage (One-time)"
                    value={brokerage}
                    onChange={setBrokerage}
                    helper="Enter 0 if there is no brokerage"
                    chips={[
                      ["None", 0],
                      ["15 days", Math.round(rent / 2)],
                      ["1 month", rent],
                    ].map(([label, v]) => (
                      <Chip key={label} active={brokerage === v} onClick={() => setBrokerage(v)}>
                        {label}
                      </Chip>
                    ))}
                  />
                </div>

                <div className="mt-8 space-y-7 rounded-2xl bg-slate-50 p-4 sm:p-5">
                  <Slider id="rc-months" label="How long will you stay?" value={months} min={1} max={60} onChange={setMonths} unit=" mo" presets={[11, 24, 36]} />
                  <Slider id="rc-increase" label="Yearly rent increase" value={increase} min={0} max={15} step={0.5} onChange={setIncrease} unit="%" presets={[5, 10]} />
                </div>

                <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-muted">
                  <Info size={15} className="mt-0.5 shrink-0 text-primary" />
                  Rent increase is applied after every 12 months of stay.
                </p>
              </div>

              {/* RESULTS PANEL */}
              <div className="border-t border-slate-100 bg-gradient-to-b from-slate-50 to-white p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-9" aria-live="polite">
                <div className="lg:sticky lg:top-24">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Your rental estimate</span>
                  <h2 className="mt-2 text-2xl font-extrabold text-heading">Your Rental Cost Breakdown</h2>

                  {/* MOVE IN */}
                  <div className="btn-shine relative mt-5 overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-secondary p-5 text-white shadow-lg shadow-primary/30 sm:p-6">
                    <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10" />
                    <div className="relative flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-white/85">Money Needed to Move In</p>
                        <Money value={moveInCost} className="mt-2 block text-3xl font-extrabold tracking-tight sm:text-[40px]" />
                      </div>
                      <div className="rounded-xl bg-white/15 p-3 backdrop-blur">
                        <KeyRound size={24} />
                      </div>
                    </div>
                    {/* Breakdown bar */}
                    {moveInCost > 0 && (
                      <div className="relative mt-5">
                        <div className="flex h-2.5 overflow-hidden rounded-full bg-white/20">
                          {parts.map((p) => (
                            <span key={p.label} className={`${p.color} h-full transition-[width] duration-500 ease-out`} style={{ width: `${(p.value / moveInCost) * 100}%` }} />
                          ))}
                        </div>
                        <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] text-white/85">
                          {parts.map((p) => (
                            <li key={p.label} className="flex items-center gap-1.5">
                              <span className={`h-2 w-2 shrink-0 rounded-full ring-1 ring-white/60 ${p.color}`} />
                              <span className="truncate">{p.label}</span>
                              <span className="ml-auto font-semibold tabular-nums text-white">{money(p.value)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* OTHER RESULTS */}
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {resultCards.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="group rounded-2xl border border-slate-100 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
                        >
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-body">{item.label}</span>
                            <div className="rounded-lg bg-primary-light p-2 text-primary transition group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                              <Icon size={16} />
                            </div>
                          </div>
                          <Money value={item.value} className="block break-words text-xl font-extrabold text-heading" />
                          <p className="mt-1.5 text-xs leading-5 text-muted">{item.description}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* RENT BY YEAR */}
                  {years > 1 && increase > 0 && (
                    <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-4">
                      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                        <TrendingUp size={14} className="text-primary" /> Monthly rent by year
                      </p>
                      <ul className="mt-3 space-y-2">
                        {rentByYear.map((y) => (
                          <li key={y.year} className="flex items-center gap-3 text-sm">
                            <span className="w-14 shrink-0 text-muted">Year {y.year}</span>
                            <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                              <span
                                className="block h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-[width] duration-500"
                                style={{ width: `${(y.rent / rentByYear[rentByYear.length - 1].rent) * 100}%` }}
                              />
                            </span>
                            <span className="w-20 shrink-0 text-right font-bold tabular-nums text-heading">{money(y.rent)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <p className="mt-4 flex gap-2 text-xs leading-5 text-muted">
                    <Info size={15} className="mt-0.5 shrink-0 text-primary" />
                    Deposit recovery is an estimate. Actual refunds depend on your agreement and any valid deductions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-muted">Free online rent cost calculator for tenants, students, working professionals and families in India.</p>
        </div>
      </section>

      {/* SECTION 3: UNDERSTANDING RENTAL COSTS */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionTitle eyebrow="Understanding your rental expenses" title="What Are the Different Costs of Renting a House?">
              Finding a house within your budget is only the first step. The actual cost of renting a property includes several expenses beyond the
              monthly rent. Understand each charge so you can plan your finances without unexpected surprises.
            </SectionTitle>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {costItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal as="article" key={item.title} delay={i * 90} className="group h-full rounded-2xl border border-slate-100 bg-white p-6 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                  <div className="mb-5 inline-flex rounded-xl bg-primary-light p-3 text-primary transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-base font-bold text-heading">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-body">{item.description}</p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-6 flex flex-col gap-4 rounded-2xl border border-dashed border-primary/30 bg-white p-6 sm:flex-row sm:items-start sm:p-7">
            <div className="h-fit w-fit rounded-xl bg-amber-50 p-3 text-amber-500">
              <Lightbulb size={22} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-heading">Don&apos;t forget additional moving expenses</h3>
              <p className="mt-2 text-sm leading-7 text-body">
                Apart from these four major costs, you may also need to budget for packers and movers, electricity, water bills, internet
                installation, parking and household essentials. These charges are not included in the calculator, so keep a separate moving budget
                for them.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: HOW CALCULATION WORKS */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionTitle center eyebrow="Rent calculation guide" title="How to Calculate the Total Cost of Renting a House">
              Calculating your rental expenses is simple when you understand the basic formulas. The calculator combines your upfront payments and
              recurring monthly expenses into one complete estimate.
            </SectionTitle>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {steps.map((item, i) => (
              <Reveal as="article" key={item.number} delay={i * 90} className="group relative h-full overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                <span className="pointer-events-none absolute -right-3 -top-6 text-[88px] font-extrabold leading-none text-primary/[0.06] transition group-hover:text-primary/10">
                  {item.number}
                </span>
                <div className="relative flex items-center gap-3">
                  <span className="rounded-lg bg-gradient-to-br from-primary to-secondary px-3 py-2 text-sm font-bold text-white shadow-md shadow-primary/25">{item.number}</span>
                  <h3 className="text-base font-bold text-heading">{item.title}</h3>
                </div>
                <div className="relative mt-5 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Formula</p>
                  <p className="mt-1.5 text-sm font-semibold leading-6 text-primary">{item.formula}</p>
                </div>
                <p className="relative mt-4 text-sm leading-6 text-body">{item.detail}</p>
              </Reveal>
            ))}
          </div>

          {/* EXAMPLE */}
          <Reveal className="mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-primary-light via-white to-secondary-light p-6 ring-1 ring-primary/10 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-white p-2.5 text-primary shadow-sm">
                <Lightbulb size={20} />
              </span>
              <h3 className="text-lg font-bold text-heading sm:text-xl">Example: Renting a House for ₹20,000 Per Month</h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-body">
              Suppose you rent a flat for ₹20,000 per month, pay a ₹40,000 security deposit, ₹2,000 monthly maintenance and ₹20,000 brokerage. Your
              estimated upfront payment will be ₹82,000.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["Monthly Rent", "₹20,000"],
                ["Deposit", "₹40,000"],
                ["Maintenance", "₹2,000"],
                ["Brokerage", "₹20,000"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-slate-100">
                  <p className="text-xs text-muted">{label}</p>
                  <p className="mt-1 text-lg font-bold text-heading">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-primary px-5 py-4 text-white">
              <span className="text-sm font-semibold">Total Estimated Move-in Cost</span>
              <span className="text-2xl font-extrabold">₹82,000</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 5: RENTING CHECKLIST */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionTitle eyebrow="Before you sign" title="Important Things to Check Before Renting a House in India">
              A property may look affordable initially, but unclear rental terms can increase your expenses later. Review these points before paying
              a deposit or signing your rental agreement.
            </SectionTitle>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {checks.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal as="article" key={item.title} delay={i * 90} className="group flex h-full gap-4 rounded-2xl border border-slate-100 bg-white p-6 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                  <div className="h-fit rounded-xl bg-primary-light p-3 text-primary transition duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="flex items-center gap-2 text-base font-bold text-heading">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-body">{item.detail}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: RENT BUDGET TIPS */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <SectionTitle eyebrow="Smart rental budgeting" title="How Much of Your Salary Should You Spend on House Rent?" />
              <div className="mt-4 space-y-4 text-sm leading-7 text-body sm:text-base">
                <p>
                  Choosing a rental property is not just about finding the lowest monthly rent. Your housing expenses should also leave enough money
                  for groceries, transportation, savings, EMIs and other everyday needs.
                </p>
                <p>
                  A commonly used budgeting guideline is to keep housing expenses within 30% of your monthly take-home salary. This is a planning
                  guideline, not a fixed financial rule. Your ideal budget depends on your income, location, family size and existing expenses.
                </p>
                <p>The calculator uses this 30% guideline to suggest a monthly take-home salary based on rent and maintenance.</p>
              </div>
            </Reveal>

            <Reveal delay={120} className="rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-primary-light p-3 text-primary">
                  <PiggyBank size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-heading">Simple Rent Budget Example</h3>
                  <p className="text-xs text-muted">Based on a 30% housing budget</p>
                </div>
              </div>
              {/* 30 / 70 split */}
              <div className="mt-6 flex h-3 overflow-hidden rounded-full">
                <span className="w-[30%] bg-primary" />
                <span className="flex-1 bg-emerald-400" />
              </div>
              <div className="mt-2 flex justify-between text-[11px] font-semibold">
                <span className="text-primary">30% housing</span>
                <span className="text-emerald-600">70% everything else</span>
              </div>
              <div className="mt-6 space-y-4">
                {[
                  ["Monthly Take-home Salary", "₹50,000"],
                  ["Suggested Housing Budget", "₹15,000"],
                  ["Remaining Monthly Income", "₹35,000"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4 last:border-0 last:pb-0">
                    <span className="text-sm text-body">{label}</span>
                    <span className="text-base font-bold text-heading">{value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl bg-white p-4 ring-1 ring-slate-100">
                <div className="flex items-center gap-2 text-primary">
                  <CheckCircle2 size={18} />
                  <span className="text-sm font-semibold">Plan beyond monthly rent</span>
                </div>
                <p className="mt-2 text-xs leading-6 text-muted">Keep a separate amount for your deposit, moving expenses, utilities and emergency savings.</p>
              </div>
            </Reveal>
          </div>

          <Reveal className="relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-r from-brand-deep via-primary to-secondary p-7 text-white sm:p-10">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
            <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-white/5" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-2xl font-extrabold">Ready to plan your rental budget?</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
                  Use the free rent cost calculator to estimate your upfront expenses, monthly housing cost and total rental budget.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href="#rent-calculator" className="btn-shine relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-primary shadow-lg transition hover:-translate-y-0.5">
                  Calculate Rent <ArrowRight size={17} />
                </a>
                <Link href="/properties?tab=rent" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/40 transition hover:bg-white/10">
                  Browse rentals
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: FAQ */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal className="mb-10">
            <SectionTitle center eyebrow="Renting guide" title="Frequently Asked Questions About Renting a House in India">
              Quick answers about house rent, security deposits, maintenance, brokerage and rental agreements.
            </SectionTitle>
          </Reveal>

          <Reveal className="space-y-3">
            {faqs.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div key={faq.question} className={`rounded-2xl border bg-white transition ${open ? "border-primary/30 shadow-lg shadow-primary/5" : "border-slate-100"}`}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : index)}
                    aria-expanded={open}
                    aria-controls={`faq-${index}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <span className={`text-sm font-semibold leading-6 sm:text-base ${open ? "text-primary" : "text-heading"}`}>{faq.question}</span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${open ? "rotate-180 bg-primary text-white" : "bg-primary-light text-primary"}`}>
                      <ChevronDown size={17} />
                    </span>
                  </button>
                  {/* Smooth open/close */}
                  <div id={`faq-${index}`} className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-7 text-body sm:px-6">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-5">
            <Info size={19} className="mt-0.5 shrink-0 text-primary" />
            <p className="text-xs leading-6 text-muted">
              <strong className="text-heading">Disclaimer:</strong> This calculator provides estimated rental expenses for budgeting purposes only.
              Actual rent, deposits, brokerage, maintenance, stamp duty and registration requirements vary by location and agreement. Check local
              rules and your rental agreement before making payments.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// The page is pre-built; reading ?rent= from the address needs a Suspense boundary.
export default function RentCostCalculator() {
  return (
    <Suspense fallback={<div className="mx-auto my-16 h-96 max-w-6xl animate-pulse rounded-3xl bg-slate-50" />}>
      <RentCostPage />
    </Suspense>
  );
}
