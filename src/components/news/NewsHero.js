import Link from "next/link";
import { ArrowRight, BookOpen, Building2, ChevronRight, Home, KeyRound, Landmark, LineChart, Newspaper, Percent, Scale } from "lucide-react";
import { NEWS, newsUrl, todayLong } from "@/lib/news";

// Coloured icon tiles floating at the sides of the hero (desktop only).
const FLOATERS = [
  { Icon: Percent, cls: "left-[6%] top-[22%] bg-violet-100 text-violet-600", r: "-8deg", d: "0s" },
  { Icon: LineChart, cls: "left-[12%] bottom-[18%] bg-emerald-100 text-emerald-600", r: "6deg", d: "1.4s" },
  { Icon: Landmark, cls: "left-[2%] top-[58%] bg-amber-100 text-amber-600", r: "5deg", d: "2.2s" },
  { Icon: KeyRound, cls: "right-[6%] top-[20%] bg-sky-100 text-sky-600", r: "8deg", d: "0.7s" },
  { Icon: Scale, cls: "right-[12%] bottom-[16%] bg-orange-100 text-orange-600", r: "-6deg", d: "1.9s" },
  { Icon: Building2, cls: "right-[2%] top-[56%] bg-pink-100 text-pink-600", r: "-5deg", d: "2.8s" },
];

export default function NewsHero({ count, lead }) {
  return (
    <section className="news-hero relative overflow-hidden">
      <div className="news-dots absolute inset-0" aria-hidden="true" />
      <div className="news-blob absolute -left-20 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
      <div className="news-blob absolute -right-16 top-10 h-72 w-72 rounded-full bg-pink-300/30 blur-3xl" style={{ animationDelay: "-5s" }} aria-hidden="true" />
      <div className="news-blob absolute bottom-[-6rem] left-1/3 h-64 w-64 rounded-full bg-amber-200/40 blur-3xl" style={{ animationDelay: "-9s" }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        {FLOATERS.map(({ Icon, cls, r, d }) => (
          <span key={cls} className={`news-float absolute flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg shadow-slate-900/5 ring-1 ring-white ${cls}`} style={{ "--r": r, animationDelay: d }}>
            <Icon className="h-6 w-6" strokeWidth={1.8} />
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-3xl px-4 pb-10 pt-6 text-center sm:px-6 lg:pb-14 lg:pt-8">
        <nav aria-label="Breadcrumb" className="news-rise mb-5 flex items-center justify-center gap-1.5 text-xs font-medium text-muted">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-primary">
            <Home className="h-3.5 w-3.5" /> Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-heading">News &amp; Insights</span>
        </nav>

        <p className="news-rise mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-body shadow-sm ring-1 ring-slate-200" style={{ animationDelay: "80ms" }}>
          <span className="news-live text-red-500" aria-hidden="true" />
          <span className="font-extrabold uppercase tracking-[0.18em] text-red-600">Live</span>
          <span className="text-slate-300">|</span>
          {todayLong()}
        </p>

        <h1 className="news-rise font-[family-name:var(--font-fraunces)] text-3xl font-bold leading-tight tracking-tight text-heading sm:text-4xl lg:text-5xl" style={{ animationDelay: "150ms" }}>
          {NEWS.heroLead} <span className="news-gradient-text">{NEWS.heroHighlight}</span>
        </h1>
        <p className="news-rise mx-auto mt-3 max-w-xl text-[15px] leading-7 text-body sm:text-base" style={{ animationDelay: "220ms" }}>
          {NEWS.heroShort}
        </p>

        <div className="news-rise mt-6 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "290ms" }}>
          {lead && (
            <Link href={newsUrl(lead)} className="news-shine group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5">
              <Newspaper className="h-4 w-4" /> Read the top story
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          )}
          <Link href="/blog" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-heading shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-primary">
            <BookOpen className="h-4 w-4 text-primary" /> Guides
          </Link>
        </div>
        <p className="news-rise mt-4 text-xs font-medium text-muted" style={{ animationDelay: "360ms" }}>
          {count} {count === 1 ? "story" : "stories"} · every one sourced
        </p>
      </div>
    </section>
  );
}
