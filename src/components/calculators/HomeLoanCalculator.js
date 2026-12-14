"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Home,
  Landmark,
  Percent,
  Calculator,
  TrendingUp,
  ArrowRight,
  Info,
  ChevronDown,
  CheckCircle2,
  Receipt,
  FileText,
  Sparkles,
  Zap,
  ShieldCheck,
  KeyRound,
  ChevronRight,
  Coins,
  Wallet,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import Reveal from "@/components/home/Reveal";
import { money, Money, Chip, NumberInput, Slider, SectionTitle } from "./calcKit";

// Home loan EMI and home buying cost calculator. Sale listings link here with
// ?price= so the listing's price is filled in.

// EMI = P × r × (1 + r)^n / ((1 + r)^n − 1), r = monthly rate, n = months.
function emiOf(principal, yearlyRate, years) {
  const r = yearlyRate / 12 / 100;
  const n = years * 12;
  if (!principal || !n) return 0;
  if (!r) return principal / n;
  return (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1);
}

// RBI loan-to-value limits for housing loans (share of the property value a bank may lend).
const ltvFor = (loan) => (loan <= 3000000 ? 0.9 : loan <= 7500000 ? 0.8 : 0.75);

const lakh = (v) => (v >= 10000000 ? `₹${+(v / 10000000).toFixed(2)} Cr` : `₹${+(v / 100000).toFixed(1)} L`);

const buyCosts = [
  { icon: Wallet, title: "Down payment", text: "The part of the price you pay from savings. Banks cannot lend the full value, so plan for at least 10–25%." },
  { icon: Receipt, title: "Stamp duty & registration", text: "Paid to the state when the sale deed is registered. Usually 5–8% of the property value, depending on the state." },
  { icon: Landmark, title: "Loan processing fee", text: "A one-time lender charge, often 0.25–1% of the loan amount, plus GST. Some banks waive it during offers." },
  { icon: FileText, title: "Legal & technical checks", text: "Fees for title search, property valuation and documentation. Ask the lender for the full list in writing." },
  { icon: Coins, title: "GST (under-construction only)", text: "5% on under-construction homes (1% for affordable housing). Ready-to-move homes with an occupancy certificate attract no GST." },
];

const ltvRows = [
  ["Up to ₹30 lakh", "90%", "10%"],
  ["₹30 lakh – ₹75 lakh", "80%", "20%"],
  ["Above ₹75 lakh", "75%", "25%"],
];

const tips = [
  ["Pay a bigger down payment", "Every extra lakh you pay upfront is a lakh you never pay interest on."],
  ["Choose tenure with care", "A longer tenure lowers the EMI but raises total interest. Pick the shortest tenure your budget can handle."],
  ["Prepay when you can", "Floating-rate home loans taken by individuals usually carry no prepayment charge. Even one extra EMI a year cuts years off the loan."],
  ["Keep your credit score high", "A strong CIBIL score (750+) helps you get a lower rate. Compare offers from at least three lenders."],
];

const faqs = [
  {
    q: "How is home loan EMI calculated?",
    a: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100) and n is the number of monthly instalments. For a ₹50 lakh loan at 8.5% for 20 years, the EMI is about ₹43,391.",
  },
  {
    q: "How much down payment do I need to buy a house in India?",
    a: "Under RBI rules, banks can lend up to 90% of the property value for loans up to ₹30 lakh, 80% for ₹30–75 lakh and 75% above ₹75 lakh. So you need at least 10–25% as down payment, plus stamp duty, registration and other charges from your own savings.",
  },
  {
    q: "Are stamp duty and registration included in the home loan?",
    a: "Generally no. Banks fund a share of the property's agreement value, and stamp duty and registration are paid by the buyer. Some lenders count them in the property cost for smaller loans, so ask your lender.",
  },
  {
    q: "How much salary do I need for a home loan?",
    a: "Lenders usually want your total EMIs, including existing loans, to stay within roughly 40–50% of your take-home pay. This calculator uses 40% to suggest a comfortable salary for the EMI.",
  },
  {
    q: "Should I choose a longer or shorter loan tenure?",
    a: "A longer tenure gives a smaller EMI but you pay much more interest over the life of the loan. A shorter tenure saves interest but needs a higher EMI. Use the tenure slider to compare both.",
  },
  {
    q: "Do I get tax benefits on a home loan?",
    a: "Under the old tax regime, the principal repaid can be claimed under Section 80C (within the ₹1.5 lakh limit) and interest under Section 24(b). The new tax regime does not allow these deductions for a self-occupied home. Limits change, so check the Income Tax Department's latest rules.",
  },
];

