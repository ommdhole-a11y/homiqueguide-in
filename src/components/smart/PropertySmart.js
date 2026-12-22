"use client";

import { useState } from "react";
import { Loader2, MessagesSquare, HandCoins, Send, FileQuestion } from "lucide-react";
import { siteFetch, loginUrl, DASHBOARD_URL } from "@/lib/account";

const btn = "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition disabled:opacity-50";

function useAsk() {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [data, setData] = useState(null);
  const ask = async (fn) => {
    setBusy(true);
    setErr("");
    try {
      setData((await fn()).data);
    } catch (e) {
      if (e.status === 401) window.location.href = loginUrl(window.location.href);
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };
  return { busy, err, data, ask };
}

export function OfferButton({ slug }) {
  const a = useAsk();
  if (a.data) return <div role="status" className="rounded-2xl bg-primary-light p-4 text-sm text-heading"><p className="whitespace-pre-line">{a.data.text}</p>{a.data.disclaimer && <p className="mt-2 text-xs text-muted">{a.data.disclaimer}</p>}</div>;
  return <div><button type="button" disabled={a.busy} onClick={() => a.ask(() => siteFetch(`/public/india/properties/${slug}/offer`))} className={`${btn} bg-primary text-white hover:bg-primary-hover`}>{a.busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <HandCoins className="h-4 w-4" />} Kitna offer karein?</button>{a.err && <p role="alert" className="mt-2 text-sm text-red-600">{a.err}</p>}</div>;
}

export function ChatOwner({ propertyId }) {
  const [body, setBody] = useState("");
  const a = useAsk();
  if (a.data) return <p role="status" className="rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">Message sent. {a.data.message.warning && <span className="block text-red-700">{a.data.message.warning}</span>}<a className="underline" href={`${DASHBOARD_URL}/messages/${a.data.threadId}`}>Open the chat</a></p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); a.ask(() => siteFetch("/app/chats", { method: "POST", body: { propertyId, body } })); }}>
      <label htmlFor="chat-owner" className="flex items-center gap-2 text-sm font-bold text-heading"><MessagesSquare className="h-4 w-4 text-primary" /> Chat without sharing your number</label>
      <div className="mt-2 flex gap-2"><input id="chat-owner" value={body} maxLength={1000} onChange={(e) => setBody(e.target.value)} placeholder="Is this still available?" className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-primary" /><button disabled={a.busy || !body.trim()} aria-label="Send message" className={`${btn} bg-primary text-white`}>{a.busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}</button></div>
      {a.err && <p role="alert" className="mt-2 text-sm text-red-600">{a.err}</p>}
    </form>
  );
}

export function ProjectAsk({ slug }) {
  const [q, setQ] = useState("");
  const a = useAsk();
  return (
    <div>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); a.ask(() => siteFetch(`/public/india/properties/${slug}/ask`, { method: "POST", body: { question: q } })); }}>
        <label htmlFor="proj-q" className="sr-only">Your question</label>
        <input id="proj-q" value={q} maxLength={300} onChange={(e) => setQ(e.target.value)} placeholder="How many parking spaces per flat?" className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-primary" />
        <button disabled={a.busy || q.trim().length < 3} className={`${btn} bg-primary text-white`}>{a.busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileQuestion className="h-4 w-4" />} Ask</button>
      </form>
      {a.err && <p role="alert" className="mt-2 text-sm text-red-600">{a.err}</p>}
      {a.data && <div role="status" className="mt-3 rounded-2xl bg-slate-50 p-4 text-sm text-heading">{a.data.found ? <><p className="whitespace-pre-line">{a.data.answer}</p><p className="mt-2 text-xs text-muted">From the builder&apos;s brochure, page {a.data.pages.join(", ")}. Confirm it in the agreement.</p></> : "The brochure does not answer this. Ask the builder directly."}</div>}
    </div>
  );
}
