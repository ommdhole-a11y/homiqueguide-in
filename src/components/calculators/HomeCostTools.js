"use client";

// Total cost, loan eligibility, rent or buy, and stamp duty by region. The
// arithmetic is in lib/propertyMath.js and the rates come from the admin panel.
import { useEffect, useRef, useState } from "react";
import { AskFirst, Money, NumberInput, Slider, Chip } from "./calcKit";
import { useCity } from "@/components/city/CityProvider";
import { emi, loanEligibility, maxLoanForPrice, regionForCity, rentVsBuy, stampDuty, totalCost } from "@/lib/propertyMath";

const OWN = { code: "OWN", label: "Enter your own rates", cities: [], male: 6, female: 6, joint: 6, registration: 1 };
const Box = ({ label, value, big }) => <div className={`rounded-2xl p-4 ${big ? "bg-gradient-to-br from-primary to-secondary text-white" : "bg-slate-50"}`}><p className={`text-xs ${big ? "text-white/80" : "text-muted"}`}>{label}</p><p className={`mt-1 text-xl font-extrabold ${big ? "text-white" : "text-heading"}`}>{typeof value === "number" ? <Money value={value} /> : value}</p></div>;
const Row = ({ label, value }) => <div className="flex justify-between gap-4 py-2.5 text-sm"><dt className="text-body">{label}</dt><dd className="font-bold text-heading"><Money value={value} /></dd></div>;
const Group = ({ label, children }) => <fieldset><legend className="mb-2 text-sm font-semibold text-heading">{label}</legend><div className="flex flex-wrap gap-2">{children}</div></fieldset>;

