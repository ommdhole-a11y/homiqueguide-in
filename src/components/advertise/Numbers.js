"use client";

import { useState } from "react";
import { BarChart3, Building2, Inbox } from "lucide-react";
import { useStage } from "./Stage";
import "./charts.css";

// The Analytics page of the dashboard, drawn with example numbers: views per
// day, leads per day, and either the stages or the projects beside them.
const DAYS = Array.from({ length: 14 }, (_, i) => `${i + 1} Mar`);
const SETS = {
  views: { label: "Views", one: "view", many: "views", max: 60, data: [14, 18, 16, 22, 27, 38, 41, 25, 23, 29, 33, 36, 52, 48] },
  leads: { label: "Enquiries", one: "enquiry", many: "enquiries", max: 6, data: [0, 1, 1, 1, 2, 3, 3, 1, 1, 2, 2, 2, 5, 4] },
};
const SIDE = {
  stages: { Icon: Inbox, title: "Where your leads are", rows: [["New", 9], ["Contacted", 8], ["Site visit", 5], ["Negotiation", 3], ["Won", 3]] },
  projects: { Icon: Building2, title: "Enquiries by project", rows: [["Project A", 14], ["Project B", 9], ["Project C", 5]] },
};

export default function Numbers({ side = "stages" }) {
  const [k, setK] = useState("views");
  const [hot, setHot] = useState(12);
  const [ref, stage] = useStage();
  const s = SETS[k];
  const total = s.data.reduce((a, b) => a + b, 0);
  const extra = SIDE[side];
  const point = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHot(Math.max(0, Math.min(13, Math.floor(((e.clientX - r.left) / r.width) * 14))));
  };
  const keys = (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) { e.preventDefault(); setHot(Math.max(0, Math.min(13, hot + d))); }
  };
  return (
    <figure ref={ref} data-stage={stage || undefined} className="nb">
      <div className="nb-main">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-body"><BarChart3 aria-hidden="true" className="h-4 w-4 text-brand-deep" /> {s.label} per day</p>
            <p className="mt-1 text-3xl font-extrabold tracking-[-0.03em] text-heading">{total} <span className="text-base font-semibold tracking-normal text-body">{s.many} in 14 days</span></p>
          </div>
          <div role="group" aria-label="Show" className="flex rounded-xl bg-[#F1F2F8] p-1">{Object.keys(SETS).map((x) => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className={`min-h-10 rounded-lg px-3.5 text-sm font-bold transition ${k === x ? "bg-white text-brand-deep shadow-sm" : "text-body hover:text-heading"}`}>{SETS[x].label}</button>)}</div>
        </div>
        <div className="nb-plot">
          {[1, 0.5, 0].map((g) => <span key={g} className="nb-grid" style={{ bottom: `${g * 100}%` }}><i>{s.max * g}</i></span>)}
          <div className="nb-bars" role="img" tabIndex={0} aria-label={`Example chart, ${s.label.toLowerCase()} per day. ${DAYS[hot]}: ${s.data[hot]} ${s.data[hot] === 1 ? s.one : s.many}. Use the arrow keys to change the day.`} onPointerMove={point} onPointerDown={point} onKeyDown={keys}>
            {s.data.map((v, i) => <span key={i} className={i === hot ? "is-hot" : ""} style={{ "--h": v / s.max, "--i": i }}><i /></span>)}
            <p className="nb-tip" style={{ left: `clamp(3.1rem, ${((hot + 0.5) / 14) * 100}%, calc(100% - 3.1rem))`, bottom: `calc(${(s.data[hot] / s.max) * 100}% + 10px)` }}><b>{s.data[hot]} {s.data[hot] === 1 ? s.one : s.many}</b><span>{DAYS[hot]}</span></p>
          </div>
        </div>
        <div className="nb-days" aria-hidden="true"><span>{DAYS[0]}</span><span>{DAYS[6]}</span><span>{DAYS[13]}</span></div>
      </div>
      <div className="nb-side">
        <p className="flex items-center gap-2 text-sm font-semibold text-body"><extra.Icon aria-hidden="true" className="h-4 w-4 text-brand-deep" /> {extra.title}</p>
        <dl className="mt-4 space-y-3.5">{extra.rows.map(([t, n], i) => <div key={t}><div className="flex justify-between text-sm"><dt className="font-semibold text-heading">{t}</dt><dd className="font-extrabold text-heading">{n}</dd></div><span aria-hidden="true" className="nb-track"><i style={{ "--w": n / extra.rows[0][1], "--i": i }} /></span></div>)}</dl>
      </div>
      <figcaption>Example numbers, to show the Analytics page of your dashboard.</figcaption>
    </figure>
  );
}
