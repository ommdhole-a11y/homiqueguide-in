"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Building2, ChevronLeft, ChevronRight, MapPin, BedDouble, Ruler, Sparkles, ArrowRight } from "lucide-react";
import Reveal from "@/components/home/Reveal";
import { assetUrl, imageSrcSet, imageSmall } from "@/lib/api";
import { formatCurrency, cn } from "@/lib/utils";

const SLIDE_MS = 5000;
const GRADIENTS = [
  "from-brand-purple to-brand-indigo",
  "from-brand-indigo to-brand-purple",
  "from-brand-purple via-brand-indigo to-brand-blue",
  "from-brand-deep via-brand-indigo to-brand-purple",
];

function priceLabel(price) {
  if (!price) return "Price on request";
  if (price >= 1e7) return `₹${(price / 1e7).toFixed(price % 1e7 ? 2 : 0)} Cr`;
  if (price >= 1e5) return `₹${(price / 1e5).toFixed(price % 1e5 ? 1 : 0)} L`;
  return formatCurrency(price);
}

// Slide added in the admin panel (Banners → Featured Showcase).
function ImageSlide({ slide, visible, load }) {
  return (
    <div
      className={cn(
        "absolute inset-0 transition-opacity duration-700",
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      )}
      aria-hidden={!visible}
    >
      {load && (
        <>
          <img
            src={imageSmall(slide.imageUrl)}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-2xl"
          />
          <img
            src={assetUrl(slide.imageUrl)}
            srcSet={imageSrcSet(slide.imageUrl)}
            sizes="(min-width: 1024px) 860px, 100vw"
            alt={slide.title || "Featured property"}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-contain"
          />
        </>
      )}
      {(slide.title || slide.subtitle || slide.linkUrl) && (
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-brand-deep/35 to-transparent" />
      )}
      {visible && (slide.title || slide.subtitle || slide.linkUrl) && (
        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
          <span className="mb-2 inline-flex animate-[fadeUp_.5s_ease-out_both] items-center gap-1 rounded-full bg-brand-purple/90 px-2.5 py-1 text-[11px] font-semibold">
            <Sparkles className="h-3 w-3" /> Featured
          </span>
          {slide.title && (
            <h3 className="animate-[fadeUp_.6s_.1s_ease-out_both] text-xl font-extrabold leading-tight tracking-tight [text-shadow:0_2px_16px_rgba(0,0,0,0.5)] sm:text-3xl">
              {slide.title}
            </h3>
          )}
          {slide.subtitle && (
            <p className="mt-1 max-w-xl animate-[fadeUp_.6s_.2s_ease-out_both] text-sm text-white/85 sm:text-base">{slide.subtitle}</p>
          )}
          {slide.linkUrl && (
            <Link
              href={slide.linkUrl}
              className="mt-3 inline-flex animate-[fadeUp_.6s_.3s_ease-out_both] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-purple shadow-lg transition hover:bg-brand-purple hover:text-white"
            >
              {slide.linkLabel || "Explore"} <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

// Fallback when no showcase slides exist: featured properties from the API.
function PropertySlide({ p, index }) {
  return (
    <div className={cn("relative h-full overflow-hidden bg-gradient-to-br p-5 text-white sm:p-8", GRADIENTS[index % GRADIENTS.length])}>
      <Building2 className="pointer-events-none absolute -right-6 -top-6 h-48 w-48 text-white/10 sm:h-72 sm:w-72" />
      <div key={p.slug} className="relative flex h-full animate-[fadeUp_.5s_ease-out] flex-col">
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur">
            <Sparkles className="h-3 w-3" /> Featured
          </span>
          <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-medium backdrop-blur">{p.type}</span>
        </div>
        <h3 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">{p.title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-white/85">
          <MapPin className="h-4 w-4" /> {p.location || p.city}
        </p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm text-white/85">
          {p.bedrooms != null && (
            <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4" /> {p.bedrooms} BHK</span>
          )}
          {p.area != null && (
            <span className="flex items-center gap-1.5"><Ruler className="h-4 w-4" /> {p.area} sq.ft</span>
          )}
        </div>
        <div className="mt-auto flex flex-col gap-4 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-white/70">Price</p>
            <p className="text-3xl font-bold">{priceLabel(p.price)}</p>
          </div>
          <div className="flex gap-2">
            <Link href={`/contact-us?property=${encodeURIComponent(p.slug)}`} className="flex-1 rounded-xl bg-white px-4 py-2.5 text-center text-sm font-semibold text-brand-purple transition hover:bg-primary-light sm:flex-none">
              Book site visit
            </Link>
            <Link href={`/properties/${p.slug}`} className="flex-1 rounded-xl bg-white/15 px-4 py-2.5 text-center text-sm font-semibold ring-1 ring-white/40 backdrop-blur transition hover:bg-white/25 sm:flex-none">
              Explore →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LaunchShowcase({ slides = [], properties = [] }) {
  const useImages = slides.length > 0;
  const count = useImages ? slides.length : properties.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(() => new Set([0]));
  const touchX = useRef(null);
  const go = useCallback((d) => setIndex((i) => (i + d + count) % count), [count]);

  useEffect(() => {
    setSeen((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));
  }, [index]);

  useEffect(() => {
    if (paused || count < 2) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => go(1), SLIDE_MS);
    return () => clearInterval(id);
  }, [paused, count, go]);

  if (!count) return null;

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-light via-white to-secondary-light p-4 ring-1 ring-brand-purple/10 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 animate-[floaty_9s_ease-in-out_infinite] rounded-full bg-brand-purple/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 animate-[floaty_11s_ease-in-out_infinite_reverse] rounded-full bg-brand-indigo/10 blur-3xl" />

          <div className="relative mb-6 flex items-center gap-4">
            <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-brand-purple/40 sm:block" />
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
              Featured <span className="bg-gradient-to-r from-brand-purple to-brand-indigo bg-clip-text text-transparent">Showcase</span>
            </h2>
            <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-brand-purple/40 sm:block" />
          </div>

          <div className="relative grid items-center gap-6 lg:grid-cols-[260px_1fr] lg:gap-10">
            <div className="hidden lg:block">
              <div className="mb-4 flex h-16 w-16 animate-[floaty_6s_ease-in-out_infinite] items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-indigo text-white shadow-lg shadow-brand-purple/30">
                <Building2 className="h-8 w-8" />
              </div>
              <p className="text-2xl font-extrabold leading-snug tracking-tight text-heading">
                <span className="text-brand-purple">Handpicked</span> homes and projects
              </p>
              <p className="mt-2 text-sm text-muted">Verified listings and new launches chosen by our team.</p>
              <Link
                href="/properties"
                className="group mt-6 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-purple to-brand-indigo px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand-purple/25 transition hover:shadow-brand-purple/45"
              >
                View all properties <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current == null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
                touchX.current = null;
              }}
            >
              <div
                className={cn(
                  "relative overflow-hidden rounded-2xl bg-slate-900 shadow-[0_25px_60px_-25px_rgba(27,20,102,0.6)]",
                  useImages ? "aspect-[16/10] sm:aspect-[16/9]" : "h-[330px] sm:h-[320px]"
                )}
              >
                {useImages ? (
                  slides.map((s, i) => (
                    <ImageSlide
                      key={s.id}
                      slide={s}
                      visible={i === index}
                      load={i === index || i === (index + 1) % count || seen.has(i)}
                    />
                  ))
                ) : (
                  <div className="absolute inset-0">
                    <PropertySlide p={properties[index]} index={index} />
                  </div>
                )}
              </div>

              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="absolute -left-3 top-[calc(50%-12px)] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-purple shadow-lg transition hover:scale-110 sm:flex"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="absolute -right-3 top-[calc(50%-12px)] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-purple shadow-lg transition hover:scale-110 sm:flex"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="mt-4 flex justify-center gap-1.5">
                    {Array.from({ length: count }).map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setIndex(i)}
                        className={cn(
                          "relative h-1.5 overflow-hidden rounded-full transition-all",
                          i === index ? "w-8 bg-brand-purple/25" : "w-1.5 bg-brand-purple/30 hover:bg-brand-purple/60"
                        )}
                        aria-label={`Show slide ${i + 1}`}
                      >
                        {i === index && (
                          <span
                            key={`p-${index}`}
                            className="absolute inset-y-0 left-0 bg-brand-purple"
                            style={{ animation: `progress ${SLIDE_MS}ms linear both`, animationPlayState: paused ? "paused" : "running" }}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="relative mt-6 text-center lg:hidden">
            <Link href="/properties" className="inline-flex rounded-xl bg-gradient-to-r from-brand-purple to-brand-indigo px-5 py-3 text-sm font-semibold text-white">
              View all properties →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
