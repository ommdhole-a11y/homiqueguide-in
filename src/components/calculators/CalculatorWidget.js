"use client";

import RentCostCalculator from "./RentCostCalculator";
import { useState, useMemo } from "react";
import { formatCurrency, formatNumber } from "@/lib/utils";

function InputField({ label, id, value, onChange, type = "number", step, min, suffix }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-heading">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          step={step}
          min={min}
          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function ResultBox({ label, value, highlight }) {
  return (
    <div
      className={`rounded-lg p-4 ${highlight ? "bg-primary-light" : "bg-slate-50"}`}
    >
      <p className="text-sm text-muted">{label}</p>
      <p
        className={`mt-1 text-xl font-semibold ${highlight ? "text-primary" : "text-heading"}`}
      >
        {value}
      </p>
    </div>
  );
}

function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const result = useMemo(() => {
    const principal = Number(loanAmount);
    const monthlyRate = Number(rate) / 12 / 100;
    const months = Number(tenure) * 12;
    if (!principal || !monthlyRate || !months) return { emi: 0, total: 0, interest: 0 };
    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    const total = emi * months;
    return { emi, total, interest: total - principal };
  }, [loanAmount, rate, tenure]);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-3">
        <InputField
          label="Loan Amount (₹)"
          id="loanAmount"
          value={loanAmount}
          onChange={(e) => setLoanAmount(e.target.value)}
          min={0}
        />
        <InputField
          label="Interest Rate (% p.a.)"
          id="rate"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          step={0.1}
          min={0}
        />
        <InputField
          label="Tenure (years)"
          id="tenure"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
          min={1}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <ResultBox label="Monthly EMI" value={formatCurrency(result.emi)} highlight />
        <ResultBox label="Total Payment" value={formatCurrency(result.total)} />
        <ResultBox label="Total Interest" value={formatCurrency(result.interest)} />
      </div>
    </div>
  );
}

function SipCalculator() {
  const [monthly, setMonthly] = useState(10000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const result = useMemo(() => {
    const p = Number(monthly);
    const r = Number(rate) / 12 / 100;
    const n = Number(years) * 12;
    if (!p || !r || !n) return { invested: 0, returns: 0, total: 0 };
    const total = p * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const invested = p * n;
    return { invested, returns: total - invested, total };
  }, [monthly, rate, years]);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-3">
        <InputField label="Monthly SIP (₹)" id="monthly" value={monthly} onChange={(e) => setMonthly(e.target.value)} />
        <InputField label="Expected Return (% p.a.)" id="rate" value={rate} onChange={(e) => setRate(e.target.value)} step={0.1} />
        <InputField label="Duration (years)" id="years" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <ResultBox label="Total Invested" value={formatCurrency(result.invested)} />
        <ResultBox label="Est. Returns" value={formatCurrency(result.returns)} />
        <ResultBox label="Maturity Value" value={formatCurrency(result.total)} highlight />
      </div>
    </div>
  );
}

function StampDutyCalculator() {
  const [value, setValue] = useState(10000000);
  const [stampRate, setStampRate] = useState(5);
  const [regRate, setRegRate] = useState(1);

  const result = useMemo(() => {
    const v = Number(value);
    const stamp = v * (Number(stampRate) / 100);
    const reg = v * (Number(regRate) / 100);
    return { stamp, reg, total: stamp + reg };
  }, [value, stampRate, regRate]);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-3">
        <InputField label="Property Value (₹)" id="value" value={value} onChange={(e) => setValue(e.target.value)} />
        <InputField label="Stamp Duty (%)" id="stampRate" value={stampRate} onChange={(e) => setStampRate(e.target.value)} step={0.1} />
        <InputField label="Registration (%)" id="regRate" value={regRate} onChange={(e) => setRegRate(e.target.value)} step={0.1} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <ResultBox label="Stamp Duty" value={formatCurrency(result.stamp)} />
        <ResultBox label="Registration" value={formatCurrency(result.reg)} />
        <ResultBox label="Total Charges" value={formatCurrency(result.total)} highlight />
      </div>
    </div>
  );
}

function RentalYieldCalculator() {
  const [price, setPrice] = useState(10000000);
  const [rent, setRent] = useState(35000);
  const [expenses, setExpenses] = useState(5000);

  const result = useMemo(() => {
    const p = Number(price);
    const annualRent = Number(rent) * 12;
    const annualExpenses = Number(expenses) * 12;
    const gross = p ? (annualRent / p) * 100 : 0;
    const net = p ? ((annualRent - annualExpenses) / p) * 100 : 0;
    return { gross, net, annualRent, annualNet: annualRent - annualExpenses };
  }, [price, rent, expenses]);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-3">
        <InputField label="Property Price (₹)" id="price" value={price} onChange={(e) => setPrice(e.target.value)} />
        <InputField label="Monthly Rent (₹)" id="rent" value={rent} onChange={(e) => setRent(e.target.value)} />
        <InputField label="Monthly Expenses (₹)" id="expenses" value={expenses} onChange={(e) => setExpenses(e.target.value)} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <ResultBox label="Gross Yield" value={`${formatNumber(result.gross, 2)}%`} />
        <ResultBox label="Net Yield" value={`${formatNumber(result.net, 2)}%`} highlight />
        <ResultBox label="Annual Net Income" value={formatCurrency(result.annualNet)} />
      </div>
    </div>
  );
}

