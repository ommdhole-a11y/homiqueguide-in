"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Home,
  Wallet,
  ShieldCheck,
  Calculator,
  IndianRupee,
  TrendingUp,
  Info,
  ChevronDown,
} from "lucide-react";

// Rent cost calculator for tenants. A listing's "Calculate rent cost" button
// opens it with ?rent=&deposit=&maintenance= filled in.

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));

const faqs = [
  {
    question: "How much security deposit should I pay?",
    answer:
      "The security deposit depends on the city, landlord and rental agreement. In many Indian cities, landlords commonly ask for 2–10 months of rent. Always confirm the amount and refund conditions in writing.",
  },
  {
    question: "Why are most rental agreements for 11 months?",
    answer:
      "Many residential rental agreements are made for 11 months to avoid compulsory registration requirements that generally apply to leases exceeding one year. State-specific rules may differ.",
  },
  {
    question: "Is the security deposit refundable?",
    answer:
      "Yes, it is generally refundable when you vacate the property. The landlord may deduct agreed unpaid rent, utility bills or documented damage costs as permitted by the agreement.",
  },
  {
    question: "What is monthly maintenance in rent?",
    answer:
      "Maintenance covers common facilities such as lift services, security, cleaning and building upkeep. Check whether maintenance is included in your rent or charged separately.",
  },
  {
    question: "How much brokerage do I need to pay?",
    answer:
      "Brokerage is a one-time fee paid to a property broker. It varies by city and agreement, but one month's rent is a common arrangement in many Indian rental markets. Confirm the fee before proceeding.",
  },
  {
    question: "How is yearly rent increase calculated?",
    answer:
      "The calculator applies your selected percentage increase after every 12 months. For example, a 5% increase means ₹20,000 rent becomes ₹21,000 from the 13th month.",
  },
];

// Kept outside the calculator so the input keeps focus while typing.
function NumberInput({ id, label, value, onChange }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-heading">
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
    </div>
  );
}

