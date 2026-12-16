import { ArrowUpRight } from "lucide-react";

// Links between the HomiqueGuide country sites, shown in the footer.
const SITES = [
  { code: "IN", name: "India", url: "https://homiqueguide.com", host: "homiqueguide.com", note: "Buy, rent and sell property" },
  { code: "UK", name: "United Kingdom", url: "https://uk.homiqueguide.com", host: "uk.homiqueguide.com", note: "UK property guides and tools" },
  { code: "US", name: "United States", url: "https://us.homiqueguide.com", host: "us.homiqueguide.com", note: "US real estate guides and tools" },
];

export default function RegionLinks({ current = "IN", dark = false }) {
  const t = dark
    ? {
        box: "rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-6",
        head: "text-xs font-bold uppercase tracking-[0.2em] text-white",
        name: "text-white",
        note: "text-slate-400",
        here: "border border-white/20 bg-white/[0.07]",
        link: "border border-white/10 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.05]",
        code: "bg-white/10 text-slate-200",
        tag: "bg-emerald-400/15 text-emerald-300",
        arrow: "text-slate-500 group-hover:text-white",
      }
    : {
        box: "mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6",
        head: "text-sm font-semibold uppercase tracking-wider text-heading",
        name: "text-heading",
        note: "text-muted",
        here: "border border-primary/30 bg-primary-light/40",
        link: "border border-slate-200 hover:border-primary/40 hover:shadow-md hover:shadow-primary/5",
        code: "bg-primary-light text-primary",
        tag: "bg-primary-light text-primary",
        arrow: "text-muted group-hover:text-primary",
      };
  return (
    <nav aria-label="HomiqueGuide in other countries" className={t.box}>
      <p className={t.head}>HomiqueGuide around the world</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {SITES.map((s) => {
          const here = s.code === current;
          const inner = (
            <>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${here ? (dark ? "bg-white text-slate-900" : "bg-primary text-white") : t.code}`}>{s.code}</span>
              <span className="min-w-0 flex-1">
                <span className={`flex items-center gap-1.5 text-sm font-bold ${t.name}`}>
                  {s.name}
                  {here && <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${t.tag}`}>You&apos;re here</span>}
                </span>
                <span className={`block truncate text-xs ${t.note}`}>{s.note}</span>
              </span>
              {!here && <ArrowUpRight className={`h-4 w-4 shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${t.arrow}`} />}
            </>
          );
          return (
            <li key={s.code}>
              {here ? (
                <div className={`flex items-center gap-3 rounded-xl p-3 ${t.here}`} aria-current="true">{inner}</div>
              ) : (
                <a href={s.url} hrefLang={s.code === "IN" ? "en-IN" : s.code === "UK" ? "en-GB" : "en-US"} className={`group flex items-center gap-3 rounded-xl p-3 transition ${t.link}`} title={`HomiqueGuide ${s.name} (${s.host})`}>
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
