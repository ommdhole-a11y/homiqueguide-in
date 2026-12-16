import { ArrowUpRight, Globe2 } from "lucide-react";

// Links between the HomiqueGuide country sites: a small row of chips in the footer.
const SITES = [
  { code: "IN", name: "India", url: "https://homiqueguide.com", host: "homiqueguide.com", lang: "en-IN" },
  { code: "UK", name: "United Kingdom", url: "https://uk.homiqueguide.com", host: "uk.homiqueguide.com", lang: "en-GB" },
  { code: "US", name: "United States", url: "https://us.homiqueguide.com", host: "us.homiqueguide.com", lang: "en-US" },
];

export default function RegionLinks({ current = "IN" }) {
  return (
    <nav aria-label="HomiqueGuide in other countries" className="flex flex-wrap items-center gap-2.5">
      <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
        <Globe2 className="h-3.5 w-3.5" /> Our sites
      </span>
      {SITES.map((s) => {
        const code = <span className={`flex h-5 w-6 items-center justify-center rounded text-[10px] font-extrabold ${s.code === current ? "bg-primary text-white" : "bg-white/10 text-slate-200"}`}>{s.code}</span>;
        return s.code === current ? (
          <span key={s.code} aria-current="true" className="inline-flex items-center gap-2 rounded-lg border border-primary/50 bg-primary/15 px-2.5 py-1.5 text-xs font-semibold text-white">
            {code} {s.name}
          </span>
        ) : (
          <a key={s.code} href={s.url} hrefLang={s.lang} title={`HomiqueGuide ${s.name} (${s.host})`}
            className="group inline-flex items-center gap-2 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-white/25 hover:bg-white/[0.06] hover:text-white">
            {code} {s.name}
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
          </a>
        );
      })}
    </nav>
  );
}
