"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Layers, Newspaper } from "lucide-react";
import { NEWS_CATEGORIES, newsUrl, readMins } from "@/lib/news";
import { BreakingBadge, CategoryBadge, LeadStory, NewsCover, TopStories, styleOf } from "@/components/news/NewsParts";

// Category bar (sticks under the site header), lead story with top stories,
// then a dated timeline of every story. Dates ("2 days ago") are worked out
// on the server and passed in, so they match between server and browser.
export default function NewsExplorer({ lead, stories, sidebar }) {
  const [active, setActive] = useState("all");
  const [top, setTop] = useState(64);
  const anchor = useRef(null);

  useEffect(() => {
    const header = document.querySelector("header");
    const measure = () => setTop(header ? header.getBoundingClientRect().height : 64);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const all = lead ? [lead, ...stories] : stories;
  const tabs = [
    { slug: "all", name: "All news", icon: Layers, count: all.length },
    ...NEWS_CATEGORIES.map((c) => ({ ...c, icon: styleOf(c.slug).icon, count: all.filter((n) => n.category === c.slug).length })).filter((c) => c.count),
  ];
  const current = NEWS_CATEGORIES.find((c) => c.slug === active);
  const byDate = [...all].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const stream = active === "all" ? byDate : byDate.filter((n) => n.category === active);
  const topList = stories.slice(0, 5);

  const choose = (slug) => {
    setActive(slug);
    const y = anchor.current ? anchor.current.getBoundingClientRect().top + window.scrollY - top - 8 : 0;
    if (window.scrollY > y) window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div ref={anchor}>
      <div className="sticky z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md" style={{ top }}>
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-6 lg:px-8" role="tablist" aria-label="News topics">
          {tabs.map((t) => {
            const Icon = t.icon;
            const on = active === t.slug;
            return (
              <button
                key={t.slug}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => choose(t.slug)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${on ? "bg-heading text-white shadow-lg shadow-slate-900/20" : "bg-slate-100 text-body hover:bg-primary-light hover:text-primary"}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {t.short || t.name}
                <span className={`rounded-full px-1.5 text-[11px] ${on ? "bg-white/20" : "bg-white text-muted"}`}>{t.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {active === "all" && lead && (
          <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-[1.55fr_1fr]">
            <LeadStory story={lead} />
            <TopStories stories={topList} />
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section aria-labelledby="news-stream">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary">{current ? "Topic" : "Timeline"}</p>
                <h2 id="news-stream" className="font-[family-name:var(--font-fraunces)] text-3xl font-bold text-heading">
                  {current ? current.name : "Latest news"}
                </h2>
                {current && <p className="mt-1 text-sm text-body">{current.blurb}</p>}
              </div>
              {active !== "all" && (
                <button type="button" onClick={() => choose("all")} className="hidden shrink-0 text-sm font-bold text-primary hover:underline sm:inline">
                  Show all news
                </button>
              )}
            </div>

            {stream.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-muted">
                <Newspaper className="mx-auto mb-2 h-6 w-6" /> No stories here yet. Check back soon.
              </p>
            ) : (
              <ol className="relative space-y-6 border-l-2 border-slate-200 pl-6 sm:pl-8" key={active}>
                {stream.map((n, i) => (
                  <li key={n.slug} className="news-rise relative" style={{ animationDelay: `${Math.min(i, 6) * 70}ms` }}>
                    <span
                      className={`absolute -left-[33px] top-6 h-4 w-4 rounded-full border-[3px] border-white sm:-left-[41px] ${i === 0 ? "news-timeline-dot bg-red-500" : styleOf(n.category).dot}`}
                      aria-hidden="true"
                    />
                    <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <time dateTime={n.date}>{n.ago}</time>
                    </p>
                    <Link href={newsUrl(n)} className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 sm:grid-cols-[240px_1fr] sm:items-center">
                      <NewsCover story={n} className="hidden aspect-video sm:m-3 sm:block sm:rounded-xl" />
                      <div className="flex flex-col gap-2.5 p-5">
                        <div className="flex flex-wrap items-center gap-2">
                          <CategoryBadge slug={n.category} />
                          {n.breaking && <BreakingBadge />}
                        </div>
                        <h3 className="text-lg font-bold leading-snug text-heading transition group-hover:text-primary">{n.title}</h3>
                        <p className="line-clamp-2 text-sm leading-6 text-body">{n.excerpt}</p>
                        <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-muted">
                          <span>{readMins(n.words)} min read</span>
                          {n.sourceName && <span className="truncate">Source: {n.sourceName.split(",")[0]}</span>}
                          <span className="ml-auto inline-flex items-center gap-1 font-bold text-primary">
                            Read <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                          </span>
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <aside className="lg:sticky lg:self-start" style={{ top: top + 72 }}>
            {sidebar}
          </aside>
        </div>
      </div>
    </div>
  );
}
