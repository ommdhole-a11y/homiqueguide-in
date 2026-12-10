"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Search, MapPin, ArrowRight, BadgeCheck } from "lucide-react";
import { assetUrl, imageSrcSet, imageSmall } from "@/lib/api";
import { cn } from "@/lib/utils";

const SLIDE_MS = 5000;

export const TABS = [
  {
    key: "buy",
    label: "Buy",
    heading: "Find a home you'll love",
    sub: "Verified flats, villas and houses across India's top cities",
    placeholder: 'Search "2 BHK in Baner, Pune"',
    types: ["All Residential", "Apartment", "Villa", "House"],
  },
  {
    key: "rent",
    label: "Rent",
    heading: "Rent without the runaround",
    sub: "Ready-to-move rentals with honest prices and real photos",
    placeholder: 'Search "Flats for rent in Powai"',
    types: ["All Residential", "Apartment", "Villa", "House"],
  },
  {
    key: "new-launch",
    label: "New Launch",
    dot: true,
    heading: "Book early, pay launch prices",
    sub: "Freshly launched, RERA-registered projects from trusted builders",
    placeholder: 'Search "New launch in Whitefield"',
    types: ["All Residential", "Apartment", "Villa"],
  },
  {
    key: "commercial",
    label: "Commercial",
    heading: "Spaces that grow your business",
    sub: "Offices, shops and showrooms to buy or lease",
    placeholder: 'Search "Office space in Gurugram"',
    types: ["Commercial"],
  },
  {
    key: "plots",
    label: "Plots/Land",
    heading: "Plots to build your dream on",
    sub: "Residential and agricultural land with clear titles",
    placeholder: 'Search "NA plots near Nagpur"',
    types: ["Land"],
  },
  {
    key: "projects",
    label: "Projects",
    heading: "Explore projects, compare builders",
    sub: "Floor plans, possession dates and prices in one place",
    placeholder: 'Search "Projects by builder or locality"',
    types: ["All Residential", "Apartment", "Villa"],
  },
  {
    key: "post-property",
    label: "Post Property",
    badge: "FREE",
    heading: "Sell or rent out faster",
    sub: "List your property for free and reach genuine buyers and tenants",
  },
];

// Built-in illustrations, used until banners are added in the admin panel.
const FALLBACK = {
  hero: ["hero-1", "hero-2", "hero-3"],
  buy: null,
  rent: ["rent"],
  "new-launch": ["new-launch"],
  commercial: ["commercial"],
  plots: ["plots"],
  projects: ["projects"],
  "post-property": ["post-property"],
};
const fallbackSlides = (names) =>
  names.map((n) => ({
    id: `fallback-${n}`,
    imageUrl: `/banners/${n}.svg`,
    mobileImageUrl: `/banners/${n}-m.svg`,
  }));

function slidesFor(tabKey, banners) {
  if (banners[tabKey]?.length) return banners[tabKey];
  if (FALLBACK[tabKey] && !banners.hero?.length) return fallbackSlides(FALLBACK[tabKey]);
  if (banners.hero?.length) return banners.hero;
  return fallbackSlides(FALLBACK.hero);
}

// One slide: the image is always shown whole (object-contain) on top of a
// blurred, cover-sized copy of itself, so nothing is cropped on any screen.
// Images load only for the slide on screen and the next one, at the smallest
// WebP size that fits the screen; the blurred backdrop always uses the tiny copy.
function Slide({ slide, visible, priority, load }) {
  const desktopUrl = slide.imageUrl;
  const mobileUrl = slide.mobileImageUrl || slide.imageUrl;
  const common = {
    decoding: "async",
    draggable: false,
    loading: priority ? "eager" : "lazy",
    fetchPriority: priority ? "high" : "low",
  };
  return (
    <div
      className={cn(
        "absolute inset-0 transition-opacity duration-700 ease-out",
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      )}
      aria-hidden={!visible}
    >
      {load && (
        <>
          <picture>
            <source media="(max-width: 767px)" srcSet={imageSmall(mobileUrl)} />
            <img
              src={imageSmall(desktopUrl)}
              alt=""
              {...common}
              fetchPriority="low"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-2xl"
            />
          </picture>
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={imageSrcSet(mobileUrl) || assetUrl(mobileUrl)}
              sizes="100vw"
            />
            {/* Bottom strip is left for the search card that overlaps the banner. */}
            <img
              src={assetUrl(desktopUrl)}
              srcSet={imageSrcSet(desktopUrl)}
              sizes="100vw"
              alt={slide.title || ""}
              {...common}
              className="absolute inset-x-0 top-0 h-[calc(100%-1.75rem)] w-full object-contain md:h-[calc(100%-2.75rem)]"
            />
          </picture>
        </>
      )}
    </div>
  );
}

