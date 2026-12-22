"use client";

import { useState } from "react";
import { CalendarCheck, Loader2 } from "lucide-react";
import { siteFetch, loginUrl, DASHBOARD_URL } from "@/lib/account";

const when = (iso) => new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export default function BookSlots({ propertyId, slots }) {
  const [pick, setPick] = useState("");
  const [mode, setMode] = useState("in_person");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(null);
  const book = async () => {
    setBusy(true);
    setErr("");
    try {
      setDone((await siteFetch("/app/visits/book", { method: "POST", body: { propertyId, slotId: pick, mode } })).data);
    } catch (e) {
      if (e.status === 401) window.location.href = loginUrl(window.location.href);
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };
  if (done) return <div role="status" className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800"><p className="font-bold">Visit booked for {when(done.startsAt)}.</p>{done.link && <p className="mt-1 break-all">Video link: <a className="underline" href={done.link} target="_blank" rel="noreferrer">{done.link}</a></p>}<a className="mt-2 inline-block font-semibold underline" href={`${DASHBOARD_URL}/my-visits`}>See my visits</a></div>;
  return (
    <div>
      <div className="flex max-h-56 flex-wrap gap-2 overflow-y-auto">{slots.map((s) => <button key={s.id} type="button" aria-pressed={pick === s.id} onClick={() => setPick(s.id)} className={`rounded-xl px-3 py-2 text-sm font-semibold ring-1 transition ${pick === s.id ? "bg-primary text-white ring-primary" : "bg-white text-heading ring-slate-200 hover:ring-primary/50"}`}>{when(s.startsAt)}</button>)}</div>
      <fieldset className="mt-3 flex gap-4 text-sm"><legend className="sr-only">Visit type</legend>{[["in_person", "Visit in person"], ["video", "Video visit"]].map(([v, l]) => <label key={v} className="flex items-center gap-2"><input type="radio" name={`mode-${propertyId}`} checked={mode === v} onChange={() => setMode(v)} className="accent-[#6633EC]" /> {l}</label>)}</fieldset>
      <button type="button" disabled={!pick || busy} onClick={book} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-hover disabled:opacity-50">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <CalendarCheck className="h-4 w-4" />} Book this time</button>
      {err && <p role="alert" className="mt-2 text-sm text-red-600">{err}</p>}
      <p className="mt-2 text-xs text-muted">Your name and number are shared with the lister so they can meet you. Visits are free.</p>
    </div>
  );
}
