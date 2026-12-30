"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useStage } from "@/components/advertise/Stage";

const JOBS = [["10:00", "Call back", "2 BHK, Baner"], ["12:30", "Send photos", "Shop, Wakad"], ["4:00", "Site visit", "Plot, Talegaon"], ["6:15", "Follow up", "3 BHK, Hinjewadi"]];

// A broker's day in the dashboard. The first two jobs get ticked when the page
// opens; the visitor can tick the rest.
export default function BrokerDay() {
  const [done, setDone] = useState([true, true, false, false]);
  const [auto, setAuto] = useState(false);
  const [ref] = useStage(() => { setDone([false, false, false, false]); setAuto(true); });
  const n = done.filter(Boolean).length;
  useEffect(() => {
    if (!auto || n >= 2) return undefined;
    const t = setTimeout(() => setDone((d) => d.map((v, i) => v || i === n)), 1100);
    return () => clearTimeout(t);
  }, [auto, n]);
  const tick = (i) => { setAuto(false); setDone(done.map((v, k) => (k === i ? !v : v))); };
  return (
    <div ref={ref} className="lh-broker">
      <img src="/advertise/broker-seat.webp" width="620" height="1149" alt="A property broker with a tablet" fetchPriority="high" className="lh-seat" />
      <div className="lh-day">
        <div className="flex items-baseline justify-between gap-2"><p className="text-lg font-extrabold text-heading">Today</p><p className="text-sm text-body" role="status">{n} of 4 done</p></div>
        <span aria-hidden="true" className="mt-2.5 block h-1.5 overflow-hidden rounded-full bg-primary-light"><i className="block h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${n * 25}%` }} /></span>
        <ul className="mt-2">{JOBS.map(([time, job, who], i) => (
          <li key={time}><button type="button" aria-pressed={done[i]} onClick={() => tick(i)} className={`lh-job ${done[i] ? "is-done" : ""}`}>
            <span className="lh-tick"><Check className="h-4 w-4" strokeWidth={3.5} /></span>
            <span className="min-w-0 flex-1"><b>{job}</b><span>{who}</span></span><time>{time}</time>
          </button></li>
        ))}</ul>
        <p className="mt-2 text-xs text-muted">Example day. Tap to tick.</p>
      </div>
    </div>
  );
}
