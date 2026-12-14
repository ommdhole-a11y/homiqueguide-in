"use client";

import { Suspense, useEffect, useState } from "react";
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
} from "lucide-react";
import { rentCostFaqs as faqs } from "@/data/rentCostFaqs";

// Full rent cost calculator page for tenants. Rental listings link here with
// ?rent=&deposit=&maintenance= so the listing's figures are filled in.

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));

function NumberInput({ id, label, value, onChange, helper }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-heading">
        {label}
      </label>
      <div className="flex items-center rounded-xl border border-slate-200 bg-white px-3 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
        <IndianRupee size={17} className="shrink-0 text-muted" />
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min="0"
          value={value}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
          className="w-full bg-transparent py-3 pl-2 text-sm font-semibold text-heading outline-none"
        />
      </div>
      {helper && <p className="mt-1.5 text-xs text-muted">{helper}</p>}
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
  {
    number: "01",
    title: "Calculate Your Move-in Cost",
    formula: "Security Deposit + First Month's Rent + Maintenance + Brokerage",
    detail: "This is the estimated amount you need before occupying the property.",
  },
  {
    number: "02",
    title: "Calculate Monthly Rental Cost",
    formula: "Monthly Rent + Monthly Maintenance",
    detail: "This gives you the recurring housing expense, excluding one-time charges.",
  },
  {
    number: "03",
    title: "Calculate Total Cost of Stay",
    formula: "Total Rent Over Stay + Maintenance Over Stay + Brokerage",
    detail: "Rent increases are applied after every 12 months according to your selected percentage.",
  },
  {
    number: "04",
    title: "Calculate Suggested Salary",
    formula: "Monthly Rental Cost ÷ 0.30",
    detail: "This uses a budgeting guideline where housing expenses account for 30% of take-home income.",
  },
];

const checks = [
  {
    icon: Receipt,
    title: "Read the Rental Agreement",
    detail:
      "Check the monthly rent, agreement duration, notice period, rent revision, maintenance responsibility and payment dates. Keep a signed copy for your records.",
  },
  {
    icon: ShieldCheck,
    title: "Understand Deposit Refund Terms",
    detail:
      "Confirm when your security deposit will be returned and what deductions are permitted. Record the property's condition before moving in.",
  },
  {
    icon: CalendarDays,
    title: "Check the Agreement Duration",
    detail:
      "Many rental arrangements use 11-month terms. However, registration requirements depend on applicable central and state laws. Do not assume every 11-month agreement is exempt from registration.",
  },
  {
    icon: Building2,
    title: "Confirm Maintenance Charges",
    detail: "Ask whether society maintenance, water charges, parking and other common expenses are included in rent or billed separately.",
  },
];

