import Link from "next/link";
import { ArrowRight, BookOpen, Building2, ChevronRight, Home, KeyRound, Landmark, LineChart, Newspaper, Percent, Scale } from "lucide-react";
import { NEWS, newsUrl, todayLong } from "@/lib/news";

// Coloured icon tiles floating at the sides of the hero (desktop only).
const FLOATERS = [
  { Icon: Percent, cls: "left-[7%] top-[24%]", r: "-8deg", d: "0s" },
  { Icon: LineChart, cls: "left-[13%] bottom-[20%]", r: "6deg", d: "1.4s" },
  { Icon: Landmark, cls: "left-[3%] top-[58%]", r: "5deg", d: "2.2s" },
  { Icon: KeyRound, cls: "right-[7%] top-[22%]", r: "8deg", d: "0.7s" },
  { Icon: Scale, cls: "right-[13%] bottom-[18%]", r: "-6deg", d: "1.9s" },
  { Icon: Building2, cls: "right-[3%] top-[56%]", r: "-5deg", d: "2.8s" },
];

export default function NewsHero({ count, lead }) {
  return (
    <section className="news-hero relative overflow-hidden text-white" style={NEWS.brand}>
      <div className="news-dots absolute inset-0" aria-hidden="true" />
      <div className="news-blob absolute -left-20 -top-24 h-80 w-80 rounded-full bg-primary/40 blur-3xl" aria-hidden="true" />
      <div className="news-blob absolute -right-16 top-6 h-72 w-72 rounded-full bg-secondary/40 blur-3xl" style={{ animationDelay: "-6s" }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        {FLOATERS.map(({ Icon, cls, r, d }) => (
          <span key={cls} className={`news-float absolute flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white/80 shadow-lg shadow-black/10 ring-1 ring-white/20 backdrop-blur ${cls}`} style={{ "--r": r, animationDelay: d }}>
            <Icon className="h-6 w-6" strokeWidth={1.8} />
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-3xl px-4 pb-10 pt-6 text-center sm:px-6 lg:pb-14 lg:pt-8">
        <nav aria-label="Breadcrumb" className="news-rise mb-5 flex items-center justify-center gap-1.5 text-xs font-medium text-white/70">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-white">
            <Home className="h-3.5 w-3.5" /> Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-white">News &amp; Insights</span>
        </nav>

        <p className="news-rise mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/85 ring-1 ring-white/20 backdrop-blur" style={{ animationDelay: "80ms" }}>
          <span className="news-live text-red-400" aria-hidden="true" />
          <span className="font-extrabold uppercase tracking-[0.18em] text-red-300">Live</span>
          <span className="text-white/30">|</span>
          {todayLong()}
        </p>

        <h1 className="news-rise font-[family-name:var(--font-fraunces)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl" style={{ animationDelay: "150ms" }}>
          {NEWS.heroLead} <span className="news-gradient-text">{NEWS.heroHighlight}</span>
        </h1>
        <p className="news-rise mx-auto mt-3 max-w-xl text-[15px] leading-7 text-white/80 sm:text-base" style={{ animationDelay: "220ms" }}>
          {NEWS.heroShort}
        </p>

        <div className="news-rise mt-6 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "290ms" }}>
          {lead && (
            <Link href={newsUrl(lead)} className="news-shine group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-heading shadow-lg shadow-black/20 transition hover:-translate-y-0.5">
              <Newspaper className="h-4 w-4 text-primary" /> Read the top story
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          )}
          <Link href="/blog" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:bg-white/15">
            <BookOpen className="h-4 w-4" /> Guides
          </Link>
        </div>
        <p className="news-rise mx-auto mt-6 flex max-w-md items-center justify-center gap-3 border-t border-white/15 pt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60" style={{ animationDelay: "360ms" }}>
          <span>{NEWS.country} edition</span>
          <span className="h-1 w-1 rounded-full bg-white/40" />
          <span>{count} {count === 1 ? "story" : "stories"}</span>
          <span className="h-1 w-1 rounded-full bg-white/40" />
          <span>Every one sourced</span>
        </p>
      </div>
    </section>
  );
}
