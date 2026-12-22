"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Bot, Loader2, Mic, Send, Volume2, VolumeX, X } from "lucide-react";
import { siteFetch } from "@/lib/account";
import { imageSmall } from "@/lib/api";
import { shortInr } from "@/lib/utils";
import BookSlots from "./BookSlots";
import { useSpeech } from "./useSpeech";

const HELLO = { role: "assistant", content: "Namaste! Main AI Ghar Dost hoon. Ghar dhundhna ho, EMI nikalna ho ya do ghar compare karne ho, bas likhiye ya boliye." };
const STARTERS = ["Pune mein 2BHK 80 lakh tak", "40 lakh loan ka EMI 20 saal", "80 hazar salary par kitna loan milega"];
const KEY = "hq_ghar_dost";

function Block({ b }) {
  if (b.type === "listings") return <ul className="space-y-2">{b.items.map((p) => <li key={p.slug}><a href={`/properties/${p.slug}`} className="flex gap-3 rounded-xl bg-white p-2 ring-1 ring-slate-200 hover:ring-primary/50">{p.coverUrl ? <img src={imageSmall(p.coverUrl)} alt="" loading="lazy" className="h-14 w-20 shrink-0 rounded-lg object-cover" /> : <span className="h-14 w-20 shrink-0 rounded-lg bg-primary-light" />}<span className="min-w-0"><span className="line-clamp-2 text-xs font-bold text-heading">{p.title}</span><span className="text-xs text-muted">{p.price ? shortInr(p.price) : "On request"}{p.purpose === "rent" ? " /mo" : ""} · Trust {p.trustScore}</span></span></a></li>)}</ul>;
  if (b.type === "compare") return <div className="overflow-x-auto rounded-xl bg-white ring-1 ring-slate-200"><table className="w-full text-xs"><thead><tr><th className="p-2" />{b.items.map((c) => <th key={c.slug} className="min-w-[110px] p-2 text-left"><a className="text-primary" href={`/properties/${c.slug}`}>{c.title}</a></th>)}</tr></thead><tbody>{Object.keys(b.items[0].rows).map((k) => <tr key={k} className="border-t border-slate-100"><th className="p-2 text-left font-medium text-muted">{k}</th>{b.items.map((c) => <td key={c.slug} className="p-2">{String(c.rows[k])}</td>)}</tr>)}</tbody></table></div>;
  if (b.type === "facts") return <div className="rounded-xl bg-white p-3 text-xs ring-1 ring-slate-200"><p className="font-bold text-heading">{b.title}</p><dl className="mt-2 space-y-1">{Object.entries(b.rows).map(([k, v]) => <div key={k} className="flex justify-between gap-3"><dt className="text-muted">{k}</dt><dd className="text-right font-semibold">{String(v)}</dd></div>)}</dl>{b.link && <a href={b.link} className="mt-2 inline-block font-bold text-primary">Details dekhiye</a>}</div>;
  if (b.type === "visit" && b.slots.length) return <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200"><p className="mb-2 text-xs font-bold">{b.title}</p><BookSlots propertyId={b.propertyId} slots={b.slots} /></div>;
  return null;
}

