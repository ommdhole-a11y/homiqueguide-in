import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Calculator,
  CalendarDays,
  Clock,
  Construction,
  KeyRound,
  Landmark,
  LineChart,
  Minus,
  Percent,
  Radio,
  Scale,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";
import { NEWS, agoLabel, formatNewsDate, newsCategory, newsImage, newsUrl, readMins } from "@/lib/news";

// Look of each news category: icon, cover gradient and badge colours.
export const CATEGORY_STYLE = {
  market: { icon: LineChart, cover: "from-emerald-500 via-teal-600 to-cyan-700", badge: "bg-emerald-50 text-emerald-700 ring-emerald-200", dot: "bg-emerald-500" },
  rates: { icon: Percent, cover: "from-violet-600 via-indigo-600 to-blue-700", badge: "bg-violet-50 text-violet-700 ring-violet-200", dot: "bg-violet-500" },
  policy: { icon: Scale, cover: "from-amber-500 via-orange-500 to-rose-600", badge: "bg-amber-50 text-amber-800 ring-amber-200", dot: "bg-amber-500" },
  rentals: { icon: KeyRound, cover: "from-sky-500 via-cyan-600 to-indigo-600", badge: "bg-sky-50 text-sky-700 ring-sky-200", dot: "bg-sky-500" },
  development: { icon: Construction, cover: "from-rose-500 via-fuchsia-600 to-purple-700", badge: "bg-rose-50 text-rose-700 ring-rose-200", dot: "bg-rose-500" },
};
export const styleOf = (slug) => CATEGORY_STYLE[slug] || CATEGORY_STYLE.market;

const SNAPSHOT_ICONS = { Activity, BadgeCheck, Building2, CalendarDays, Landmark, Percent, TrendingDown, TrendingUp };

export function CategoryBadge({ slug, className = "" }) {
  const s = styleOf(slug);
  const Icon = s.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ring-1 ${s.badge} ${className}`}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {newsCategory(slug).short}
    </span>
  );
}

export function BreakingBadge({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm shadow-red-600/30 ${className}`}>
      <span className="news-live text-white" aria-hidden="true" />
      Breaking
    </span>
  );
}

// A photo if the story has one, otherwise a designed cover for its category.
export function NewsCover({ story, size = "md", className = "" }) {
  const s = styleOf(story.category);
  const Icon = s.icon;
  const img = newsImage(story.coverUrl);
  if (img) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt={story.coverAlt || story.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading={size === "lg" ? "eager" : "lazy"} />
      </div>
    );
  }
  const big = size === "lg";
  return (
    <div className={`news-shine relative overflow-hidden bg-gradient-to-br ${s.cover} ${className}`} aria-hidden="true">
      <div className="news-cover-pattern absolute inset-0" />
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`news-cover-ring absolute rounded-full border-2 border-white/40 ${big ? "h-40 w-40" : "h-24 w-24"}`} />
        <span className={`news-cover-ring absolute rounded-full border-2 border-white/30 ${big ? "h-40 w-40" : "h-24 w-24"}`} style={{ animationDelay: "2.5s" }} />
        <span className={`news-cover-icon relative flex items-center justify-center rounded-3xl bg-white/15 shadow-2xl ring-1 ring-white/30 backdrop-blur ${big ? "h-24 w-24" : "h-16 w-16"}`}>
          <Icon className={`${big ? "h-12 w-12" : "h-8 w-8"} text-white`} strokeWidth={1.8} />
        </span>
      </div>
      <span className="absolute bottom-3 left-3 rounded-full bg-black/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90 backdrop-blur">
        {newsCategory(story.category).name}
      </span>
    </div>
  );
}