function RentCostPage() {
  const searchParams = useSearchParams();

  const [rent, setRent] = useState(20000);
  const [deposit, setDeposit] = useState(40000);
  const [maintenance, setMaintenance] = useState(0);
  const [brokerage, setBrokerage] = useState(0);
  const [months, setMonths] = useState(11);
  const [increase, setIncrease] = useState(5);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const urlRent = Number(searchParams.get("rent"));
    const urlDeposit = Number(searchParams.get("deposit"));
    const urlMaintenance = Number(searchParams.get("maintenance"));

    const initialRent = searchParams.has("rent") && Number.isFinite(urlRent) && urlRent >= 0 ? urlRent : 20000;
    setRent(initialRent);
    setDeposit(searchParams.has("deposit") && Number.isFinite(urlDeposit) && urlDeposit >= 0 ? urlDeposit : initialRent * 2);
    setMaintenance(searchParams.has("maintenance") && Number.isFinite(urlMaintenance) && urlMaintenance >= 0 ? urlMaintenance : 0);
  }, [searchParams]);

  const monthlyCost = rent + maintenance;
  const moveInCost = deposit + rent + maintenance + brokerage;
  const totalRent = Array.from({ length: months }, (_, index) => rent * Math.pow(1 + increase / 100, Math.floor(index / 12))).reduce(
    (total, amount) => total + amount,
    0
  );
  const totalStayCost = totalRent + maintenance * months + brokerage;
  const suggestedSalary = monthlyCost / 0.3;

  const resultCards = [
    { label: "Monthly Rental Cost", value: money(monthlyCost), description: "Monthly rent + maintenance", icon: Wallet },
    { label: "Total Cost of Stay", value: money(totalStayCost), description: `Total for ${months} months, including brokerage`, icon: Calculator },
    { label: "Refundable Security Deposit", value: money(deposit), description: "Expected deposit before any deductions", icon: ShieldCheck },
    { label: "Suggested Monthly Salary", value: money(suggestedSalary), description: "Based on keeping housing costs within 30% of income", icon: TrendingUp },
  ];

  return (
    <div className="w-full bg-white text-body">
      {/* SECTION 1: HERO + CALCULATOR */}
      <section className="px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-9 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-xs font-semibold text-primary">
              <Calculator size={15} />
              FREE RENT CALCULATOR FOR INDIA
            </span>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-heading sm:text-4xl lg:text-5xl">
              Rent Cost Calculator – Calculate Your Total House Renting Cost in India
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-body sm:text-base">
              Planning to rent a flat or house? Calculate your monthly rent, security deposit, maintenance, brokerage and total moving-in expenses in
              seconds. Get a clear estimate of your rental budget before choosing your next home.
            </p>
          </div>

          <div id="rent-calculator" className="scroll-mt-28 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* INPUT PANEL */}
              <div className="p-5 sm:p-8 lg:p-9">
                <div className="mb-7">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-primary-light p-3 text-primary">
                      <Home size={22} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-heading">Enter Your Rental Details</h2>
                      <p className="mt-1 text-xs text-muted">Adjust the values to calculate your expenses.</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <NumberInput id="rc-rent" label="Monthly Rent" value={rent} onChange={setRent} />
                  <NumberInput id="rc-deposit" label="Security Deposit" value={deposit} onChange={setDeposit} helper="Refundable as per agreement" />
                  <NumberInput id="rc-maint" label="Monthly Maintenance" value={maintenance} onChange={setMaintenance} />
                  <NumberInput id="rc-broker" label="Brokerage (One-time)" value={brokerage} onChange={setBrokerage} helper="Enter 0 if there is no brokerage" />
                </div>

                {/* DURATION */}
                <div className="mt-8">
                  <div className="mb-3 flex items-center justify-between">
                    <label htmlFor="rc-months" className="text-sm font-semibold text-heading">How long will you stay?</label>
                    <span className="rounded-lg bg-primary-light px-3 py-1.5 text-sm font-bold text-primary">{months} Months</span>
                  </div>
                  <input
                    id="rc-months"
                    type="range"
                    min="1"
                    max="60"
                    value={months}
                    onChange={(e) => setMonths(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-primary"
                  />
                  <div className="mt-2 flex justify-between text-xs text-muted">
                    <span>1 Month</span>
                    <span>60 Months</span>
                  </div>
                </div>

                {/* RENT INCREASE */}
                <div className="mt-7">
                  <div className="mb-3 flex items-center justify-between">
                    <label htmlFor="rc-increase" className="text-sm font-semibold text-heading">Yearly Rent Increase</label>
                    <span className="rounded-lg bg-primary-light px-3 py-1.5 text-sm font-bold text-primary">{increase}%</span>
                  </div>
                  <input
                    id="rc-increase"
                    type="range"
                    min="0"
                    max="15"
                    step="0.5"
                    value={increase}
                    onChange={(e) => setIncrease(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-primary"
                  />
                  <div className="mt-2 flex justify-between text-xs text-muted">
                    <span>0%</span>
                    <span>15%</span>
                  </div>
                </div>

                <p className="mt-6 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-muted">
                  <Info size={16} className="mt-0.5 shrink-0 text-primary" />
                  Your rent increase is applied after every 12 months. All calculations update automatically.
                </p>
              </div>

              {/* RESULTS PANEL */}
              <div className="border-t border-slate-100 bg-slate-50/70 p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-9" aria-live="polite">
                <div className="mb-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">YOUR RENTAL ESTIMATE</span>
                  <h2 className="mt-2 text-2xl font-bold text-heading">Your Rental Cost Breakdown</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">See how much you need to move in and what your home will cost over your entire stay.</p>
                </div>

                <div className="rounded-2xl bg-primary p-5 text-white sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white/80">Money Needed to Move In</p>
                      <p className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{money(moveInCost)}</p>
                    </div>
                    <div className="rounded-xl bg-white/15 p-3">
                      <Home size={25} />
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-white/75">Deposit + first month&apos;s rent + maintenance + brokerage</p>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {resultCards.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="rounded-2xl border border-slate-100 bg-white p-4">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-xs font-medium text-body">{item.label}</span>
                          <div className="rounded-lg bg-primary-light p-2 text-primary">
                            <Icon size={17} />
                          </div>
                        </div>
                        <p className="break-words text-xl font-bold text-heading">{item.value}</p>
                        <p className="mt-2 text-xs leading-5 text-muted">{item.description}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex gap-2 rounded-xl border border-slate-100 bg-white p-4">
                  <Info size={16} className="mt-0.5 shrink-0 text-primary" />
                  <p className="text-xs leading-5 text-muted">Deposit recovery is an estimate. Actual refunds depend on your agreement and any valid deductions.</p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-muted">Free online rent cost calculator for tenants, students, working professionals and families in India.</p>
        </div>
      </section>

      {/* SECTION 2: UNDERSTANDING RENTAL COSTS */}
      <section className="bg-slate-50 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">UNDERSTANDING YOUR RENTAL EXPENSES</span>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-heading sm:text-3xl">What Are the Different Costs of Renting a House?</h2>
            <p className="mt-4 text-sm leading-7 text-body">
              Finding a house within your budget is only the first step. The actual cost of renting a property includes several expenses beyond the
              monthly rent. Before moving into a new flat, understand each charge so you can plan your finances without unexpected surprises.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {costItems.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-2xl border border-slate-100 bg-white p-5">
                  <div className="mb-4 inline-flex rounded-xl bg-primary-light p-3 text-primary">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-base font-bold text-heading">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-body">{item.description}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-5 sm:p-7">
            <h3 className="text-lg font-bold text-heading">Don&apos;t forget additional moving expenses</h3>
            <p className="mt-2 text-sm leading-7 text-body">
              Apart from these four major costs, you may also need to budget for packers and movers, electricity, water bills, internet installation,
              parking and household essentials. These charges are not included in the calculator, so keep a separate moving budget for them.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW CALCULATION WORKS */}
      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">RENT CALCULATION GUIDE</span>
            <h2 className="mt-3 text-2xl font-bold text-heading sm:text-3xl">How to Calculate the Total Cost of Renting a House</h2>
            <p className="mt-4 text-sm leading-7 text-body">
              Calculating your rental expenses is simple when you understand the basic formulas. Our house rent calculator combines your upfront
              payments and recurring monthly expenses to give you a complete rental cost estimate.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-2">
            {steps.map((item) => (
              <article key={item.number} className="rounded-2xl border border-slate-100 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-primary-light px-3 py-2 text-sm font-bold text-primary">{item.number}</span>
                  <h3 className="text-base font-bold text-heading">{item.title}</h3>
                </div>
                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">Calculation Formula</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-primary">{item.formula}</p>
                </div>
                <p className="mt-4 text-sm leading-6 text-body">{item.detail}</p>
              </article>
            ))}
          </div>

          {/* EXAMPLE */}
          <div className="mt-7 rounded-2xl bg-primary-light p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <Lightbulb size={22} className="text-primary" />
              <h3 className="text-lg font-bold text-heading">Example: Renting a House for ₹20,000 Per Month</h3>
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
                <div key={label} className="rounded-xl bg-white p-3">
                  <p className="text-xs text-muted">{label}</p>
                  <p className="mt-1 text-lg font-bold text-heading">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-primary/10 pt-4">
              <span className="text-sm font-semibold text-heading">Total Estimated Move-in Cost</span>
              <span className="text-2xl font-bold text-primary">₹82,000</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: RENTING CHECKLIST */}
      <section className="bg-slate-50 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">BEFORE YOU SIGN</span>
            <h2 className="mt-3 text-2xl font-bold text-heading sm:text-3xl">Important Things to Check Before Renting a House in India</h2>
            <p className="mt-4 text-sm leading-7 text-body">
              A property may look affordable initially, but unclear rental terms can increase your expenses later. Review these important points
              before paying a deposit or signing your rental agreement.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {checks.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 sm:p-6">
                  <div className="h-fit rounded-xl bg-primary-light p-3 text-primary">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-heading">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-body">{item.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: RENT BUDGET TIPS */}
      <section className="px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-9 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">SMART RENTAL BUDGETING</span>
              <h2 className="mt-3 text-2xl font-bold leading-tight text-heading sm:text-3xl">How Much of Your Salary Should You Spend on House Rent?</h2>
              <p className="mt-4 text-sm leading-7 text-body">
                Choosing a rental property is not just about finding the lowest monthly rent. Your housing expenses should also leave enough money for
                groceries, transportation, savings, EMIs and other everyday needs.
              </p>
              <p className="mt-4 text-sm leading-7 text-body">
                A commonly used budgeting guideline is to keep housing expenses within 30% of your monthly take-home salary. This is a planning
                guideline, not a fixed financial rule. Your ideal rental budget will depend on your income, location, family size and existing
                expenses.
              </p>
              <p className="mt-4 text-sm leading-7 text-body">
                Our rent affordability calculator uses this 30% guideline to estimate a suggested monthly take-home salary based on rent and
                maintenance.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-primary-light p-3 text-primary">
                  <PiggyBank size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-heading">Simple Rent Budget Example</h3>
                  <p className="text-xs text-muted">Based on a 30% housing budget</p>
                </div>
              </div>
              <div className="mt-7 space-y-5">
                {[
                  ["Monthly Take-home Salary", "₹50,000"],
                  ["Suggested Housing Budget", "₹15,000"],
                  ["Remaining Monthly Income", "₹35,000"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                    <span className="text-sm text-body">{label}</span>
                    <span className="text-base font-bold text-heading">{value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl bg-white p-4">
                <div className="flex items-center gap-2 text-primary">
                  <CheckCircle2 size={18} />
                  <span className="text-sm font-semibold">Plan beyond monthly rent</span>
                </div>
                <p className="mt-2 text-xs leading-6 text-muted">Keep a separate amount for your deposit, moving expenses, utilities and emergency savings.</p>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-primary p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-bold">Ready to plan your rental budget?</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
                  Use the free rent cost calculator above to estimate your upfront expenses, monthly housing cost and total rental budget.
                </p>
              </div>
              <a
                href="#rent-calculator"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary transition hover:bg-slate-100"
              >
                Calculate Rent <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQ */}
      <section className="bg-slate-50 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">RENTING GUIDE</span>
            <h2 className="mt-3 text-2xl font-bold text-heading sm:text-3xl">Frequently Asked Questions About Renting a House in India</h2>
            <p className="mt-3 text-sm leading-7 text-body">
              Find quick answers to common questions about house rent, security deposits, maintenance, brokerage and rental agreements.
            </p>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-100 bg-white px-5 sm:px-7">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold leading-6 text-heading sm:text-base">{faq.question}</span>
                  <ChevronDown size={19} className={`shrink-0 text-primary transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
                </button>
                {openFaq === index && <p className="mt-3 pr-5 text-sm leading-7 text-body">{faq.answer}</p>}
              </div>
            ))}
          </div>

          <div className="mt-7 flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-5">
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
    <Suspense fallback={<div className="mx-auto my-16 h-96 max-w-6xl animate-pulse rounded-2xl bg-slate-50" />}>
      <RentCostPage />
    </Suspense>
  );
}
