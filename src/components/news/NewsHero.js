import Link from "next/link";
import { ArrowRight, BookOpen, Building2, ChevronRight, Home, KeyRound, Landmark, LineChart, Newspaper, Percent, Scale, ShieldCheck } from "lucide-react";
import { NEWS, newsUrl, todayLong } from "@/lib/news";
import { SnapshotCard } from "@/components/news/NewsParts";

// Floating icon tiles behind the headline: position, tilt and timing.
const FLOATERS = [
  { Icon: Percent, cls: "left-[1%] top-[55%] h-12 w-12", r: "-8deg", d: "0s" },
  { Icon: Landmark, cls: "left-[44%] top-[8%] h-11 w-11", r: "6deg", d: "1.2s" },
  { Icon: LineChart, cls: "left-[36%] bottom-[4%] h-14 w-14", r: "5deg", d: "2.1s" },
  { Icon: Scale, cls: "left-[48%] bottom-[10%] h-10 w-10", r: "-6deg", d: "0.6s" },
  { Icon: KeyRound, cls: "right-[3%] top-[10%] h-10 w-10", r: "8deg", d: "1.7s" },
  { Icon: Building2, cls: "right-[6%] bottom-[8%] h-12 w-12", r: "-5deg", d: "2.6s" },
];

export default function NewsHero({ count, lead }) {
  return (
    <section className="news-hero relative overflow-hidden text-white">
      <div className="news-grid-lines absolute inset-0" aria-hidden="true" />
      <div className="news-blob absolute -left-24 top-10 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" aria-hidden="true" />
      <div className="news-blob absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" style={{ animationDelay: "-6s" }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
        {FLOATERS.map(({ Icon, cls, r, d }) => (
          <span key={cls} className={`news-float absolute flex items-center justify-center rounded-2xl bg-white/[0.04] text-white/30 ring-1 ring-white/[0.08] backdrop-blur-sm ${cls}`} style={{ "--r": r, animationDelay: d }}>
            <Icon className="h-1/2 w-1/2" strokeWidth={1.6} />
          </span>
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:px-8 lg:pb-20 lg:pt-10">
        <div>
          <nav aria-label="Breadcrumb" className="news-rise mb-8 flex items-center gap-1.5 text-xs font-medium text-white/60">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-white">
              <Home className="h-3.5 w-3.5" /> Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">News &amp; Insights</span>
          </nav>

          <div className="news-rise mb-5 flex flex-wrap items-center gap-3" style={{ animationDelay: "80ms" }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-red-500/15 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-red-300 ring-1 ring-red-400/30">
              <span className="news-live text-red-400" aria-hidden="true" /> News desk
            </span>
            <span className="text-xs font-medium text-white/60">{todayLong()}</span>
          </div>

          <h1 className="news-rise font-[family-name:var(--font-fraunces)] text-4xl text-white font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl" style={{ animationDelay: "160ms" }}>
            {NEWS.heroLead} <span className="news-gradient-text">{NEWS.heroHighlight}</span>
          </h1>
          <p className="news-rise mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg" style={{ animationDelay: "240ms" }}>
            {NEWS.heroText}
          </p>

          <div className="news-rise mt-7 flex flex-wrap gap-3" style={{ animationDelay: "320ms" }}>
            {lead && (
              <Link href={newsUrl(lead)} className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-heading shadow-lg shadow-black/20 transition hover:-translate-y-0.5">
                <Newspaper className="h-4 w-4 text-primary" /> Read the lead story
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            )}
            <Link href="/blog" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/20 transition hover:bg-white/15">
              <BookOpen className="h-4 w-4" /> Guides &amp; explainers
            </Link>
          </div>

          <ul className="news-rise mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/70" style={{ animationDelay: "400ms" }}>
            <li className="inline-flex items-center gap-2">
              <Newspaper className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <strong className="text-white">{count}</strong> {count === 1 ? "story" : "stories"}
            </li>
            <li className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" /> Every story sourced
            </li>
            <li className="inline-flex items-center gap-2">
              <Percent className="h-4 w-4 text-violet-300" aria-hidden="true" /> Rates · Prices · Policy · Renting
            </li>
          </ul>
        </div>

        <div className="news-rise" style={{ animationDelay: "220ms" }}>
          <SnapshotCard />
        </div>
      </div>
    </section>
  );
}
