"use client";

// SIP, rental yield, home budget, area converter and property return.
// Loan limits come from lib/propertyMath.js so every tool agrees.
import { useMemo, useState } from "react";
import { Chip, Money, NumberInput, Slider } from "./calcKit";
import { maxLoanForPrice } from "@/lib/propertyMath";
import { shortInr } from "@/lib/utils";
import { BIGHA } from "@/data/landUnits";

const pctText = (n) => (Number.isFinite(n) ? `${n.toFixed(2)}%` : "–");
// ask: shown until the visitor has typed the numbers the answer needs.
export function Layout({ inputs, title, main, sub, rows = [], bar, note, ask }) {
  const total = bar?.reduce((s, b) => s + Math.max(0, b.value), 0) || 0;
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="space-y-6">{inputs}</div>
      <div className="h-fit rounded-3xl bg-gradient-to-br from-brand-deep via-[#2E1FA6] to-primary p-6 text-white shadow-xl shadow-primary/25 lg:sticky lg:top-24" aria-live="polite">
        <p className="text-sm font-semibold text-white/80">{title}</p>
        {ask && <p className="mt-3 rounded-2xl border border-dashed border-white/35 p-5 text-base font-semibold leading-7">{ask}</p>}
        {!ask && <><p className="mt-1 text-4xl font-extrabold tracking-tight">{typeof main === "number" ? <Money value={main} /> : main}</p>
        {sub && <p className="mt-1.5 text-sm text-white/80">{sub}</p>}
        {total > 0 && (
          <div className="mt-5">
            <div className="flex h-3 overflow-hidden rounded-full bg-white/15" aria-hidden="true">{bar.map((b) => <span key={b.label} style={{ width: `${(Math.max(0, b.value) / total) * 100}%`, background: b.color }} />)}</div>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-white/85">{bar.map((b) => <li key={b.label} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: b.color }} />{b.label} {shortInr(b.value) || "₹0"}</li>)}</ul>
          </div>
        )}
        <dl className="mt-5 divide-y divide-white/15 border-t border-white/15">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2.5 text-sm"><dt className="text-white/80">{k}</dt><dd className="text-right font-bold">{typeof v === "number" ? <Money value={v} /> : v}</dd></div>)}</dl></>}
        {note && <p className="mt-3 text-xs leading-5 text-white/70">{note}</p>}
      </div>
    </div>
  );
}
const money = (set, list) => list.map((n) => <Chip key={n} onClick={() => set(n)}>{shortInr(n)}</Chip>);

export function Sip() {
  const [monthly, setMonthly] = useState(0);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);
  const [step, setStep] = useState(0);
  const [infl, setInfl] = useState(6);
  const r = useMemo(() => {
    let value = 0; let put = 0; let m = monthly;
    for (let i = 0; i < years * 12; i++) { if (i && i % 12 === 0) m *= 1 + step / 100; value = (value + m) * (1 + rate / 1200); put += m; }
    return { value, put, real: value / (1 + infl / 100) ** years };
  }, [monthly, rate, years, step, infl]);
  return <Layout ask={!monthly && "Enter the amount you can invest each month to see what it may grow to."} title={`Value after ${years} years`} main={r.value} sub={`${shortInr(r.real)} in today's money`} bar={[{ label: "You put in", value: r.put, color: "#C4B5FD" }, { label: "Growth", value: r.value - r.put, color: "#34D399" }]} rows={[["You put in", r.put], ["Estimated growth", r.value - r.put]]} note="An estimate. Market returns are not guaranteed and can be negative."
    inputs={<><NumberInput id="sip-m" label="Monthly investment" placeholder="Type your amount" value={monthly} onChange={setMonthly} chips={money(setMonthly, [5000, 10000, 25000, 50000])} /><Slider id="sip-r" label="Expected return a year" value={rate} min={1} max={20} step={0.5} unit="%" onChange={setRate} /><Slider id="sip-y" label="For how long" value={years} min={1} max={35} unit=" yrs" presets={[5, 10, 20]} onChange={setYears} /><Slider id="sip-s" label="Increase every year" value={step} min={0} max={20} unit="%" presets={[0, 5, 10]} onChange={setStep} /><Slider id="sip-i" label="Yearly price rise (inflation)" value={infl} min={0} max={12} step={0.5} unit="%" onChange={setInfl} /></>} />;
}

