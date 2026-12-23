import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, Clock, Construction, KeyRound, LineChart, Percent, Radio, Scale, ShieldCheck, Zap } from "lucide-react";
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

// A photo if the story has one, otherwise an illustration for its category.
export function NewsCover({ story, size = "md", mini = false, className = "" }) {
  const s = styleOf(story.category);
  const Icon = s.icon;
  const photo = newsImage(story.coverUrl);
  const src = photo || `/news/${CATEGORY_STYLE[story.category] ? story.category : "market"}.svg`;
  return (
    <div className={`news-shine relative overflow-hidden bg-slate-100 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={photo ? story.coverAlt || story.title : ""}
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:brightness-105"
        loading={size === "lg" ? "eager" : "lazy"}
      />
      {!photo && !mini && (
        <span className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-heading shadow-sm backdrop-blur`}>
          <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          {newsCategory(story.category).name}
        </span>
      )}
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
    <Link href={newsUrl(story)} className="news-rise group grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-2xl">
      <NewsCover story={story} size="lg" className="aspect-video" />
      <div className="flex flex-col gap-3.5 p-6 sm:p-7">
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
    <div className="news-rise flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6" style={{ animationDelay: "120ms" }}>
      <p className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-heading">
        <span className="news-live text-red-500" aria-hidden="true" /> Top stories
      </p>
      <ol className="divide-y divide-slate-100">
        {stories.map((n) => (
          <li key={n.slug}>
            <Link href={newsUrl(n)} className="group flex gap-3.5 py-3.5">
              <NewsCover story={n} mini className="h-[76px] w-[112px] shrink-0 rounded-xl" />
              <span className="min-w-0">
                <span className="mb-1 flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${styleOf(n.category).dot}`} aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted">{newsCategory(n.category).short}</span>
                  {n.breaking && <span className="text-[11px] font-extrabold uppercase tracking-wider text-red-600">Breaking</span>}
                </span>
                <span className="line-clamp-2 text-[15px] font-bold leading-snug text-heading transition group-hover:text-primary">{n.title}</span>
                <span className="mt-1 block text-xs text-muted">{n.ago || agoLabel(n.date)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-auto pt-5">
        <div className="rounded-2xl bg-gradient-to-br from-primary-light to-white p-4 ring-1 ring-primary/10">
          <p className="text-sm font-extrabold text-heading">What does it change for you?</p>
          <p className="mt-0.5 text-xs text-body">Put your own numbers in and see.</p>
          <ul className="mt-3 grid gap-2">{[["Your new EMI", "/calculators/home-loan-emi", Percent], ["How much loan you can get", "/calculators/loan-eligibility", Calculator], ["Rent or buy now", "/calculators/rent-vs-buy", Scale]].map(([t, h, Icon]) => <li key={h}><Link href={h} className="group flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-heading ring-1 ring-slate-100 transition hover:text-primary hover:shadow-md"><Icon className="h-4 w-4 text-primary" /> {t} <ArrowRight className="ml-auto h-4 w-4 text-primary transition group-hover:translate-x-1" /></Link></li>)}</ul>
        </div>
      </div>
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

// Sidebar: picture cards for the latest stories, blog explainers and tools.
function SideHeading({ icon: Icon, children, tone = "text-primary" }) {
  return (
    <p className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-heading">
      <Icon className={`h-4 w-4 ${tone}`} aria-hidden="true" /> {children}
    </p>
  );
}

export function NewsSidebar({ latest = [], explainers = [] }) {
  const [first, ...more] = explainers;
  return (
    <div className="space-y-6">
      {latest.length > 0 && (
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <SideHeading icon={Radio} tone="text-red-500">Latest news</SideHeading>
          <ul className="space-y-3">
            {latest.map((n) => (
              <li key={n.slug}>
                <Link href={newsUrl(n)} className="group flex gap-3 rounded-2xl p-1.5 transition hover:bg-slate-50">
                  <NewsCover story={n} mini className="aspect-video w-28 shrink-0 self-start rounded-xl" />
                  <span className="min-w-0">
                    <span className="line-clamp-2 text-sm font-bold leading-snug text-heading group-hover:text-primary">{n.title}</span>
                    <span className="mt-1 block text-xs text-muted">{n.ago || agoLabel(n.date)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {first && (
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <SideHeading icon={BookOpen}>Explainers from our blog</SideHeading>
          <Link href={first.href} className="group block overflow-hidden rounded-2xl border border-slate-100">
            <div className="news-shine relative aspect-[16/9] overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={first.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">Guide</span>
            </div>
            <div className="p-3">
              <p className="font-bold leading-snug text-heading group-hover:text-primary">{first.title}</p>
              {first.excerpt && <p className="mt-1 line-clamp-2 text-xs leading-5 text-body">{first.excerpt}</p>}
            </div>
          </Link>
          <ul className="mt-3 space-y-2">
            {more.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="group flex items-center gap-3 rounded-2xl p-1.5 transition hover:bg-slate-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.image} alt="" loading="lazy" className="aspect-video w-24 shrink-0 rounded-xl object-cover" />
                  <span className="text-sm font-semibold leading-snug text-heading group-hover:text-primary">{e.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog" className="mt-3 inline-flex items-center gap-1 px-1.5 text-sm font-bold text-primary hover:gap-2">
            All guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="relative aspect-video overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/news/tools.svg" alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="p-4">
          <SideHeading icon={Calculator}>Run your numbers</SideHeading>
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
      </div>

      <div className="flex gap-3 rounded-3xl border border-emerald-200 bg-emerald-50/60 p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="text-sm leading-6 text-body">
          <strong className="block text-heading">How we report</strong>
          Every story names its source and links to it. Spotted an error? Email{" "}
          <a href={`mailto:${NEWS.email}`} className="font-semibold text-primary underline">{NEWS.email}</a>.
        </p>
      </div>
    </div>
  );
}

export const longDate = (d) => formatNewsDate(d, true);

// "From the blog" shelf: recent guides as picture cards (16:9, never cropped).
export function BlogShelf({ posts = [], title = "From the blog", intro = "Step-by-step guides that explain what the news means for you." }) {
  if (!posts.length) return null;
  return (
    <section className="relative overflow-hidden border-t border-slate-200 bg-gradient-to-b from-primary-light/60 to-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="news-blob absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary shadow-sm ring-1 ring-primary/15">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> Guides &amp; explainers
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-3xl font-bold text-heading sm:text-4xl">{title}</h2>
            <p className="mt-1 text-sm text-body sm:text-base">{intro}</p>
          </div>
          <Link href="/blog" className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5">
            View all guides <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((p, i) => (
            <Link
              key={p.href}
              href={p.href}
              className="news-rise group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <div className="news-shine relative aspect-video overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.imageAlt || ""} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-primary shadow-sm">{p.category}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 font-bold leading-snug text-heading transition group-hover:text-primary">{p.title}</h3>
                {p.excerpt && <p className="mt-2 line-clamp-2 text-sm leading-6 text-body">{p.excerpt}</p>}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-primary">
                  Read the guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
