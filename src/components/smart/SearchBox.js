"use client";

import { useRef } from "react";
import { Mic, Search } from "lucide-react";
import { useSpeech } from "./useSpeech";

// One box for a full sentence. A plain GET form, so it works without scripts.
export default function SearchBox({ defaultValue = "" }) {
  const form = useRef(null);
  const speech = useSpeech((t) => {
    form.current.elements.q.value = t;
    form.current.requestSubmit();
  });
  return (
    <form ref={form} action="/search" method="get" role="search" className="flex max-w-2xl items-center gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-black/20">
      <Search className="ml-2 h-5 w-5 shrink-0 text-muted" />
      <label htmlFor="sq" className="sr-only">Describe the home you want</label>
      <input id="sq" name="q" defaultValue={defaultValue} maxLength={300} placeholder="Nagpur mein 30 lakh tak 2BHK" className="min-w-0 flex-1 bg-transparent px-1 py-2.5 text-sm text-heading outline-none placeholder:text-slate-400" />
      {speech.ok && <button type="button" onClick={speech.toggle} aria-label={speech.on ? "Stop listening" : "Speak your search"} aria-pressed={speech.on} className={`shrink-0 rounded-xl p-2.5 ${speech.on ? "animate-pulse bg-red-500 text-white" : "bg-primary-light text-primary"}`}><Mic className="h-5 w-5" /></button>}
      <button type="submit" className="btn-shine shrink-0 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-hover active:scale-95">Search</button>
    </form>
  );
}
