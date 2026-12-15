import { ArrowUpRight } from "lucide-react";

// Links between the HomiqueGuide country sites, shown in the footer.
const SITES = [
  { code: "IN", name: "India", url: "https://homiqueguide.com", host: "homiqueguide.com", note: "Buy, rent and sell property" },
  { code: "UK", name: "United Kingdom", url: "https://uk.homiqueguide.com", host: "uk.homiqueguide.com", note: "UK property guides and tools" },
  { code: "US", name: "United States", url: "https://us.homiqueguide.com", host: "us.homiqueguide.com", note: "US real estate guides and tools" },
];

export default function RegionLinks({ current = "IN" }) {
  return (
    <nav aria-label="HomiqueGuide in other countries" className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <p className="text-sm font-semibold uppercase tracking-wider text-heading">HomiqueGuide around the world</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {SITES.map((s) => {
          const here = s.code === current;
          const inner = (
            <>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${here ? "bg-primary text-white" : "bg-primary-light text-primary"}`}>{s.code}</span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-sm font-bold text-heading">
                  {s.name}
                  {here && <span className="rounded-full bg-primary-light px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">You&apos;re here</span>}
                </span>
                <span className="block truncate text-xs text-muted">{s.note}</span>
              </span>
              {!here && <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:text-primary" />}
            </>
          );
          return (
            <li key={s.code}>
              {here ? (
                <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary-light/40 p-3" aria-current="true">{inner}</div>
              ) : (
                <a href={s.url} hrefLang={s.code === "IN" ? "en-IN" : s.code === "UK" ? "en-GB" : "en-US"} className="group flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-primary/40 hover:shadow-md hover:shadow-primary/5" title={`HomiqueGuide ${s.name} (${s.host})`}>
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