export function RentalYield() {
  const [price, setPrice] = useState(0);
  const [charges, setCharges] = useState(7);
  const [rent, setRent] = useState(0);
  const [empty, setEmpty] = useState(1);
  const [costs, setCosts] = useState(0);
  const paid = price * (1 + charges / 100);
  const got = rent * (12 - empty);
  const gross = price ? (rent * 1200) / price : 0;
  const net = paid ? ((got - costs) / paid) * 100 : 0;
  return <Layout ask={!(price && rent) && "Enter the property price and the monthly rent to see the yield."} title="Net rental yield" main={pctText(net)} sub={`Gross yield ${pctText(gross)}`} bar={[{ label: "You keep", value: got - costs, color: "#34D399" }, { label: "Costs", value: costs, color: "#FCA5A5" }]} rows={[["Rent received a year", got], ["Yearly costs", costs], ["You keep a year", got - costs], ["Total you paid", paid], ["Years of rent to recover it", got > costs ? `${(paid / (got - costs)).toFixed(1)} years` : "–"]]} note="Rent only. A rise or fall in the property's value is not included; use the ROI calculator for that."
    inputs={<><NumberInput id="ry-p" label="Property price" value={price} onChange={setPrice} chips={money(setPrice, [3000000, 6000000, 10000000])} /><Slider id="ry-c" label="Stamp duty and other buying charges" value={charges} min={0} max={15} step={0.5} unit="%" onChange={setCharges} /><NumberInput id="ry-r" label="Monthly rent" value={rent} onChange={setRent} /><Slider id="ry-e" label="Empty months a year" value={empty} min={0} max={6} unit=" mo" onChange={setEmpty} /><NumberInput id="ry-x" label="Your costs in a year" value={costs} onChange={setCosts} helper="Maintenance you pay, property tax, repairs and broker fee" /></>} />;
}

// Largest price that fits both the EMI limit and the savings.
export function homeBudget({ income, emis, share, savings, rate, years, charges }) {
  const emi = Math.max(0, (income * share) / 100 - emis);
  const m = rate / 1200; const n = years * 12;
  const byEmi = m ? (emi * (1 - (1 + m) ** -n)) / m : emi * n;
  let lo = 0; let hi = byEmi + savings;
  const loanAt = (p) => Math.min(byEmi, maxLoanForPrice(p), p);
  for (let i = 0; i < 60; i++) { const p = (lo + hi) / 2; if (p * (1 + charges / 100) - loanAt(p) <= savings) lo = p; else hi = p; }
  const loan = loanAt(lo);
  return { emi, byEmi, price: lo, loan, charges: (lo * charges) / 100, down: lo - loan, limit: loan < byEmi - 1 ? "savings" : "income" };
}
export function HomeBudget() {
  const [income, setIncome] = useState(0);
  const [emis, setEmis] = useState(0);
  const [share, setShare] = useState(40);
  const [savings, setSavings] = useState(0);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const [charges, setCharges] = useState(8);
  const b = homeBudget({ income, emis, share, savings, rate, years, charges });
  return <Layout ask={!(income && savings) && "Enter your monthly income and your savings to see the home price you can afford."} title="Home price you can afford" main={b.price} sub={b.emi <= 0 ? "Your current EMIs use up the share you chose, so this counts savings only." : b.limit === "savings" ? "Your savings set this limit. More savings would raise it." : "Your income sets this limit. Fewer EMIs or more years would raise it."} bar={[{ label: "Loan", value: b.loan, color: "#C4B5FD" }, { label: "Down payment", value: b.down, color: "#34D399" }, { label: "Charges", value: b.charges, color: "#FCD34D" }]} rows={[["Home loan", b.loan], ["Down payment", b.down], ["Stamp duty and charges", b.charges], ["EMI you can carry", b.emi]]} note="A bank decides the final loan after checking your credit score, age and papers."
    inputs={<><NumberInput id="hb-i" label="Monthly take-home income" value={income} onChange={setIncome} chips={money(setIncome, [50000, 80000, 150000])} /><NumberInput id="hb-e" label="EMIs you already pay" value={emis} onChange={setEmis} /><NumberInput id="hb-s" label="Your own savings for this home" value={savings} onChange={setSavings} /><Slider id="hb-f" label="Share of income for EMIs" value={share} min={20} max={60} unit="%" presets={[35, 40, 50]} onChange={setShare} /><Slider id="hb-r" label="Loan interest" value={rate} min={6} max={14} step={0.05} unit="%" onChange={setRate} /><Slider id="hb-y" label="Loan years" value={years} min={5} max={30} unit=" yrs" presets={[15, 20, 30]} onChange={setYears} /><Slider id="hb-c" label="Stamp duty and other charges" value={charges} min={0} max={15} step={0.5} unit="%" onChange={setCharges} /></>} />;
}

