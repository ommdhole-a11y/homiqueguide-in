"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Building2, ChevronLeft, ChevronRight, MapPin, BedDouble, Ruler, Sparkles, ArrowRight } from "lucide-react";
import Reveal from "@/components/home/Reveal";
import { assetUrl, imageSrcSet, imageSmall } from "@/lib/api";
import { formatCurrency, cn } from "@/lib/utils";

const SLIDE_MS = 5000;
function priceLabel(price) {
  if (!price) return "Price on request";
  if (price >= 1e7) return `₹${(price / 1e7).toFixed(price % 1e7 ? 2 : 0)} Cr`;
  if (price >= 1e5) return `₹${(price / 1e5).toFixed(price % 1e5 ? 1 : 0)} L`;
  return formatCurrency(price);
}

// The whole picture in a 16:9 frame, never cropped: a blurred copy of it fills
// the space left by pictures of another shape. fill: a slide without text, as
// tall as its neighbours.
function Photo({ src, alt, load, fill, children }) {
  return (
    <div className={cn("relative aspect-video w-full shrink-0 overflow-hidden bg-slate-900", fill && "flex-1")}>
      {load && src && (
        <>
          <img src={imageSmall(src)} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl brightness-90 saturate-150" />
          <img src={assetUrl(src)} srcSet={imageSrcSet(src)} sizes="(min-width: 1024px) 860px, 100vw" alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain" />
        </>
      )}
      {!src && <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-purple to-brand-indigo"><Building2 className="h-20 w-20 text-white/25 sm:h-28 sm:w-28" /></div>}
      {children}
    </div>
  );
}
const Tag = ({ children }) => <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-brand-purple shadow">{children}</span>;
const main = "inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-brand-purple to-brand-indigo px-4 text-sm font-semibold text-white sm:flex-none";
const second = "inline-flex min-h-11 flex-1 items-center justify-center whitespace-nowrap rounded-xl border border-brand-purple/30 px-4 text-sm font-semibold text-brand-purple hover:bg-primary-light sm:flex-none";

// Slide added in the admin panel (Banners → Featured Showcase).
function ImageSlide({ slide, load }) {
  const text = slide.title || slide.subtitle;
  return (
    <>
      <Photo src={slide.imageUrl} alt={slide.title || "Featured property"} load={load} fill={!text && !slide.linkUrl}><div className="absolute left-3 top-3"><Tag><Sparkles className="h-3 w-3" /> Featured</Tag></div></Photo>
      {(text || slide.linkUrl) && (
        <div className="flex flex-1 flex-col justify-center gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0">
            {slide.title && <h3 className="text-balance break-words text-lg font-extrabold leading-snug tracking-tight text-heading sm:text-2xl">{slide.title}</h3>}
            {slide.subtitle && <p className="mt-1 text-sm text-body sm:text-base">{slide.subtitle}</p>}
          </div>
          {slide.linkUrl && <Link href={slide.linkUrl} className={`shrink-0 ${main} !flex-none`}>{slide.linkLabel || "Explore"} <ArrowRight className="h-4 w-4" /></Link>}
        </div>
      )}
    </>
  );
}

// Without slides from the admin panel: featured properties from the API.
function PropertySlide({ p, load }) {
  const facts = [
    [MapPin, p.location || [p.locality, p.city].filter(Boolean).join(", ")],
    [BedDouble, p.bedrooms != null && p.bedrooms !== 0 ? `${p.bedrooms} BHK` : ""],
    [Ruler, p.area != null ? `${p.area} sq.ft` : ""],
  ].filter((f) => f[1]);
  return (
    <>
      <Photo src={p.coverUrl} alt={p.coverAlt || p.title} load={load}><div className="absolute left-3 top-3 flex flex-wrap gap-2"><Tag><Sparkles className="h-3 w-3" /> Featured</Tag>{p.type && <Tag>{p.type}</Tag>}</div></Photo>
      <div className="flex flex-1 flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6">
        <div className="min-w-0">
          <h3 className="line-clamp-3 text-balance break-words text-lg font-extrabold leading-snug tracking-tight text-heading sm:line-clamp-2 sm:text-2xl">{p.title}</h3>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-body">{facts.map(([Icon, t]) => <span key={t} className="flex items-center gap-1.5"><Icon className="h-4 w-4 shrink-0 text-brand-purple" /> {t}</span>)}</div>
          <p className="mt-2 text-2xl font-extrabold text-heading">{priceLabel(p.price)}</p>
        </div>
        <div className="mt-auto flex shrink-0 gap-2 sm:mt-0">
          <Link href={`/contact-us?property=${encodeURIComponent(p.slug)}`} className={second}>Book visit</Link>
          <Link href={`/properties/${p.slug}`} className={main}>Explore <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </>
  );
}

export default function LaunchShowcase({ slides = [], properties = [] }) {
  const useImages = slides.length > 0;
  const items = useImages ? slides : properties;
  const count = items.length;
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
            <h2 className="w-full text-center text-2xl font-extrabold tracking-tight text-heading sm:w-auto sm:text-3xl">
              Featured <span className="bg-gradient-to-r from-brand-purple to-brand-indigo bg-clip-text text-transparent">Showcase</span>
            </h2>
            <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-brand-purple/40 sm:block" />
          </div>

          <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-[260px_1fr] lg:gap-10">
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
              {/* All slides share one grid cell, so the box is as tall as the tallest and nothing is cut. */}
              <div className="grid overflow-hidden rounded-2xl bg-white shadow-[0_25px_60px_-25px_rgba(27,20,102,0.6)]">
                {items.map((x, i) => (
                  <div key={x.id || x.slug} aria-hidden={i !== index} className={cn("flex min-w-0 flex-col transition-opacity duration-700 [grid-area:1/1]", i === index ? "opacity-100" : "invisible opacity-0")}>
                    {useImages ? <ImageSlide slide={x} load={i === index || i === (index + 1) % count || seen.has(i)} /> : <PropertySlide p={x} load={i === index || i === (index + 1) % count || seen.has(i)} />}
                  </div>
                ))}
              </div>

              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="absolute -left-3 top-1/3 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-purple shadow-lg transition hover:scale-110 sm:flex"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="absolute -right-3 top-1/3 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-purple shadow-lg transition hover:scale-110 sm:flex"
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
