"use client";

import { useState } from "react";
import { Wallet, CalendarRange, KeyRound, RotateCcw } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

// Rent cost calculator for rental listings: what a tenant pays to move in,
// every month, and over the stay, from the rent, deposit and maintenance the
// lister entered. Nothing here is a loan or an estimate of the property value.
export default function RentCalculator({ rent, deposit = 0, maintenance = 0 }) {
  const [months, setMonths] = useState(11); // most Indian leave-and-licence agreements run 11 months
  const [hike, setHike] = useState(5); // yearly rent increase, often 5–10% on renewal
  if (!rent) return null;

  const monthly = rent + (maintenance || 0);
  const moveIn = (deposit || 0) + monthly;
  // Rent rises once every 12 months by `hike` %.
  let stay = 0;
  for (let m = 0; m < months; m += 1) stay += rent * (1 + hike / 100) ** Math.floor(m / 12) + (maintenance || 0);
  stay = Math.round(stay);
  // Common rule of thumb: keep rent within about 30% of take-home pay.
  const income = Math.ceil(monthly / 0.3 / 1000) * 1000;

  const Row = ({ Icon, label, value, note, strong }) => (
    <div className={`flex items-start gap-3 rounded-2xl p-4 ${strong ? "bg-primary text-white" : "bg-slate-50"}`}>
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${strong ? "text-white" : "text-primary"}`} />
      <div className="min-w-0">
        <p className={`text-xs ${strong ? "text-white/80" : "text-muted"}`}>{label}</p>
        <p className={`text-lg font-extrabold ${strong ? "text-white" : "text-heading"}`}>{formatCurrency(value)}</p>
        {note && <p className={`text-[11px] ${strong ? "text-white/75" : "text-muted"}`}>{note}</p>}
      </div>
    </div>
  );

  return (
    <div className="rounded-3xl border border-slate-100 p-4 sm:p-5">
      <p className="font-bold text-heading">Rent cost calculator</p>
      <p className="mt-0.5 text-xs text-muted">Based on the rent, deposit and maintenance shared by the lister. Brokerage, if any, is extra.</p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="flex items-center justify-between text-sm font-semibold text-heading">
            How long you stay <span className="text-primary">{months} months</span>
          </span>
          <input type="range" min="1" max="60" value={months} onChange={(e) => setMonths(Number(e.target.value))} className="mt-2 w-full accent-primary" aria-label="Months of stay" />
        </label>
        <label className="block">
          <span className="flex items-center justify-between text-sm font-semibold text-heading">
            Yearly rent increase <span className="text-primary">{hike}%</span>
          </span>
          <input type="range" min="0" max="15" value={hike} onChange={(e) => setHike(Number(e.target.value))} className="mt-2 w-full accent-primary" aria-label="Yearly rent increase" />
        </label>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Row Icon={KeyRound} label="To move in" value={moveIn} note={`Deposit${maintenance ? " + first month's rent and maintenance" : " + first month's rent"}`} strong />
        <Row Icon={Wallet} label="Every month" value={monthly} note={maintenance ? `Rent ${formatCurrency(rent)} + maintenance ${formatCurrency(maintenance)}` : "Rent"} />
        <Row Icon={CalendarRange} label={`Total for ${months} months`} value={stay} note={months > 12 && hike ? `With ${hike}% more rent each year` : "Rent and maintenance paid"} />
        {deposit ? <Row Icon={RotateCcw} label="Deposit back when you leave" value={deposit} note="Refundable, less any agreed deductions" /> : null}
      </div>

      <p className="mt-3 text-xs text-muted">
        Comfortable on a take-home pay of about <strong className="text-heading">{formatCurrency(income)}</strong> a month or more (rent and maintenance within 30% of income).
      </p>
    </div>
  );
}
