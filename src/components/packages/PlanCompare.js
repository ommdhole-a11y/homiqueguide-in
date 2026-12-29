import { Check, Minus } from "lucide-react";

const money = (p) => (p.price == null ? "On request" : p.price === 0 ? "Free" : `₹${p.price.toLocaleString("en-IN")}`);

// "Everything in X" is opened up, so the table shows each real feature.
function expand(plans) {
  const done = {};
  for (const p of plans) {
    done[p.name] = p.features.flatMap((f) => {
      const from = f.match(/^Everything in (.+)$/)?.[1];
      const key = from && Object.keys(done).find((n) => n === from || n.startsWith(from) || (from === "Free Registration" && n.startsWith("Free")));
      return key ? done[key] : [f];
    });
  }
  return done;
}
export default function PlanCompare({ plans, title }) {
  if (plans.length < 2) return null;
  const by = expand(plans);
  const features = [...new Set(Object.values(by).flat())];
  const rows = [["Price", money], ["Valid for", (p) => (p.price == null ? "By quote" : `${p.durationDays} days`)], ...(plans.some((p) => p.leads) ? [["Leads", (p) => p.leads || "–"]] : [])];
  return (
    <div className="relative mt-8 overflow-x-auto rounded-3xl border border-slate-200 bg-white" tabIndex={0} role="region" aria-label={title}>
      <table className="w-full min-w-[640px] text-sm">
        <caption className="sr-only">{title}</caption>
        <thead><tr className="border-b border-slate-200"><th scope="col" className="sticky left-0 bg-white px-5 py-4 text-left font-bold text-heading">Feature</th>{plans.map((p) => <th key={p.code} scope="col" className={`px-4 py-4 text-center font-extrabold ${p.popular ? "bg-primary-light text-primary" : "text-heading"}`}>{p.name}</th>)}</tr></thead>
        <tbody>
          {rows.map(([label, get]) => <tr key={label} className="border-b border-slate-100"><th scope="row" className="sticky left-0 bg-white px-5 py-3.5 text-left font-semibold text-heading">{label}</th>{plans.map((p) => <td key={p.code} className={`px-4 py-3.5 text-center font-bold text-heading ${p.popular ? "bg-primary-light/60" : ""}`}>{get(p)}</td>)}</tr>)}
          {features.map((f) => <tr key={f} className="border-b border-slate-100 last:border-0"><th scope="row" className="sticky left-0 bg-white px-5 py-3.5 text-left font-medium text-body">{f}</th>{plans.map((p) => <td key={p.code} className={`px-4 py-3.5 text-center ${p.popular ? "bg-primary-light/60" : ""}`}>{by[p.name].includes(f) ? <><Check className="mx-auto h-5 w-5 text-emerald-600" /><span className="sr-only">Yes</span></> : <><Minus className="mx-auto h-5 w-5 text-slate-300" /><span className="sr-only">No</span></>}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}