export default function GharDost() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([HELLO]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [aloud, setAloud] = useState(false);
  const end = useRef(null);
  const input = useRef(null);
  useEffect(() => {
    try {
      const old = JSON.parse(sessionStorage.getItem(KEY) || "null");
      if (Array.isArray(old) && old.length) setMsgs(old);
    } catch { /* a fresh chat is fine */ }
    return () => window.speechSynthesis?.cancel();
  }, []);
  useEffect(() => {
    if (msgs.length > 1) try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-20))); } catch { /* storage may be off */ }
    if (open) end.current?.scrollIntoView({ block: "nearest" });
  }, [msgs, open, busy]);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);

  const send = async (raw) => {
    const content = String(raw).trim().slice(0, 600);
    if (!content || busy) return;
    const next = [...msgs, { role: "user", content }];
    setMsgs(next);
    setText("");
    setBusy(true);
    try {
      const slugs = [...msgs].reverse().find((m) => m.blocks?.some((b) => b.type === "listings"))?.blocks.find((b) => b.type === "listings").items.map((p) => p.slug) || (pathname.startsWith("/properties/") ? [pathname.split("/")[2]] : []);
      const { data } = await siteFetch("/public/india/assistant", { method: "POST", body: { messages: next.slice(-10).map(({ role, content: c }) => ({ role, content: c })), slugs } });
      setMsgs([...next, { role: "assistant", content: data.text, blocks: data.blocks, note: data.disclaimer }]);
      if (aloud && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(data.text);
        u.lang = "en-IN";
        window.speechSynthesis.speak(u);
      }
    } catch (e) {
      setMsgs([...next, { role: "assistant", content: e.message }]);
    } finally {
      setBusy(false);
    }
  };
  const speech = useSpeech(send);
  // These pages have their own full-screen flow.
  if (pathname.startsWith("/list-property-with-ai")) return null;
  if (!open) return <button type="button" onClick={() => setOpen(true)} aria-label="Open AI Ghar Dost chat" className="fixed bottom-[84px] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-xl shadow-primary/40 transition hover:scale-105 lg:bottom-6 lg:right-6"><Bot className="h-7 w-7" /></button>;
  return (
    <section role="dialog" aria-label="AI Ghar Dost" onKeyDown={(e) => e.key === "Escape" && setOpen(false)} className="fixed inset-x-0 bottom-0 z-[110] flex h-[85dvh] flex-col overflow-hidden rounded-t-3xl bg-slate-50 shadow-2xl ring-1 ring-slate-200 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[620px] sm:max-h-[85dvh] sm:w-[390px] sm:rounded-3xl">
      <header className="flex items-center gap-3 bg-gradient-to-r from-brand-deep to-brand-purple px-4 py-3 text-white">
        <Bot className="h-6 w-6" /><div className="flex-1"><p className="font-bold">AI Ghar Dost</p><p className="text-[11px] text-white/75">Automated assistant, not a person</p></div>
        <button type="button" onClick={() => { setAloud(!aloud); window.speechSynthesis?.cancel(); }} aria-pressed={aloud} aria-label="Read answers aloud" className="rounded-lg p-2 hover:bg-white/15">{aloud ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}</button>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-lg p-2 hover:bg-white/15"><X className="h-5 w-5" /></button>
      </header>
      <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "space-y-2"}>
            <p className={`w-fit max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm ${m.role === "user" ? "bg-primary text-white" : "bg-white text-heading ring-1 ring-slate-200"}`}>{m.content}</p>
            {m.blocks?.map((b, j) => <Block key={j} b={b} />)}
            {m.note && <p className="text-[11px] text-muted">{m.note}</p>}
          </div>
        ))}
        {msgs.length === 1 && <div className="flex flex-wrap gap-2">{STARTERS.map((s) => <button key={s} type="button" onClick={() => send(s)} className="rounded-full bg-primary-light px-3 py-1.5 text-xs font-semibold text-primary">{s}</button>)}</div>}
        {busy && <Loader2 className="h-5 w-5 animate-spin text-primary" aria-label="Thinking" />}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex gap-2 border-t border-slate-200 bg-white p-3">
        <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={600} aria-label="Message" placeholder="Yahan likhiye" className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-primary" />
        {speech.ok && <button type="button" onClick={speech.toggle} aria-label={speech.on ? "Stop listening" : "Speak"} className={`rounded-xl p-2.5 ${speech.on ? "animate-pulse bg-red-500 text-white" : "bg-primary-light text-primary"}`}><Mic className="h-5 w-5" /></button>}
        <button disabled={busy || !text.trim()} aria-label="Send" className="rounded-xl bg-primary p-2.5 text-white disabled:opacity-50"><Send className="h-5 w-5" /></button>
      </form>
      <p className="bg-white px-4 pb-3 text-[10px] leading-4 text-muted">Aadhaar, PAN ya bank details mat likhiye. Messages may be processed by a third-party AI. <a href="/privacy-policy" className="underline">Privacy</a></p>
    </section>
  );
}
