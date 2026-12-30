import Link from "next/link";
import { ArrowUpRight, BadgeCheck, BookOpen, CheckCircle2, Lightbulb, Sparkles } from "lucide-react";

// The day the facts in data/calcGuides.js were last checked.
const GUIDE_DATE = { iso: "2026-12-24", text: "24 December 2026" };

// Reading part of a calculator page, from data/calcGuides.js. Plain text with
// two marks: **bold** and [link text](/path).
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((t, i) => {
    if (t.startsWith("**")) return <strong key={i} className="font-bold text-heading">{t.slice(2, -2)}</strong>;
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(t);
    if (!m) return t;
    const look = "font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";
    return /^https?:/.test(m[2]) ? <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" className={look}>{m[1]}</a> : <Link key={i} href={m[2]} className={look}>{m[1]}</Link>;
  });
}
const idOf = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function CalcGuide({ guide, ctx, className = "bg-slate-50/70" }) {
  if (!guide) return null;
  const parts = guide.parts.map((p) => ({ ...p, table: typeof p.table === "function" ? p.table(ctx) : p.table }));
  return (
    <section className={`py-14 md:py-20 ${className}`}>
      <div className="mx-auto grid grid-cols-1 max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:px-8">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
            <p className="flex items-center gap-2 text-sm font-extrabold text-heading"><BookOpen className="h-4 w-4 text-primary" /> On this page</p>
            <ul className="mt-3 space-y-1 border-l-2 border-primary/15">{parts.map((p) => <li key={p.h}><a href={`#${idOf(p.h)}`} className="-ml-0.5 block border-l-2 border-transparent py-1.5 pl-3 text-sm leading-5 text-body transition hover:border-primary hover:text-primary">{p.h}</a></li>)}</ul>
          </div>
        </nav>
        <article data-guide="" className="min-w-0">
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-heading text-balance sm:text-4xl">{guide.title}</h2>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted"><span className="flex items-center gap-1"><BadgeCheck className="h-4 w-4 text-emerald-600" /> By the HomiqueGuide team</span><span>Checked on <time dateTime={GUIDE_DATE.iso}>{GUIDE_DATE.text}</time></span></p>
          <div className="mt-6 rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 text-white shadow-xl shadow-primary/20">
            <p className="flex items-center gap-2 text-sm font-bold text-white/85"><Sparkles className="h-4 w-4" /> Quick answer</p>
            <p className="mt-2 text-base leading-7 sm:text-lg sm:leading-8">{guide.answer}</p>
          </div>
          {parts.map((p) => (
            <div key={p.h} id={idOf(p.h)} className="scroll-mt-24 pt-10">
              <h3 className="text-xl font-extrabold tracking-tight text-heading sm:text-2xl">{p.h}</h3>
              {(p.p || []).map((t) => <p key={t} className="mt-3 text-[15px] leading-7 text-body sm:text-base"><Rich text={t} /></p>)}
              {p.list && <ul className="mt-4 space-y-3">{p.list.map((t) => <li key={t} className="flex gap-3 text-[15px] leading-7 text-body"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" /><span><Rich text={t} /></span></li>)}</ul>}
              {p.steps && <ol className="mt-4 space-y-3">{p.steps.map((t, i) => <li key={t} className="flex gap-3 text-[15px] leading-7 text-body"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{i + 1}</span><span><Rich text={t} /></span></li>)}</ol>}
              {p.table && (
                <div className="mt-5 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                  <table className="w-full min-w-[26rem] text-left text-sm">
                    <caption className="px-4 pb-1 pt-3 text-left text-xs text-muted">{p.table.caption}</caption>
                    <thead><tr className="bg-primary-light/70 text-heading">{p.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-bold">{h}</th>)}</tr></thead>
                    <tbody className="divide-y divide-slate-100">{p.table.rows.map((r) => <tr key={r[0]} className="transition hover:bg-slate-50">{r.map((c, i) => i ? <td key={i} className="px-4 py-3 tabular-nums text-body">{c}</td> : <th key={i} scope="row" className="px-4 py-3 font-semibold text-heading">{c}</th>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
              {p.tip && <p className="mt-5 flex gap-3 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950 ring-1 ring-amber-100"><Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" /><span><Rich text={p.tip} /></span></p>}
            </div>
          ))}
          {guide.sources && <div className="mt-10 rounded-2xl bg-white p-5 text-sm ring-1 ring-slate-100"><p className="font-bold text-heading">Sources</p><ul className="mt-2 space-y-1.5">{guide.sources.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1 text-primary hover:underline">{t} <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0" /></a></li>)}</ul></div>}
        </article>
      </div>
    </section>
  );
}
