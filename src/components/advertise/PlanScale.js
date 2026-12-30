import Stage from "./Stage";
import "./charts.css";

const count = (p, re) => Number(p.features.map((f) => f.match(re)?.[1]).find(Boolean) || 0);
const MEASURES = [
  ["Leads", (p) => p.leadMin || 0, (p) => p.leads],
  ["Projects featured", (p) => count(p, /^(\d+) projects? featured/)],
  ["Social media posts", (p) => count(p, /^(\d+) social media posts?/)],
  ["Days", (p) => p.durationDays || 0],
];

// How the packages grow, drawn from the live package data. One small chart per
// measure, because leads, posts and days do not share a scale.
export default function PlanScale({ plans }) {
  const list = plans.filter((p) => p.price > 0);
  if (list.length < 2) return null;
  const shown = MEASURES.filter(([, get]) => list.every((p) => get(p) > 0));
  if (!shown.length) return null;
  return (
    <Stage className={`ps ${shown.length > 2 ? "lg:grid-cols-3" : "sm:grid-cols-2"}`}>
      {shown.map(([title, get, text]) => { const max = Math.max(...list.map(get)); return (
        <div key={title}>
          <h3 className="font-extrabold text-heading">{title}</h3>
          <dl className="mt-3 space-y-2.5">{list.map((p, i) => <div key={p.code} className="ps-row"><dt>{p.name}</dt><dd><span aria-hidden="true"><i style={{ "--w": get(p) / max, "--i": i }} /></span><b>{text ? text(p) : get(p)}</b></dd></div>)}</dl>
        </div>
      ); })}
    </Stage>
  );
}
