// Shared layout for the advisor, safety and 7/12 guides: sections with a table of
// contents, then the official sources. The page hero comes from components/hero.
// Text may contain **bold** and [links](/path).
import Link from "next/link";
import { CalendarCheck, ExternalLink, Info } from "lucide-react";

function Rich({ text }) {
  return String(text).split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-heading">{part.slice(2, -2)}</strong>;
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return part;
    const cls = "font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";
    return m[2].startsWith("/")
      ? <Link key={i} href={m[2]} className={cls}>{m[1]}</Link>
      : <a key={i} href={m[2]} className={cls} target="_blank" rel="noopener noreferrer">{m[1]}</a>;
  });
}

function Block({ b }) {
  if (b.p) return <p className="leading-8 text-body"><Rich text={b.p} /></p>;
  if (b.h) return <h3 className="pt-2 text-lg font-semibold text-heading">{b.h}</h3>;
  if (b.ul) return (
    <ul className="space-y-3">
      {b.ul.map((t) => <li key={t} className="flex gap-3 leading-7 text-body"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-primary" /><span><Rich text={t} /></span></li>)}
    </ul>
  );
  if (b.ol) return (
    <ol className="space-y-4">
      {b.ol.map((t, i) => <li key={t} className="flex gap-4 leading-7 text-body"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-light text-sm font-bold text-primary">{i + 1}</span><span><Rich text={t} /></span></li>)}
    </ol>
  );
  if (b.tip) return <div className="flex gap-3 rounded-2xl bg-primary-light p-5 leading-7 text-heading"><Info className="mt-1 h-5 w-5 shrink-0 text-primary" /><p><Rich text={b.tip} /></p></div>;
  if (b.table) return (
    <div>
      <div className="overflow-x-auto rounded-2xl ring-1 ring-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-heading"><tr>{b.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{b.table.rows.map((r) => <tr key={r.join()} className="border-t border-slate-100">{r.map((c, i) => i ? <td key={i} className="px-4 py-3 text-body"><Rich text={c} /></td> : <th key={i} scope="row" className="px-4 py-3 font-medium text-heading"><Rich text={c} /></th>)}</tr>)}</tbody>
        </table>
      </div>
      {b.table.note && <p className="mt-2 text-xs leading-5 text-muted"><Rich text={b.table.note} /></p>}
    </div>
  );
  if (b.bars) {
    const max = Math.max(...b.bars.map((x) => x[1]));
    return (
      <div>
        <dl className="space-y-3">
          {b.bars.map(([label, n, shown]) => (
            <div key={label}>
              <div className="flex justify-between gap-4 text-sm"><dt className="font-medium text-heading">{label}</dt><dd className="font-semibold text-heading">{shown}</dd></div>
              <div aria-hidden="true" className="mt-1.5 h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" style={{ width: `${Math.round((n / max) * 100)}%` }} /></div>
            </div>
          ))}
        </dl>
        {b.note && <p className="mt-3 text-xs leading-5 text-muted"><Rich text={b.note} /></p>}
      </div>
    );
  }
  if (b.cards) return (
    <div className="grid gap-4 sm:grid-cols-2">
      {b.cards.map(([t, d, href]) => {
        const inner = <><p className="font-semibold text-heading">{t}</p><p className="mt-1.5 text-sm leading-6 text-body"><Rich text={d} /></p></>;
        const cls = "block rounded-2xl bg-white p-5 ring-1 ring-slate-200";
        return href ? <Link key={t} href={href} className={`${cls} transition hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary/40`}>{inner}</Link> : <div key={t} className={cls}>{inner}</div>;
      })}
    </div>
  );
  return null;
}

export function GuideBody({ sections, sources = [], related = [], updated, id = "start" }) {
  const all = [...sections, ...(sources.length ? [{ id: "sources", title: "Official sources", sources }] : [])];
  return (
    <div id={id} className="mx-auto grid grid-cols-1 max-w-6xl scroll-mt-16 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14 lg:py-16">
      <aside>
        <nav aria-label="On this page" className="rounded-2xl bg-slate-50 p-5 lg:sticky lg:top-24">
          <p className="text-sm font-semibold text-heading">On this page</p>
          <ul className="mt-3 space-y-2.5 text-sm">
            {all.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-body hover:text-primary">{s.nav || s.title}</a></li>)}
          </ul>
        </nav>
      </aside>
      <article className="min-w-0 max-w-3xl space-y-14">
        {updated && <p className="-mb-8 flex items-center gap-2 text-sm text-muted"><CalendarCheck className="h-4 w-4 text-primary" /> Rules and figures checked on {updated}</p>}
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-[1.75rem]">{s.title}</h2>
            <div className="mt-5 space-y-5">{s.blocks.map((b, i) => <Block key={i} b={b} />)}</div>
          </section>
        ))}
        {related.length > 0 && (
          <section aria-label="Read next" className="space-y-5">
            <h2 className="text-2xl font-bold tracking-tight text-heading">Read next</h2>
            <Block b={{ cards: related }} />
          </section>
        )}
        {sources.length > 0 && (
          <section id="sources" className="scroll-mt-24">
            <h2 className="text-2xl font-bold tracking-tight text-heading">Official sources</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {sources.map(([name, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 text-primary hover:underline"><ExternalLink className="mt-0.5 h-4 w-4 shrink-0" />{name}</a></li>)}
            </ul>
            <p className="mt-5 text-sm leading-6 text-muted">This guide is general information, not financial, tax or legal advice. Rules and figures change, so check the source before you act.</p>
          </section>
        )}
      </article>
    </div>
  );
}
