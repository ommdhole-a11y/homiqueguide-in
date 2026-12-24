"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Search, ArrowRight, BadgeCheck, Mic } from "lucide-react";
import { CityButton, useCity } from "@/components/city/CityProvider";
import { dealHref } from "@/lib/deals";
import { assetUrl, imageSrcSet, imageSmall } from "@/lib/api";
import { cn } from "@/lib/utils";

const SLIDE_MS = 5000;
const DEAL_OF = { buy: "buy", rent: "rent", "new-launch": "projects", commercial: "commercial", plots: "plots", projects: "projects" };
const PURPOSE = { buy: "sale", rent: "rent", projects: "project" };

export const TABS = [
  {
    key: "buy",
    label: "Buy",
    heading: "Find a home and",
    highlight: "know what to check",
    sub: "Homes to buy or rent, with free tools for papers, price and loan",
    placeholder: 'Search "2 BHK in Baner, Pune"',
    types: ["All Residential", "Apartment", "Villa", "House"],
  },
  {
    key: "rent",
    label: "Rent",
    heading: "Rent a home",
    highlight: "near your work",
    sub: "See who each home is for, the monthly rent and the deposit",
    placeholder: 'Search "Flats for rent in Powai"',
    types: ["All Residential", "Apartment", "Villa", "House"],
  },
  {
    key: "new-launch",
    label: "New Launch",
    dot: true,
    heading: "New launches and",
    highlight: "upcoming projects",
    sub: "Look up the RERA number and possession date before you book",
    placeholder: 'Search "New launch in Whitefield"',
    types: ["All Residential", "Apartment", "Villa"],
  },
  {
    key: "commercial",
    label: "Commercial",
    heading: "The right space for",
    highlight: "your business",
    sub: "Offices, shops and showrooms to buy or lease",
    placeholder: 'Search "Office space in Gurugram"',
    types: ["Commercial"],
  },
  {
    key: "plots",
    label: "Plots/Land",
    heading: "Plots and land",
    highlight: "near you",
    sub: "Residential and farm plots with their approvals shown",
    placeholder: 'Search "NA plots near Nagpur"',
    types: ["Land"],
  },
  {
    key: "projects",
    label: "Projects",
    heading: "Compare",
    highlight: "top projects",
    sub: "Floor plans, possession dates and prices in one place",
    placeholder: 'Search "Projects by builder or locality"',
    types: ["All Residential", "Apartment", "Villa"],
  },
  {
    key: "post-property",
    label: "Post Property",
    badge: "FREE",
    heading: "Sell or rent out",
    highlight: "for free",
    sub: "List by form or by voice. We review it, then it goes live",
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
              className="absolute inset-0 h-full w-full animate-[kenburns_12s_ease-out_both] object-cover opacity-80 blur-2xl"
            />
          </picture>
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={imageSrcSet(mobileUrl) || assetUrl(mobileUrl)}
              sizes="100vw"
            />
            
            <img
              src={assetUrl(desktopUrl)}
              srcSet={imageSrcSet(desktopUrl)}
              sizes="100vw"
              alt={slide.title || ""}
              {...common}
              className="absolute inset-0 h-full w-full object-contain"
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

  // A typed line goes to smart search with the chosen tab and city filled in;
  // an empty box opens the page for that tab and city.
  const { city } = useCity();
  const submit = (e) => {
    e.preventDefault();
    const deal = DEAL_OF[tab];
    const kind = type && !type.startsWith("All") && active.types.length > 1 ? type : "";
    const words = query.trim();
    if (!words && !kind) return router.push(dealHref(deal, city?.slug));
    const line = [kind && !new RegExp(kind, "i").test(words) ? kind : "", words, !words && city ? `in ${city.name}` : ""].filter(Boolean).join(" ");
    const params = new URLSearchParams({ q: line });
    if (PURPOSE[deal]) params.set("purpose", PURPOSE[deal]);
    if (deal === "commercial") params.set("category", "commercial");
    if (deal === "plots") params.set("category", "land");
    return router.push(`/search?${params}`);
  };

  // Heading = lead words + a highlighted phrase. Tab headings define both;
  // for an admin banner title the last two words (or last word) are used.
  let lead;
  let highlight;
  if (slide.title) {
    const w = slide.title.trim().split(/\s+/);
    const n = w.length >= 4 ? 2 : w.length === 3 ? 1 : 0;
    lead = w.slice(0, w.length - n).join(" ");
    highlight = w.slice(w.length - n).join(" ");
  } else {
    lead = active.heading;
    highlight = active.highlight;
  }
  const sub = slide.title ? slide.subtitle : active.sub;
  const headKey = `h-${tab}-${slide.id}`;
  const leadWords = lead.split(" ");

  // Words animate in one by one. Spaces sit between the word boxes (not inside
  // them) so every line stays exactly centred.
  const allWords = [...leadWords, ...(highlight ? highlight.split(" ") : [])].filter(Boolean);
  const Heading = ({ className }) => (
    <h1 key={headKey} className={className}>
      {allWords.map((w, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span
            className="inline-block animate-[wordIn_.55s_cubic-bezier(.2,.7,.2,1)_both]"
            style={{ animationDelay: `${100 + i * 70}ms` }}
          >
            {w}
          </span>
        </span>
      ))}
    </h1>
  );

  return (
    <section className="relative bg-slate-50 pb-6 md:pb-24">
      {/* Banner: the box has the image's own shape (4:3 phones, 1920:700
          desktop), so the picture fills it edge to edge with no gap. */}
      <div
        className="group/hero relative w-full overflow-hidden bg-slate-950"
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
        <div className="pb-[75%] md:pb-[36.4583%]" />
        {slides.map((s, i) => (
          <Slide
            key={keyOf(s)}
            slide={s}
            visible={i === current}
            priority={i === 0 && tab === "buy"}
            load={i === current || i === (current + 1) % slides.length || seen.has(keyOf(s))}
          />
        ))}

        {/* Black-to-purple shade behind the heading so white text is always
            readable; it fades out before the middle of the picture. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[72%] bg-gradient-to-b from-black/80 via-brand-deep/50 to-transparent md:h-[62%] md:from-black/70" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[55%] w-[90%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(102,51,236,0.35),transparent)] blur-2xl" />

        <div className="pointer-events-none absolute inset-x-0 top-[5%] flex justify-center px-4 md:top-[8%] md:px-6">
          <div key={`c-${headKey}`} className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <span className="mb-2 inline-flex animate-[fadeUp_.5s_ease-out_both] items-center gap-1.5 rounded-full bg-brand-purple/90 px-2.5 py-1 text-[10px] font-semibold text-white shadow-lg shadow-primary/30 ring-1 ring-white/20 backdrop-blur sm:mb-3 sm:px-3 sm:text-xs">
              <BadgeCheck className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> Every listing reviewed · Free to post · Your number is not sold
            </span>
            <Heading className="mx-auto w-full text-balance text-center text-[24px] font-extrabold leading-[1.2] tracking-tight text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.55)] sm:text-4xl sm:leading-[1.12] md:text-[44px] lg:text-[54px]" />
            {sub && (
              <p className="mx-auto mt-1.5 line-clamp-2 max-w-xl animate-[fadeUp_.6s_.45s_ease-out_both] text-balance text-xs text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.7)] sm:mt-3 sm:text-base lg:text-lg">
                {sub}
              </p>
            )}
            {slide.linkUrl && (
              <Link
                href={slide.linkUrl}
                className="pointer-events-auto mt-3 inline-flex animate-[fadeUp_.6s_.6s_ease-out_both] items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-purple to-brand-indigo px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-primary/40 ring-1 ring-white/20 transition hover:scale-[1.04] sm:mt-4 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                {slide.linkLabel || "Explore now"} <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-primary opacity-0 shadow-lg backdrop-blur transition group-hover/hero:opacity-100 hover:bg-white md:flex"
              aria-label="Previous banner"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-primary opacity-0 shadow-lg backdrop-blur transition group-hover/hero:opacity-100 hover:bg-white md:flex"
              aria-label="Next banner"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            {/* Dots: the active one fills up over the 5 second slide time */}
            <div className="absolute inset-x-0 bottom-9 flex justify-center md:bottom-12">
              <div className="flex gap-1.5 rounded-full bg-slate-950/35 px-2 py-1.5 backdrop-blur">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={cn(
                      "relative h-1.5 overflow-hidden rounded-full transition-all duration-300",
                      i === current ? "w-8 bg-white/35" : "w-1.5 bg-white/60 hover:bg-white"
                    )}
                    aria-label={`Show banner ${i + 1}`}
                  >
                    {i === current && (
                      <span
                        key={`${headKey}-p`}
                        className="absolute inset-y-0 left-0 bg-white"
                        style={{
                          animation: `progress ${SLIDE_MS}ms linear both`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                      />
                    )}
                  </button>
                ))}
              </div>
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
                  <span className="rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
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
                <p className="font-semibold text-heading">List your property in a few minutes</p>
                <p className="mt-0.5 text-sm text-muted">Free listing · Reviewed before it goes live · Enquiries on call and WhatsApp</p>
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
                <CityButton className="hidden shrink-0 sm:inline-flex" />
              </label>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-white transition hover:bg-primary-hover sm:rounded-l-none"
              >
                <Search className="h-4 w-4 sm:hidden" /> Search
              </button>
            </form>
          )}
          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/80 px-4 py-2.5 text-sm sm:flex-row sm:items-center sm:justify-between">
            <Link href="/search" className="inline-flex min-h-9 items-center gap-1.5 font-semibold text-primary hover:underline"><Mic className="h-4 w-4 shrink-0" /> Describe your home in one line or by voice</Link>
            <Link href="/post-property" className="inline-flex min-h-9 items-center gap-1.5 text-body hover:text-primary">Are you a property owner? <span className="font-bold text-primary underline underline-offset-2">Sell / Rent for FREE</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