const UNITS = [["sqft", "Square feet", 1], ["sqyd", "Square yards (gaj)", 9], ["sqm", "Square metres", 10.7639], ["guntha", "Guntha", 1089], ["acre", "Acre", 43560], ["hectare", "Hectare", 107639.1], ["cent", "Cent", 435.6], ["ground", "Ground", 2400], ["marla", "Marla", 272.25], ["kanal", "Kanal", 5445], ["bigha", "Bigha", 0], ["biswa", "Biswa (1/20 bigha)", 0]];
const show = (n) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: n >= 100 ? 2 : n >= 1 ? 3 : 6 }).format(n);
export function AreaConverter() {
  const [value, setValue] = useState("");
  const [from, setFrom] = useState("sqft");
  const [state, setState] = useState("Uttar Pradesh");
  const f = (k, n) => (k === "bigha" ? BIGHA[state] : k === "biswa" ? BIGHA[state] / 20 : n);
  const sqft = Math.max(0, Number(value) || 0) * f(from, UNITS.find((u) => u[0] === from)[2]);
  const box = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base font-bold text-heading outline-none focus:border-primary focus:ring-4 focus:ring-primary/10";
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="text-sm font-semibold text-heading">Area<input type="number" min="0" step="any" inputMode="decimal" placeholder="Type the area" value={value} onChange={(e) => setValue(e.target.value)} className={`${box} mt-2`} /></label>
        <label className="text-sm font-semibold text-heading">Unit<select value={from} onChange={(e) => setFrom(e.target.value)} className={`${box} mt-2`}>{UNITS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
        <label className="text-sm font-semibold text-heading">Bigha used in<select value={state} onChange={(e) => setState(e.target.value)} className={`${box} mt-2`}>{Object.keys(BIGHA).map((s) => <option key={s}>{s}</option>)}</select></label>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {UNITS.map(([k, l, n]) => <li key={k}><button type="button" onClick={() => { if (sqft) setValue(String(Number((sqft / f(k, n)).toPrecision(8)))); setFrom(k); }} aria-pressed={from === k} className={`w-full rounded-2xl p-4 text-left ring-1 transition hover:-translate-y-0.5 hover:shadow-md ${from === k ? "bg-gradient-to-br from-primary to-secondary text-white ring-primary" : "bg-slate-50 ring-slate-100"}`}><span className={`block text-xs font-semibold ${from === k ? "text-white/80" : "text-muted"}`}>{l}</span><span className={`mt-1 block break-all text-xl font-extrabold ${from === k ? "" : "text-heading"}`}>{sqft ? show(sqft / f(k, n)) : "–"}</span></button></li>)}
      </ul>
      <p className="text-xs leading-5 text-muted">In {state}, 1 bigha is taken as {BIGHA[state].toLocaleString("en-IN")} sq.ft. The size of a bigha can differ between districts, so confirm it with the local revenue office. Tap any box to convert from that unit.</p>
    </div>
  );
}

// Yearly rate where all cash flows add up to zero.
export function yearlyReturn(cost, rentKept, years, end) {
  if (!(cost > 0) || !(years > 0)) return 0;
  const npv = (r) => { let s = -cost; for (let i = 1; i <= years; i++) s += (rentKept + (i === years ? end : 0)) / (1 + r) ** i; return s; };
  if (rentKept * years + end <= 0) return -100;
  let lo = -0.9999; let hi = 10;
  for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (npv(m) > 0) lo = m; else hi = m; }
  return lo * 100;
}
export function PropertyRoi() {
  const [price, setPrice] = useState(0);
  const [buy, setBuy] = useState(7);
  const [value, setValue] = useState(0);
  const [sell, setSell] = useState(2);
  const [rent, setRent] = useState(0);
  const [years, setYears] = useState(5);
  const cost = price * (1 + buy / 100);
  const end = value * (1 - sell / 100);
  const gain = end + rent * years - cost;
  return <Layout ask={!(price && value) && "Enter what you paid and the sale price to see your return."} title="Return per year" main={pctText(yearlyReturn(cost, rent, years, end))} sub={`Total return ${pctText(cost ? (gain / cost) * 100 : 0)} in ${years} ${years === 1 ? "year" : "years"}`} bar={[{ label: "Money put in", value: cost, color: "#C4B5FD" }, { label: "Gain", value: gain, color: "#34D399" }]} rows={[["Total cost to buy", cost], ["Rent kept in all", rent * years], ["Received after selling costs", end], [gain >= 0 ? "Total gain" : "Total loss", Math.abs(gain)]]} note="Before income tax and capital gains tax. Loan interest is not included."
    inputs={<><NumberInput id="ro-p" label="Price you paid" value={price} onChange={setPrice} chips={money(setPrice, [3000000, 5000000, 10000000])} /><Slider id="ro-b" label="Stamp duty and buying charges" value={buy} min={0} max={15} step={0.5} unit="%" onChange={setBuy} /><NumberInput id="ro-v" label="Sale price or today's value" value={value} onChange={setValue} /><Slider id="ro-s" label="Cost of selling" value={sell} min={0} max={6} step={0.5} unit="%" onChange={setSell} /><NumberInput id="ro-r" label="Rent you keep in a year" value={rent} onChange={setRent} helper="After maintenance, tax and repairs. Put 0 if it was not rented." /><Slider id="ro-y" label="Years you own it" value={years} min={1} max={30} unit=" yrs" presets={[3, 5, 10]} onChange={setYears} /></>} />;
}