function useRegion(config) {
  const list = [...(config?.stampDuty?.regions || []), OWN];
  const [code, setCode] = useState(list[0].code);
  const [own, setOwn] = useState(OWN);
  const [buyer, setBuyer] = useState("male");
  // Starts on the visitor's own city; a choice made by hand stays.
  const { city } = useCity();
  const touched = useRef(false);
  useEffect(() => {
    const mine = !touched.current && city && config?.stampDuty && (regionForCity(config.stampDuty, city.name) || regionForCity(config.stampDuty, city.state));
    if (mine) setCode(mine.code);
  }, [city, config]);
  const region = code === "OWN" ? own : list.find((r) => r.code === code) || own;
  const ui = (
    <div className="space-y-4">
      <div><label htmlFor="region" className="mb-2 block text-sm font-semibold text-heading">City or state</label><select id="region" value={code} onChange={(e) => { touched.current = true; setCode(e.target.value); }} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold outline-none focus:border-primary">{list.map((r) => <option key={r.code} value={r.code}>{r.label}</option>)}</select></div>
      {code === "OWN" ? (
        <div className="grid grid-cols-2 gap-3">{[["male", "Stamp duty %"], ["registration", "Registration %"]].map(([k, l]) => <label key={k} className="text-sm font-semibold text-heading">{l}<input type="number" min="0" max="20" step="0.1" value={own[k]} onChange={(e) => { const n = Math.min(20, Math.max(0, Number(e.target.value) || 0)); setOwn(k === "male" ? { ...own, male: n, female: n, joint: n } : { ...own, [k]: n }); }} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5" /></label>)}</div>
      ) : (!region.slabs || region.femaleSlabs) && <Group label="Buyer">{[["male", "Man"], ["female", "Woman"], ["joint", "Man and woman"]].map(([k, l]) => <Chip key={k} active={buyer === k} onClick={() => setBuyer(k)}>{l}</Chip>)}</Group>}
      <p className="text-xs leading-5 text-muted">{region.check ? `${region.check} ` : ""}{code !== "OWN" && config?.stampDuty?.asOf ? `Estimate for a home in town limits, from official charts and published guides read on ${config.stampDuty.asOf}. They change, so ` : ""}{code === "OWN" ? "Ask" : "ask"} the sub-registrar or the state registration site before you pay.</p>
    </div>
  );
  return { region, buyer, ui };
}

export function StampDutyByState({ config }) {
  const [value, setValue] = useState(0);
  const { region, buyer, ui } = useRegion(config);
  const s = stampDuty(region, value, buyer);
  return (
    <div className="space-y-5">
      <NumberInput id="sd-value" label="Property value" value={value} onChange={setValue} />
      {ui}
      {!(value > 0) ? <AskFirst>Enter the property value to see the charges.</AskFirst> : <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3"><Box label={`Stamp duty${value > 0 ? ` (${+(((s.duty + s.surcharge + s.extra) / value) * 100).toFixed(2)}%)` : ""}`} value={s.duty + s.surcharge + s.extra} /><Box label="Registration" value={s.registration} /><Box label="Total charges" value={s.total} big /></div>
      {(s.surcharge > 0 || s.extra > 0) && <p className="text-xs text-muted">Includes {s.surcharge > 0 ? "cess and surcharge on the duty" : ""}{s.surcharge > 0 && s.extra > 0 ? ", and " : ""}{s.extra > 0 ? (region.extraLabel || "local duty").toLowerCase() : ""}.</p>}
      </>}
    </div>
  );
}

export function TotalCost({ config, initialPrice }) {
  const [price, setPrice] = useState(initialPrice || 0);
  const [uc, setUc] = useState(false);
  const [aff, setAff] = useState(false);
  const [bro, setBro] = useState(0);
  const [inter, setInter] = useState(0);
  const { region, buyer, ui } = useRegion(config);
  const t = totalCost({ price, region, buyer, underConstruction: uc, affordable: aff, brokeragePct: bro, interiors: inter });
  const loan = maxLoanForPrice(price);
  return (
    <div className="space-y-5">
      <NumberInput id="tc-price" label="Price of the home" value={price} onChange={setPrice} />
      {ui}
      <Group label="Is the home ready?"><Chip active={!uc} onClick={() => setUc(false)}>Ready, with occupancy certificate</Chip><Chip active={uc} onClick={() => setUc(true)}>Under construction</Chip></Group>
      {uc && price <= 4500000 && <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={aff} onChange={(e) => setAff(e.target.checked)} className="mt-1 accent-[#6633EC]" /> Affordable home: carpet area up to 60 sq m in a metro city, or 90 sq m elsewhere (GST 1%)</label>}
      <Slider id="tc-bro" label="Brokerage" min={0} max={3} step={0.5} value={bro} onChange={setBro} unit="%" />
      <NumberInput id="tc-int" label="Interiors and moving" value={inter} onChange={setInter} />
      {!(price > 0) ? <AskFirst>Enter the price of the home to see the full cost.</AskFirst> : <>
      <Box label="Total you will spend" value={t.total} big />
      <dl className="divide-y divide-slate-100 rounded-2xl border border-slate-100 px-4"><Row label="Home price" value={t.price} /><Row label="Stamp duty and local duty" value={t.stamp.duty + t.stamp.surcharge + t.stamp.extra} /><Row label="Registration" value={t.stamp.registration} />{uc && <Row label="GST" value={t.gst} />}{t.brokerage > 0 && <Row label="Brokerage" value={t.brokerage} />}{t.interiors > 0 && <Row label="Interiors and moving" value={t.interiors} />}</dl>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><Box label="Largest loan the RBI limit allows" value={loan} /><Box label="Your own money needed" value={t.total - loan} /></div>
      </>}
    </div>
  );
}

function RatePicker({ config, rate, setRate }) {
  const rates = config?.bankRates || [];
  return <div><Slider id="rate" label="Interest rate" min={6} max={15} step={0.05} value={rate} onChange={setRate} unit="%" />{rates.length > 0 && <><div className="mt-2 flex flex-wrap gap-2">{rates.slice(0, 8).map((b) => <Chip key={b.bank} active={rate === b.rate} onClick={() => setRate(b.rate)}>{b.bank} {b.rate}%</Chip>)}</div><p className="mt-2 text-xs text-muted">{rates.find((b) => b.rate === rate)?.source || "Your bank decides the final rate."}</p></>}</div>;
}
const firstRate = (c) => c?.bankRates?.[0]?.rate || 8.5;

export function LoanEligibility({ config }) {
  const [income, setIncome] = useState(0);
  const [old, setOld] = useState(0);
  const [years, setYears] = useState(20);
  const [foir, setFoir] = useState(50);
  const [rate, setRate] = useState(firstRate(config));
  const e = loanEligibility({ income, existingEmi: old, rate, years, foir });
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><NumberInput id="le-inc" label="Monthly take-home income" value={income} onChange={setIncome} /><NumberInput id="le-old" label="EMIs you already pay" value={old} onChange={setOld} /></div>
      <RatePicker config={config} rate={rate} setRate={setRate} />
      <Slider id="le-yrs" label="Loan years" min={5} max={30} value={years} onChange={setYears} unit=" yr" />
      <Slider id="le-foir" label="Share of income for all EMIs" min={30} max={60} step={5} value={foir} onChange={setFoir} unit="%" />
      {!(income > 0) ? <AskFirst>Enter your monthly take-home income to see the loan.</AskFirst> : <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><Box label="EMI you can carry" value={e.maxEmi} /><Box label="Possible home loan" value={e.loan} big /></div>
      {e.loan === 0 && <p role="status" className="text-sm font-semibold text-amber-700">Your current EMIs already use this share of your income.</p>}
      </>}
      <p className="text-xs text-muted">Each bank uses its own share of income and also checks your credit score, age and job.</p>
    </div>
  );
}

export function RentVsBuy({ config }) {
  const [price, setPrice] = useState(0);
  const [down, setDown] = useState(0);
  const [rent, setRent] = useState(0);
  const [years, setYears] = useState(10);
  const [grow, setGrow] = useState(5);
  const [rise, setRise] = useState(5);
  const [inv, setInv] = useState(8);
  const [main, setMain] = useState(0);
  const [rate, setRate] = useState(firstRate(config));
  const paid = Math.min(down, price);
  const r = rentVsBuy({ price, downPayment: paid, upfrontCosts: price * 0.07, rate, years: 20, rent, rentRise: rise, appreciation: grow, investReturn: inv, maintenance: main, horizon: years });
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><NumberInput id="rb-price" label="Home price" value={price} onChange={setPrice} /><NumberInput id="rb-down" label="Down payment" value={down} onChange={setDown} /><NumberInput id="rb-rent" label="Monthly rent for a similar home" value={rent} onChange={setRent} /><NumberInput id="rb-main" label="Monthly maintenance if you buy" value={main} onChange={setMain} /></div>
      <RatePicker config={config} rate={rate} setRate={setRate} />
      <Slider id="rb-yrs" label="How long will you stay?" min={2} max={20} value={years} onChange={setYears} unit=" yr" />
      <Slider id="rb-grow" label="Home price growth a year" min={-2} max={12} step={0.5} value={grow} onChange={setGrow} unit="%" />
      <Slider id="rb-rise" label="Rent increase a year" min={0} max={12} step={0.5} value={rise} onChange={setRise} unit="%" />
      <Slider id="rb-inv" label="Return if you invest the money instead" min={3} max={14} step={0.5} value={inv} onChange={setInv} unit="%" />
      {!(price > 0 && rent > 0 && down > 0) ? <AskFirst>Enter the home price, your down payment and the rent of a similar home to compare.</AskFirst> : <>
      <div className="rounded-2xl bg-gradient-to-br from-primary to-secondary p-5 text-white" aria-live="polite"><p className="text-sm text-white/80">With these numbers, after {years} years</p><p className="mt-1 text-2xl font-extrabold text-white">{r.better === "buy" ? "Buying" : "Renting"} leaves you <Money value={r.difference} /> ahead</p></div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><Box label="If you buy: home value less loan left" value={r.buyWealth} /><Box label="If you rent: invested savings" value={r.rentWealth} /><Box label="Monthly EMI" value={Math.round(emi(price - paid, rate, 20))} /><Box label={`Rent paid in ${years} years`} value={r.rentPaid} /></div>
      </>}
      <p className="text-xs leading-5 text-muted">Assumes a 20-year loan and 7% of the price for stamp duty and other costs. Nobody knows future prices, so try low and high growth. Income tax benefits are not counted.</p>
    </div>
  );
}