function RentCostInner() {
  const searchParams = useSearchParams();

  const [rent, setRent] = useState(20000);
  const [deposit, setDeposit] = useState(40000);
  const [maintenance, setMaintenance] = useState(0);
  const [brokerage, setBrokerage] = useState(0);
  const [months, setMonths] = useState(11);
  const [increase, setIncrease] = useState(5);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const urlRent = Number(searchParams.get("rent")) || 20000;
    const urlDeposit = Number(searchParams.get("deposit"));
    const urlMaintenance = Number(searchParams.get("maintenance"));

    setRent(urlRent);
    setDeposit(searchParams.has("deposit") && Number.isFinite(urlDeposit) ? Math.max(0, urlDeposit) : urlRent * 2);
    setMaintenance(searchParams.has("maintenance") && Number.isFinite(urlMaintenance) ? Math.max(0, urlMaintenance) : 0);
  }, [searchParams]);

  const monthlyCost = rent + maintenance;
  const moveInCost = deposit + rent + maintenance + brokerage;

  // Rent rises by the chosen percentage every 12 months.
  const totalRent = Array.from({ length: months }, (_, index) => rent * Math.pow(1 + increase / 100, Math.floor(index / 12))).reduce(
    (total, amount) => total + amount,
    0
  );
  const totalStayCost = totalRent + maintenance * months + brokerage;
  const salary = monthlyCost / 0.3;

  const results = [
    { label: "Monthly Cost", value: formatCurrency(monthlyCost), description: "Rent + monthly maintenance", icon: Wallet },
    { label: "Total Cost of Stay", value: formatCurrency(totalStayCost), description: "Including rent increases and brokerage", icon: Calculator },
    { label: "Refundable Deposit", value: formatCurrency(deposit), description: "Expected amount returned when leaving", icon: ShieldCheck },
    { label: "Suggested Take-home Salary", value: formatCurrency(salary), description: "Based on the 30% income rule", icon: TrendingUp },
  ];

  return (
    <section className="w-full">
      <div className="mx-auto max-w-5xl">
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          {/* Calculator Inputs */}
          <div className="p-5 sm:p-8">
            <div className="mb-7">
              <div className="mb-2 flex items-center gap-2">
                <div className="rounded-lg bg-primary-light p-2 text-primary">
                  <Home size={20} />
                </div>
                <h2 className="text-xl font-bold text-heading">Rental Details</h2>
              </div>
              <p className="text-sm text-muted">Enter your rental details to estimate your total housing cost.</p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <NumberInput id="rc-rent" label="Monthly Rent" value={rent} onChange={setRent} />
              <NumberInput id="rc-deposit" label="Security Deposit" value={deposit} onChange={setDeposit} />
              <NumberInput id="rc-maint" label="Monthly Maintenance" value={maintenance} onChange={setMaintenance} />
              <NumberInput id="rc-broker" label="Brokerage (One-time)" value={brokerage} onChange={setBrokerage} />
            </div>

            {/* Duration Slider */}
            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <label htmlFor="rc-months" className="text-sm font-semibold text-heading">Duration of Stay</label>
                <span className="rounded-lg bg-primary-light px-3 py-1 text-sm font-bold text-primary">{months} Months</span>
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

            {/* Rent Increase Slider */}
            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between">
                <label htmlFor="rc-increase" className="text-sm font-semibold text-heading">Yearly Rent Increase</label>
                <span className="rounded-lg bg-primary-light px-3 py-1 text-sm font-bold text-primary">{increase}%</span>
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
          </div>

          {/* Results */}
          <div className="border-t border-slate-100 bg-slate-50/70 p-5 sm:p-8">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-heading">Your Rental Cost Breakdown</h2>
              <p className="mt-1 text-sm text-muted">Here&apos;s what your rental budget looks like.</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Highlighted Move-in Card */}
              <div className="rounded-2xl bg-primary p-5 text-white shadow-sm sm:col-span-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-white/80">Money Needed to Move In</p>
                    <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{formatCurrency(moveInCost)}</p>
                    <p className="mt-2 text-xs text-white/75">Deposit + first month&apos;s rent + maintenance + brokerage</p>
                  </div>
                  <div className="rounded-xl bg-white/15 p-3">
                    <Home size={24} />
                  </div>
                </div>
              </div>

              {results.map((result) => {
                const Icon = result.icon;
                return (
                  <div key={result.label} className="rounded-2xl border border-slate-100 bg-white p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm font-medium text-body">{result.label}</p>
                      <div className="rounded-lg bg-primary-light p-2 text-primary">
                        <Icon size={18} />
                      </div>
                    </div>
                    <p className="text-2xl font-bold tracking-tight text-heading">{result.value}</p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{result.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-xl border border-slate-100 bg-white p-4">
              <Info size={17} className="mt-0.5 shrink-0 text-primary" />
              <p className="text-xs leading-relaxed text-muted">
                These figures are estimates. The actual refundable deposit depends on your rental agreement and any applicable deductions.
              </p>
            </div>
          </div>

          {/* FAQ */}
          <div className="border-t border-slate-100 p-5 sm:p-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-heading">Frequently Asked Questions</h2>
              <p className="mt-1 text-sm text-muted">Everything you need to know before renting a home in India.</p>
            </div>

            <div className="divide-y divide-slate-100">
              {faqs.map((faq, index) => (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                    aria-expanded={openFaq === index}
                  >
                    <span className="text-sm font-semibold text-heading">{faq.question}</span>
                    <ChevronDown size={18} className={`shrink-0 text-muted transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === index && <p className="mt-3 pr-6 text-sm leading-7 text-body">{faq.answer}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// The calculator pages are pre-built; reading ?rent= needs a Suspense boundary.
export default function RentCostCalculator() {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-slate-50" />}>
      <RentCostInner />
    </Suspense>
  );
}