export default function HeroSearch({ banners = {} }) {
  const router = useRouter();
  const [tab, setTab] = useState("buy");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All Residential");
  const touchX = useRef(null);
  const tabsRef = useRef(null);

  const active = TABS.find((t) => t.key === tab);
  const slides = useMemo(() => slidesFor(tab, banners), [tab, banners]);
  const current = index % slides.length;
  const slide = slides[current];

  // Remember which slides have been shown so their images stay mounted for
  // the cross-fade; everything else waits until it is about to appear.
  const [seen, setSeen] = useState(() => new Set());
  const keyOf = (s) => `${tab}-${s.id}`;
  useEffect(() => {
    const k = `${tab}-${slides[current].id}`;
    setSeen((prev) => (prev.has(k) ? prev : new Set(prev).add(k)));
  }, [tab, current, slides]);

  const go = useCallback((dir) => setIndex((i) => (i + dir + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || slides.length < 2) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => go(1), SLIDE_MS);
    return () => clearInterval(id);
  }, [paused, slides.length, go, tab]);

  const chooseTab = (key, el) => {
    setTab(key);
    setIndex(0);
    const t = TABS.find((x) => x.key === key);
    if (t.types && !t.types.includes(type)) setType(t.types[0]);
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ tab });
    if (query.trim()) params.set("q", query.trim());
    if (type && !type.startsWith("All")) params.set("type", type);
    router.push(`/properties?${params.toString()}`);
  };

  const heading = slide.title || active.heading;
  const sub = slide.title ? slide.subtitle : active.sub;

  return (
    <section className="relative bg-slate-50 pb-6 md:pb-24">
      {/* Banner area: 4:3 on phones, 1920:700 on larger screens */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 md:aspect-[1920/700] md:max-h-[640px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        aria-roledescription="carousel"
        aria-label="Featured banners"
      >
        {slides.map((s, i) => (
          <Slide
            key={keyOf(s)}
            slide={s}
            visible={i === current}
            priority={i === 0 && tab === "buy"}
            load={i === current || i === (current + 1) % slides.length || seen.has(keyOf(s))}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/20 to-slate-950/55" />

        <div className="absolute inset-x-0 top-0 flex h-full flex-col items-center justify-center px-5 pb-10 text-center md:pb-16">
          <span className="mb-3 hidden items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/25 backdrop-blur sm:inline-flex">
            <BadgeCheck className="h-3.5 w-3.5" /> Verified listings · RERA guidance · Zero spam
          </span>
          <h1
            key={`h-${tab}-${slide.id}`}
            className="max-w-3xl animate-[fadeUp_.6s_ease-out] text-balance font-display text-2xl font-semibold leading-tight text-white drop-shadow-sm sm:text-4xl lg:text-5xl"
          >
            {heading}
          </h1>
          {sub && (
            <p className="mt-2 max-w-xl text-balance text-sm text-white/90 sm:mt-3 sm:text-lg">{sub}</p>
          )}
          {slide.linkUrl && (
            <Link
              href={slide.linkUrl}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-heading shadow-lg transition hover:bg-primary hover:text-white"
            >
              {slide.linkLabel || "Explore now"} <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-heading shadow-lg transition hover:bg-white md:flex"
              aria-label="Previous banner"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-heading shadow-lg transition hover:bg-white md:flex"
              aria-label="Next banner"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="absolute inset-x-0 bottom-8 flex justify-center gap-1.5 md:bottom-14">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index % slides.length ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                  )}
                  aria-label={`Show banner ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Search card: overlaps the banner on desktop, sits under it on phones */}
      <div className="relative z-10 mx-auto -mt-6 max-w-5xl px-3 sm:px-6 md:absolute md:inset-x-0 md:bottom-0 md:mt-0">
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-12px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5">
          <div
            ref={tabsRef}
            role="tablist"
            className="flex snap-x gap-1 overflow-x-auto border-b border-slate-100 px-2 [scrollbar-width:none] sm:px-4 [&::-webkit-scrollbar]:hidden"
          >
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                onClick={(e) => chooseTab(t.key, e.currentTarget)}
                className={cn(
                  "relative flex shrink-0 snap-start items-center gap-1.5 whitespace-nowrap px-3 py-3.5 text-sm font-medium transition-colors sm:px-4 sm:text-[15px]",
                  tab === t.key ? "text-primary" : "text-body hover:text-heading",
                  t.key === "post-property" && "sm:ml-auto"
                )}
              >
                {t.label}
                {t.dot && <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />}
                {t.badge && (
                  <span className="rounded bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                    {t.badge}
                  </span>
                )}
                <span
                  className={cn(
                    "absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary transition-transform",
                    tab === t.key ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </button>
            ))}
          </div>

          {tab === "post-property" ? (
            <div className="flex flex-col items-start gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <p className="font-semibold text-heading">List your property in under 2 minutes</p>
                <p className="mt-0.5 text-sm text-muted">Free listing · Verified buyers & tenants · No brokerage</p>
              </div>
              <Link
                href="/post-property"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover sm:w-auto"
              >
                Post property free <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:gap-0 sm:p-4">
              {active.types.length > 1 && (
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="h-12 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-heading focus:border-primary focus:outline-none sm:w-44 sm:rounded-r-none sm:border-r-0"
                  aria-label="Property type"
                >
                  {active.types.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              )}
              <label
                className={cn(
                  "flex h-12 min-h-12 w-full shrink-0 items-center gap-2 rounded-xl sm:w-auto sm:flex-1 border border-slate-200 px-3 focus-within:border-primary",
                  active.types.length > 1 && "sm:rounded-none"
                )}
              >
                <Search className="h-5 w-5 shrink-0 text-muted" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={active.placeholder}
                  className="h-full w-full bg-transparent text-sm text-heading placeholder:text-muted focus:outline-none sm:text-[15px]"
                  aria-label="Search locality, project or builder"
                />
                <MapPin className="hidden h-5 w-5 shrink-0 text-primary/70 sm:block" />
              </label>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-white transition hover:bg-primary-hover sm:rounded-l-none"
              >
                <Search className="h-4 w-4 sm:hidden" /> Search
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