function HomeLoanPage({ related }) {
  const searchParams = useSearchParams();

  // No made-up price: empty until the visitor types, or filled from a listing.
  const [price, setPrice] = useState(0);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const [stampPct, setStampPct] = useState(7);
  const [feePct, setFeePct] = useState(0.5);
  const [openFaq, setOpenFaq] = useState(0);
  const [fromListing, setFromListing] = useState(false);

  useEffect(() => {
    const p = Number(searchParams.get("price"));
    if (searchParams.has("price") && Number.isFinite(p) && p > 0) {
      setPrice(Math.round(p));
      setFromListing(true);
      // Start at the smallest down payment the RBI limits allow for this price.
      setDownPct(Math.round((1 - ltvFor(p * 0.9)) * 100));
    }
  }, [searchParams]);

  const down = (price * downPct) / 100;
  const loan = Math.max(0, price - down);
  const emi = emiOf(loan, rate, years);
  const totalPaid = emi * years * 12;
  const interest = Math.max(0, totalPaid - loan);
  const stamp = (price * stampPct) / 100;
  const fee = (loan * feePct) / 100;
  const upfront = down + stamp + fee;
  const salary = emi / 0.4;
  const maxLoan = price * ltvFor(loan);
  const overLtv = loan > maxLoan + 1;
  const interestShare = totalPaid ? (interest / totalPaid) * 100 : 0;

  // Loan left at the end of every 5th year.
  const r = rate / 12 / 100;
  const balanceAfter = (m) => (r ? loan * ((1 + r) ** (years * 12) - (1 + r) ** m) / ((1 + r) ** (years * 12) - 1) : loan * (1 - m / (years * 12)));
  const marks = Array.from({ length: Math.floor(years / 5) }, (_, i) => (i + 1) * 5).filter((y) => y < years);

  const cards = [
    { label: "Loan amount", value: loan, note: `${100 - downPct}% of the property price`, icon: Landmark },
    { label: "Total interest", value: interest, note: `${Math.round(interestShare)}% of everything you repay`, icon: Percent },
    { label: "Total amount payable", value: totalPaid, note: `Principal + interest over ${years} years`, icon: Calculator },
    { label: "Suggested take-home salary", value: salary, note: "EMI within 40% of monthly income", icon: TrendingUp },
  ];

  return (
    <div className="w-full overflow-x-clip bg-white text-body">
      {/* HERO */}
      <section className="relative isolate overflow-hidden px-4 pb-28 pt-10 sm:px-6 sm:pb-32 sm:pt-14">
        <div className="gradient-hero absolute inset-0 -z-10" />
        <div className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-20 top-10 -z-10 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
        <span className="absolute left-[8%] top-40 hidden rounded-2xl bg-white p-3 text-primary shadow-lg shadow-primary/10 motion-safe:animate-[floaty_6s_ease-in-out_infinite] lg:block">
          <Home size={26} />
        </span>
        <span className="absolute right-[9%] top-28 hidden rounded-2xl bg-white p-3 text-amber-500 shadow-lg shadow-primary/10 motion-safe:animate-[floaty_7s_ease-in-out_1s_infinite] lg:block">
          <Landmark size={26} />
        </span>

        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center gap-1 text-xs text-muted">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight size={13} />
            <Link href="/calculators" className="hover:text-primary">Calculators</Link>
            <ChevronRight size={13} />
            <span className="font-semibold text-heading">Home Loan EMI Calculator</span>
          </nav>

          <div className="mx-auto max-w-3xl text-center motion-safe:animate-[fadeUp_0.6s_ease-out_both]">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold tracking-wide text-primary shadow-sm ring-1 ring-primary/10 backdrop-blur">
              <Sparkles size={14} />
              EMI + FULL BUYING COST IN ONE PLACE
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-heading text-balance sm:text-5xl lg:text-[56px]">
              <span className="bg-gradient-to-r from-primary via-secondary to-brand-blue bg-clip-text text-transparent">Home Loan EMI Calculator</span>
              <span className="mt-2 block text-2xl font-bold text-heading sm:text-3xl lg:text-4xl">Plan the true cost of buying a home in India</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-body sm:text-base">
              Find your monthly EMI, total interest and the cash you need upfront for the down payment, stamp duty and loan fees. Change any value
              and see the effect instantly.
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-2 text-xs font-semibold text-heading sm:gap-3 sm:text-sm">
              {[
                [Zap, "Instant results"],
                [CheckCircle2, "100% free"],
                [ShieldCheck, "Uses RBI loan limits"],
              ].map(([Icon, text]) => (
                <li key={text} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-sm ring-1 ring-slate-100">
                  <Icon size={15} className="text-primary" /> {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="relative -mt-20 px-4 pb-14 sm:-mt-24 sm:px-6 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <div
            id="emi-calculator"
            className="scroll-mt-28 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_24px_60px_-20px_rgba(27,20,102,0.25)] motion-safe:animate-[fadeUp_0.7s_ease-out_0.15s_both]"
          >
            {fromListing && (
              <p className="flex items-center gap-2 border-b border-primary/10 bg-primary-light px-5 py-2.5 text-xs font-semibold text-primary sm:px-9">
                <Sparkles size={14} /> Price filled in from the property you were viewing. Change any value to compare.
              </p>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
              {/* INPUTS */}
              <div className="p-5 sm:p-8 lg:p-9">
                <div className="mb-7 flex items-center gap-3">
                  <div className="rounded-xl bg-gradient-to-br from-primary to-secondary p-3 text-white shadow-md shadow-primary/30">
                    <Home size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-heading">Enter Your Loan Details</h2>
                    <p className="mt-0.5 text-xs text-muted">Every result updates as you type.</p>
                  </div>
                </div>

                <NumberInput
                  id="hl-price"
                  label="Property price"
                  value={price}
                  onChange={setPrice}
                  placeholder="e.g. 6000000"
                  helper={price ? `${lakh(price)} · agreement value of the home` : "Enter the price, or tap a quick amount"}
                  chips={[3000000, 5000000, 7500000, 10000000].map((v) => (
                    <Chip key={v} active={price === v} onClick={() => setPrice(v)}>
                      {lakh(v)}
                    </Chip>
                  ))}
                />

                <div className="mt-7 space-y-7 rounded-2xl bg-slate-50 p-4 sm:p-5">
                  <Slider id="hl-down" label={`Down payment · ${money(down)}`} value={downPct} min={10} max={60} onChange={setDownPct} unit="%" presets={[10, 20, 25]} />
                  <Slider id="hl-rate" label="Interest rate (per year)" value={rate} min={6} max={14} step={0.05} onChange={setRate} unit="%" presets={[8.5, 9]} />
                  <Slider id="hl-years" label="Loan tenure" value={years} min={5} max={30} onChange={setYears} unit=" yr" presets={[15, 20, 30]} />
                </div>

                <h3 className="mb-3 mt-7 text-xs font-bold uppercase tracking-wider text-muted">Buying charges</h3>
                <div className="space-y-7 rounded-2xl bg-slate-50 p-4 sm:p-5">
                  <Slider id="hl-stamp" label={`Stamp duty + registration · ${money(stamp)}`} value={stampPct} min={0} max={10} step={0.5} onChange={setStampPct} unit="%" presets={[6, 7]} />
                  <Slider id="hl-fee" label={`Loan processing fee · ${money(fee)}`} value={feePct} min={0} max={2} step={0.05} onChange={setFeePct} unit="%" presets={[0.5, 1]} />
                </div>

                {overLtv && (
                  <p className="mt-5 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800 ring-1 ring-amber-200">
                    <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                    Banks can lend at most {Math.round(ltvFor(loan) * 100)}% for this loan size ({money(maxLoan)}). Increase the down payment to at least{" "}
                    {Math.ceil((1 - ltvFor(loan)) * 100)}%.
                  </p>
                )}
              </div>

              {/* RESULTS */}
              <div className="border-t border-slate-100 bg-gradient-to-b from-slate-50 to-white p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-9" aria-live="polite">
                <div className="lg:sticky lg:top-24">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Your home loan estimate</span>
                  <h2 className="mt-2 text-2xl font-extrabold text-heading">EMI &amp; Cost Breakdown</h2>

                  <div className="btn-shine relative mt-5 overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-secondary p-5 text-white shadow-lg shadow-primary/30 sm:p-6">
                    <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10" />
                    <div className="relative flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-white/85">Monthly EMI</p>
                        {!price && <p className="mt-1 text-xs text-white/75">Enter the property price to see your EMI.</p>}
                        <Money value={emi} className="mt-2 block text-3xl font-extrabold tracking-tight sm:text-[40px]" />
                        <p className="mt-1 text-xs text-white/75">for {years * 12} months at {rate}% a year</p>
                      </div>
                      <div className="rounded-xl bg-white/15 p-3 backdrop-blur">
                        <KeyRound size={24} />
                      </div>
                    </div>
                    {totalPaid > 0 && (
                      <div className="relative mt-5">
                        <div className="flex h-2.5 overflow-hidden rounded-full bg-white/20">
                          <span className="h-full bg-white transition-[width] duration-500" style={{ width: `${100 - interestShare}%` }} />
                          <span className="h-full bg-amber-300 transition-[width] duration-500" style={{ width: `${interestShare}%` }} />
                        </div>
                        <div className="mt-2 flex justify-between text-[11px] text-white/85">
                          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-white" /> Principal {money(loan)}</span>
                          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-300" /> Interest {money(interest)}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Upfront cash */}
                  <div className="mt-4 rounded-2xl border border-primary/15 bg-white p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-body">Cash needed upfront</p>
                        <Money value={upfront} className="block text-2xl font-extrabold text-heading" />
                      </div>
                      <div className="rounded-lg bg-primary-light p-2 text-primary">
                        <Wallet size={18} />
                      </div>
                    </div>
                    <ul className="mt-3 space-y-1 text-xs text-muted">
                      <li className="flex justify-between"><span>Down payment</span><span className="font-semibold tabular-nums text-heading">{money(down)}</span></li>
                      <li className="flex justify-between"><span>Stamp duty + registration</span><span className="font-semibold tabular-nums text-heading">{money(stamp)}</span></li>
                      <li className="flex justify-between"><span>Processing fee</span><span className="font-semibold tabular-nums text-heading">{money(fee)}</span></li>
                    </ul>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {cards.map((c) => {
                      const Icon = c.icon;
                      return (
                        <div key={c.label} className="group rounded-2xl border border-slate-100 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-body">{c.label}</span>
                            <div className="rounded-lg bg-primary-light p-2 text-primary transition group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                              <Icon size={16} />
                            </div>
                          </div>
                          <Money value={c.value} className="block break-words text-xl font-extrabold text-heading" />
                          <p className="mt-1.5 text-xs leading-5 text-muted">{c.note}</p>
                        </div>
                      );
                    })}
                  </div>

                  {marks.length > 0 && loan > 0 && (
                    <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-4">
                      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                        <TrendingUp size={14} className="text-primary" /> Loan left after
                      </p>
                      <ul className="mt-3 space-y-2">
                        {marks.map((y) => {
                          const left = Math.max(0, balanceAfter(y * 12));
                          return (
                            <li key={y} className="flex items-center gap-3 text-sm">
                              <span className="w-16 shrink-0 text-muted">{y} years</span>
                              <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                                <span className="block h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-[width] duration-500" style={{ width: `${(left / loan) * 100}%` }} />
                              </span>
                              <span className="w-24 shrink-0 text-right font-bold tabular-nums text-heading">{money(left)}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  <p className="mt-4 flex gap-2 text-xs leading-5 text-muted">
                    <Info size={15} className="mt-0.5 shrink-0 text-primary" />
                    Estimates only. Your lender&apos;s rate, fees and eligibility decide the final EMI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS EMI (answer first) */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <Reveal>
            <SectionTitle eyebrow="The basics" title="What Is a Home Loan EMI?" />
            <div className="mt-4 space-y-4 text-sm leading-7 text-body sm:text-base">
              <p>
                <strong className="text-heading">A home loan EMI (equated monthly instalment) is the fixed amount you pay your lender every month until the loan is
                repaid.</strong> Each EMI has two parts: interest on the balance and a slice of the principal. Early EMIs are mostly interest; later ones
                mostly repay principal.
              </p>
              <p>Three things decide your EMI: the loan amount, the interest rate and the tenure. Raise the loan or the rate and the EMI rises. Stretch the tenure and the EMI falls, but total interest climbs.</p>
            </div>
          </Reveal>
          <Reveal delay={120} className="rounded-3xl bg-gradient-to-br from-primary-light via-white to-secondary-light p-6 ring-1 ring-primary/10 sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">EMI formula</p>
            <p className="mt-2 font-mono text-lg font-bold text-primary sm:text-xl">EMI = P × r × (1+r)ⁿ ÷ ((1+r)ⁿ − 1)</p>
            <ul className="mt-4 space-y-1.5 text-sm text-body">
              <li><strong className="text-heading">P</strong> = loan amount</li>
              <li><strong className="text-heading">r</strong> = monthly rate (annual rate ÷ 12 ÷ 100)</li>
              <li><strong className="text-heading">n</strong> = number of monthly EMIs</li>
            </ul>
            <p className="mt-4 rounded-xl bg-white p-3 text-sm text-body ring-1 ring-slate-100">
              <strong className="text-heading">Example:</strong> ₹50 lakh at 8.5% for 20 years = EMI of about <strong className="text-primary">₹43,391</strong>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* TOTAL COST OF BUYING */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionTitle eyebrow="Beyond the EMI" title="Total Cost of Buying a House in India">
              The price on the listing is not what you finally pay. Budget for these costs before you book a flat, because most of them come from your
              own pocket, not the loan.
            </SectionTitle>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {buyCosts.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal as="article" key={item.title} delay={i * 80} className="group h-full rounded-2xl border border-slate-100 bg-white p-6 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                  <div className="mb-5 inline-flex rounded-xl bg-primary-light p-3 text-primary transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-base font-bold text-heading">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-body">{item.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* LTV */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionTitle eyebrow="Loan eligibility" title="How Much Home Loan Can You Get?">
              RBI caps how much of a home&apos;s value a bank can lend, called the loan-to-value (LTV) ratio. The rest is your down payment. Your income,
              existing EMIs, age and credit score then decide the final amount a lender approves.
            </SectionTitle>
          </Reveal>
          <Reveal delay={120} className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">RBI loan-to-value limits for home loans</caption>
              <thead className="bg-primary text-white">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Loan amount</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Max loan (LTV)</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Min down payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ltvRows.map(([a, b, c]) => (
                  <tr key={a} className="transition hover:bg-primary-light/50">
                    <td className="px-5 py-3.5 font-medium text-heading">{a}</td>
                    <td className="px-5 py-3.5 font-bold text-primary">{b}</td>
                    <td className="px-5 py-3.5 text-body">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* TIPS */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionTitle center eyebrow="Save money" title="4 Smart Ways to Lower Your Home Loan EMI and Interest" />
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {tips.map(([title, text], i) => (
              <Reveal as="article" key={title} delay={i * 80} className="group relative h-full overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                <span className="pointer-events-none absolute -right-2 -top-6 text-[88px] font-extrabold leading-none text-primary/[0.06]">0{i + 1}</span>
                <div className="relative flex items-start gap-3">
                  <span className="rounded-lg bg-amber-50 p-2 text-amber-500"><Lightbulb size={18} /></span>
                  <div>
                    <h3 className="text-base font-bold text-heading">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-body">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-r from-brand-deep via-primary to-secondary p-7 text-white sm:p-10">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-2xl font-extrabold">Found your budget? Find your home.</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">Browse verified homes for sale and new projects that fit the EMI you are comfortable with.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/properties?tab=buy" className="btn-shine relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-primary shadow-lg transition hover:-translate-y-0.5">
                  Homes for sale <ArrowRight size={17} />
                </Link>
                <a href="#emi-calculator" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/40 transition hover:bg-white/10">
                  Recalculate EMI
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related listings and guides (server-rendered), above the FAQ */}
      {related}

      {/* FAQ */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal className="mb-10">
            <SectionTitle center eyebrow="Home loan guide" title="Home Loan EMI: Frequently Asked Questions" />
          </Reveal>
          <Reveal className="space-y-3">
            {faqs.map((f, index) => {
              const open = openFaq === index;
              return (
                <div key={f.q} className={`rounded-2xl border bg-white transition ${open ? "border-primary/30 shadow-lg shadow-primary/5" : "border-slate-100"}`}>
                  <button type="button" onClick={() => setOpenFaq(open ? -1 : index)} aria-expanded={open} aria-controls={`hl-faq-${index}`} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6">
                    <h3 className={`text-sm font-semibold leading-6 sm:text-base ${open ? "text-primary" : "text-heading"}`}>{f.q}</h3>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${open ? "rotate-180 bg-primary text-white" : "bg-primary-light text-primary"}`}>
                      <ChevronDown size={17} />
                    </span>
                  </button>
                  <div id={`hl-faq-${index}`} className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-7 text-body sm:px-6">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-5">
            <Info size={19} className="mt-0.5 shrink-0 text-primary" />
            <p className="text-xs leading-6 text-muted">
              <strong className="text-heading">Disclaimer:</strong> This calculator gives estimates for planning only. Interest rates, fees, stamp duty,
              loan eligibility and tax rules vary by lender and state and change over time. Confirm the final figures with your lender and your
              state&apos;s registration department before you pay.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// The page is pre-built; reading ?price= from the address needs a Suspense boundary.
export default function HomeLoanCalculator({ related }) {
  return (
    <Suspense fallback={<div className="mx-auto my-16 h-96 max-w-6xl animate-pulse rounded-3xl bg-slate-50" />}>
      <HomeLoanPage related={related} />
    </Suspense>
  );
}