function BudgetCalculator() {
  const [income, setIncome] = useState(150000);
  const [existingEmi, setExistingEmi] = useState(0);
  const [downPayment, setDownPayment] = useState(2000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const result = useMemo(() => {
    const maxEmi = Number(income) * 0.4 - Number(existingEmi);
    const monthlyRate = Number(rate) / 12 / 100;
    const months = Number(tenure) * 12;
    let maxLoan = 0;
    if (maxEmi > 0 && monthlyRate && months) {
      maxLoan =
        (maxEmi * (Math.pow(1 + monthlyRate, months) - 1)) /
        (monthlyRate * Math.pow(1 + monthlyRate, months));
    }
    const maxBudget = maxLoan + Number(downPayment);
    return { maxEmi: Math.max(0, maxEmi), maxLoan, maxBudget };
  }, [income, existingEmi, downPayment, rate, tenure]);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <InputField label="Monthly Income (₹)" id="income" value={income} onChange={(e) => setIncome(e.target.value)} />
        <InputField label="Existing EMIs (₹)" id="existingEmi" value={existingEmi} onChange={(e) => setExistingEmi(e.target.value)} />
        <InputField label="Down Payment (₹)" id="downPayment" value={downPayment} onChange={(e) => setDownPayment(e.target.value)} />
        <InputField label="Interest Rate (%)" id="rate" value={rate} onChange={(e) => setRate(e.target.value)} step={0.1} />
        <InputField label="Tenure (years)" id="tenure" value={tenure} onChange={(e) => setTenure(e.target.value)} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <ResultBox label="Affordable EMI" value={formatCurrency(result.maxEmi)} />
        <ResultBox label="Max Loan Amount" value={formatCurrency(result.maxLoan)} />
        <ResultBox label="Max Home Budget" value={formatCurrency(result.maxBudget)} highlight />
      </div>
    </div>
  );
}

const AREA_UNITS = {
  sqft: 1,
  sqm: 10.7639,
  acre: 43560,
  bigha: 27000,
  guntha: 1089,
  hectare: 107639,
};

function AreaConverter() {
  const [value, setValue] = useState(1000);
  const [fromUnit, setFromUnit] = useState("sqft");

  const conversions = useMemo(() => {
    const sqft = Number(value) / AREA_UNITS[fromUnit];
    return Object.entries(AREA_UNITS).map(([unit, factor]) => ({
      unit,
      value: sqft * factor,
    }));
  }, [value, fromUnit]);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <InputField label="Value" id="value" value={value} onChange={(e) => setValue(e.target.value)} />
        <div>
          <label htmlFor="fromUnit" className="block text-sm font-medium text-heading">
            From Unit
          </label>
          <select
            id="fromUnit"
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            {Object.keys(AREA_UNITS).map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {conversions.map(({ unit, value: v }) => (
          <ResultBox
            key={unit}
            label={unit}
            value={formatNumber(v, 2)}
            highlight={unit !== fromUnit && unit === "sqft"}
          />
        ))}
      </div>
    </div>
  );
}

function RoiCalculator() {
  const [purchase, setPurchase] = useState(8000000);
  const [current, setCurrent] = useState(12000000);
  const [years, setYears] = useState(5);
  const [rental, setRental] = useState(0);

  const result = useMemo(() => {
    const p = Number(purchase);
    const c = Number(current);
    const y = Number(years);
    const r = Number(rental);
    if (!p || !y) return { absolute: 0, roi: 0, annualized: 0 };
    const absolute = c - p + r;
    const roi = (absolute / p) * 100;
    const annualized = (Math.pow(c / p, 1 / y) - 1) * 100;
    return { absolute, roi, annualized };
  }, [purchase, current, years, rental]);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <InputField label="Purchase Price (₹)" id="purchase" value={purchase} onChange={(e) => setPurchase(e.target.value)} />
        <InputField label="Current Value (₹)" id="current" value={current} onChange={(e) => setCurrent(e.target.value)} />
        <InputField label="Holding Period (years)" id="years" value={years} onChange={(e) => setYears(e.target.value)} />
        <InputField label="Total Rental Income (₹)" id="rental" value={rental} onChange={(e) => setRental(e.target.value)} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <ResultBox label="Absolute Gain" value={formatCurrency(result.absolute)} />
        <ResultBox label="Total ROI" value={`${formatNumber(result.roi, 2)}%`} highlight />
        <ResultBox label="Annualized Return" value={`${formatNumber(result.annualized, 2)}%`} />
      </div>
    </div>
  );
}

const CALCULATOR_MAP = {
  emi: EmiCalculator,
  sip: SipCalculator,
  "stamp-duty": StampDutyCalculator,
  "rental-yield": RentalYieldCalculator,
  "rent-cost": RentCostCalculator,
  "home-buying-budget": BudgetCalculator,
  "area-converter": AreaConverter,
  roi: RoiCalculator,
};

export default function CalculatorWidget({ type }) {
  const Component = CALCULATOR_MAP[type];
  if (!Component) return <p className="text-muted">Calculator not found.</p>;
  return <Component />;
}
