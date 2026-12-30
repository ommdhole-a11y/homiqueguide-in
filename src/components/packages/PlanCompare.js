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
// "4 social media posts" and "10 social media posts" are one row with two numbers.
const count = (f) => f.match(/^(\d+) (.+)$/);
const same = (t) => t.replace(/s\b/g, "");
export default function PlanCompare({ plans, title }) {
  if (plans.length < 2) return null;
  const by = expand(plans);
  const all = [...new Set(Object.values(by).flat())];
  const features = all.filter((f) => !count(f));
  const counted = [...new Map(all.filter(count).map((f) => [same(count(f)[2]), count(f)[2]]))].map(([key, label]) => [label[0].toUpperCase() + label.slice(1), (p) => by[p.name].map(count).findLast((m) => m && same(m[2]) === key)?.[1] || "–"]);
  const rows = [["Price", money], ["Valid for", (p) => (p.price == null ? "By quote" : `${p.durationDays} days`)], ...(plans.some((p) => p.leads) ? [["Leads", (p) => p.leads || "–"]] : []), ...counted];
  return (
    <div className="relative mt-8 overflow-x-auto rounded-3xl border border-slate-200 bg-white" tabIndex={0} role="region" aria-label={title}>
      <table className="w-full min-w-[600px] text-sm">
        <caption className="sr-only">{title}</caption>
        <thead><tr className="border-b border-slate-200"><th scope="col" className="sticky left-0 z-[1] w-36 min-w-36 bg-white px-4 sm:w-auto sm:px-5 py-4 text-left font-bold text-heading">Feature</th>{plans.map((p) => <th key={p.code} scope="col" className={`px-4 py-4 text-center font-extrabold ${p.popular ? "bg-primary-light text-primary" : "text-heading"}`}>{p.name}</th>)}</tr></thead>
        <tbody>
          {rows.map(([label, get]) => <tr key={label} className="border-b border-slate-100"><th scope="row" className="sticky left-0 z-[1] w-36 min-w-36 bg-white px-4 sm:w-auto sm:px-5 py-3.5 text-left font-semibold text-heading">{label}</th>{plans.map((p) => <td key={p.code} className={`px-4 py-3.5 text-center font-bold text-heading ${p.popular ? "bg-primary-light/60" : ""}`}>{get(p)}</td>)}</tr>)}
          {features.map((f) => <tr key={f} className="border-b border-slate-100 last:border-0"><th scope="row" className="sticky left-0 z-[1] w-36 min-w-36 bg-white px-4 sm:w-auto sm:px-5 py-3.5 text-left font-medium text-body">{f}</th>{plans.map((p) => <td key={p.code} className={`px-4 py-3.5 text-center ${p.popular ? "bg-primary-light/60" : ""}`}>{by[p.name].includes(f) ? <><Check className="mx-auto h-5 w-5 text-emerald-600" /><span className="sr-only">Yes</span></> : <><Minus className="mx-auto h-5 w-5 text-slate-300" /><span className="sr-only">No</span></>}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}
