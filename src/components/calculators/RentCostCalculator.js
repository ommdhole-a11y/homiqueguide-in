"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Home,
  Wallet,
  ShieldCheck,
  Calculator,
  TrendingUp,
  ArrowRight,
  Info,
  CheckCircle2,
  Building2,
  Receipt,
  Lightbulb,
  Sparkles,
  Zap,
  KeyRound,
  ChevronRight,
  Coins,
} from "lucide-react";
import Reveal from "@/components/home/Reveal";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { money, Money, Chip, NumberInput, Slider, SectionTitle } from "./calcKit";
import { rentCostFaqs as faqs } from "@/data/rentCostFaqs";

// Full rent cost calculator page for tenants. Rental listings link here with
// ?rent=&deposit=&maintenance= so the listing's figures are filled in.

const costItems = [
  { icon: Home, title: "Monthly House Rent", description: "The amount you pay your landlord every month to occupy the property." },
  { icon: ShieldCheck, title: "Security Deposit", description: "An upfront refundable amount held by the landlord, subject to your agreement and applicable deductions." },
  { icon: Building2, title: "Society Maintenance", description: "Regular charges for building upkeep, security, lifts and common facilities." },
  { icon: Receipt, title: "Brokerage Charges", description: "A one-time service fee paid to a property agent when a rental transaction is completed." },
];

function RentCostPage({ guide, related }) {
  // Read listing figures from the address after load, so the page itself stays
  // fully pre-rendered (heading and guide text in the HTML for search engines).
  const [searchParams, setSearchParams] = useState(null);
  useEffect(() => setSearchParams(new URLSearchParams(window.location.search)), []);

  // No made-up numbers: empty until the visitor types, or filled from a listing.
  const [rent, setRent] = useState(0);
  const [deposit, setDeposit] = useState(0);
  const [maintenance, setMaintenance] = useState(0);
  const [brokerage, setBrokerage] = useState(0);
  const [months, setMonths] = useState(11);
  const [increase, setIncrease] = useState(5);
  const [fromListing, setFromListing] = useState(false);

  useEffect(() => {
    if (!searchParams) return;
    const urlRent = Number(searchParams.get("rent"));
    const urlDeposit = Number(searchParams.get("deposit"));
    const urlMaintenance = Number(searchParams.get("maintenance"));
    const hasRent = searchParams.has("rent") && Number.isFinite(urlRent) && urlRent > 0;
    setFromListing(hasRent);
    if (!hasRent) return;
    setRent(urlRent);
    setDeposit(Number.isFinite(urlDeposit) && urlDeposit >= 0 ? urlDeposit : 0);
    setMaintenance(Number.isFinite(urlMaintenance) && urlMaintenance >= 0 ? urlMaintenance : 0);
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
              <span className="bg-gradient-to-r from-primary via-secondary to-brand-blue bg-clip-text text-transparent">Rent Cost Calculator</span>{" "}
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
                  <NumberInput id="rc-rent" label="Monthly Rent" value={rent} onChange={setRent} placeholder="e.g. 25000" />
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
                        {!rent && <p className="mt-1 text-xs text-white/75">Enter the monthly rent to see your costs.</p>}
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

      {/* Reading part (server-rendered) */}
      {guide}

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

      {/* SECTION 4: NEXT STEP */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-deep via-primary to-secondary p-7 text-white sm:p-10">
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
                <Link href="/property-for-rent" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/40 transition hover:bg-white/10">
                  Browse rentals
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related listings and guides (server-rendered), above the FAQ */}
      {related}

      {/* SECTION 5: FAQ */}
      <FaqWithGuide
        className="bg-slate-50"
        intro="Quick answers about house rent, security deposits, maintenance, brokerage and rental agreements."
        faqs={faqs.map((x) => ({ q: x.question, a: x.answer }))}
      >
        <div className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-5">
          <Info size={19} className="mt-0.5 shrink-0 text-primary" />
          <p className="text-xs leading-6 text-muted">
            <strong className="text-heading">Disclaimer:</strong> This calculator provides estimated rental expenses for budgeting purposes only.
              Actual rent, deposits, brokerage, maintenance, stamp duty and registration requirements vary by location and agreement. Check local
              rules and your rental agreement before making payments.
          </p>
        </div>
      </FaqWithGuide>
    </div>
  );
}

export default function RentCostCalculator({ guide, related }) {
  return <RentCostPage guide={guide} related={related} />;
}