export function StoryMeta({ story, light = false }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium ${light ? "text-white/70" : "text-muted"}`}>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        <time dateTime={story.date}>{story.ago || agoLabel(story.date)}</time>
      </span>
      <span aria-hidden="true">·</span>
      <span>{readMins(story.words)} min read</span>
      {story.sourceName && (
        <>
          <span aria-hidden="true">·</span>
          <span className="inline-flex max-w-[16rem] items-center gap-1 truncate">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{story.sourceName.split(",")[0]}</span>
          </span>
        </>
      )}
    </div>
  );
}

export function LeadStory({ story }) {
  return (
    <Link href={newsUrl(story)} className="news-rise group grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-2xl lg:grid-cols-[1.15fr_1fr]">
      <NewsCover story={story} size="lg" className="aspect-[16/10] lg:aspect-auto lg:min-h-[340px]" />
      <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-heading px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
            <Zap className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" /> Lead story
          </span>
          {story.breaking && <BreakingBadge />}
          <CategoryBadge slug={story.category} />
        </div>
        <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold leading-tight text-heading transition group-hover:text-primary sm:text-[2rem]">{story.title}</h2>
        <p className="text-[15px] leading-7 text-body">{story.excerpt}</p>
        <StoryMeta story={story} />
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
          Read the full story <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

// Numbered list beside the lead story.
export function TopStories({ stories }) {
  if (!stories.length) return null;
  return (
    <div className="news-rise rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6" style={{ animationDelay: "120ms" }}>
      <p className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-heading">
        <span className="news-live text-red-500" aria-hidden="true" /> Top stories
      </p>
      <ol className="divide-y divide-slate-100">
        {stories.map((n, i) => (
          <li key={n.slug}>
            <Link href={newsUrl(n)} className="group flex gap-4 py-4 first:pt-0 last:pb-0">
              <span className="bg-gradient-to-b from-primary to-secondary bg-clip-text font-[family-name:var(--font-fraunces)] text-3xl font-bold leading-none text-transparent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="mb-1 flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${styleOf(n.category).dot}`} aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted">{newsCategory(n.category).short}</span>
                  {n.breaking && <span className="text-[11px] font-extrabold uppercase tracking-wider text-red-600">Breaking</span>}
                </span>
                <span className="block text-[15px] font-bold leading-snug text-heading transition group-hover:text-primary">{n.title}</span>
                <span className="mt-1 block text-xs text-muted">{n.ago || agoLabel(n.date)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function NewsCard({ story }) {
  return (
    <Link href={newsUrl(story)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
      <NewsCover story={story} className="aspect-[16/9]" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge slug={story.category} />
          {story.breaking && <BreakingBadge />}
        </div>
        <h3 className="text-lg font-bold leading-snug text-heading transition group-hover:text-primary">{story.title}</h3>
        <p className="line-clamp-2 text-sm leading-6 text-body">{story.excerpt}</p>
        <div className="mt-auto pt-1">
          <StoryMeta story={story} />
        </div>
      </div>
    </Link>
  );
}

// The headline figures card in the hero.
export function SnapshotCard() {
  return (
    <div className="news-glow rounded-3xl">
      <div className="rounded-3xl bg-[#0d1330]/90 p-5 backdrop-blur-xl sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-white">
            <Activity className="h-4 w-4 text-emerald-400" aria-hidden="true" /> Market snapshot
          </p>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/70">{NEWS.country}</span>
        </div>
        <ul className="space-y-3">
          {NEWS.snapshot.map((row, i) => {
            const Icon = SNAPSHOT_ICONS[row.icon] || Activity;
            const Trend = row.trend === "up" ? TrendingUp : row.trend === "down" ? TrendingDown : Minus;
            const tone = row.trend === "up" ? "text-emerald-300 bg-emerald-400/10" : row.trend === "down" ? "text-rose-300 bg-rose-400/10" : "text-slate-300 bg-white/10";
            return (
              <li key={row.label} className="news-rise flex items-center gap-3 rounded-2xl bg-white/[0.04] p-3 ring-1 ring-white/10" style={{ animationDelay: `${300 + i * 120}ms` }}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/40 to-blue-500/30 text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs text-white/60">{row.label}</span>
                  <span className="block text-lg font-extrabold leading-tight text-white">{row.value}</span>
                </span>
                <span className="text-right">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${tone}`}>
                    <Trend className="h-3 w-3" aria-hidden="true" /> {row.change}
                  </span>
                  <span className="mt-1 block text-[10px] text-white/45">{row.note}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-[11px] leading-5 text-white/45">Latest published figures from the named sources.</p>
      </div>
    </div>
  );
}

// Sidebar blocks: background reading, tools and how stories are reported.
export function NewsSidebar({ latest = [] }) {
  return (
    <div className="space-y-5">
      {latest.length > 0 && (
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-heading">
            <Radio className="h-4 w-4 text-red-500" aria-hidden="true" /> Latest news
          </p>
          <ul className="space-y-3">
            {latest.map((n) => (
              <li key={n.slug}>
                <Link href={newsUrl(n)} className="group flex gap-3">
                  <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${styleOf(n.category).dot}`} aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold leading-snug text-heading group-hover:text-primary">{n.title}</span>
                    <span className="text-xs text-muted">{n.ago || agoLabel(n.date)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="rounded-3xl bg-gradient-to-br from-primary to-secondary p-5 text-white shadow-lg shadow-primary/20">
        <p className="mb-1 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em]">
          <BookOpen className="h-4 w-4" aria-hidden="true" /> Explainers from our blog
        </p>
        <p className="mb-3 text-sm text-white/80">News tells you what changed. These guides explain what to do about it.</p>
        <ul className="space-y-1">
          {NEWS.explainers.map((e) => (
            <li key={e.href}>
              <Link href={e.href} className="group flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-white/15">
                {e.title}
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/blog" className="mt-3 inline-flex items-center gap-1 px-3 text-sm font-bold underline-offset-4 hover:underline">
          All guides <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-5">
        <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-heading">
          <Calculator className="h-4 w-4 text-primary" aria-hidden="true" /> Run your numbers
        </p>
        <ul className="space-y-1">
          {NEWS.tools.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-heading transition hover:bg-primary-light hover:text-primary">
                {t.title} <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-5">
        <p className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-heading">
          <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" /> How we report
        </p>
        <p className="text-sm leading-6 text-body">
          Every story names its source, such as a central bank, government department or research report, and links to it. Spotted an error? Email{" "}
          <a href={`mailto:${NEWS.email}`} className="font-semibold text-primary underline">{NEWS.email}</a>.
        </p>
      </div>
    </div>
  );
}

export const longDate = (d) => formatNewsDate(d, true);
