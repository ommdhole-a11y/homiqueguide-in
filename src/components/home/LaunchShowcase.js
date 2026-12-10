"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Building2, ChevronLeft, ChevronRight, MapPin, BedDouble, Ruler, Sparkles } from "lucide-react";
import { formatCurrency, cn } from "@/lib/utils";

const GRADIENTS = [
  "from-indigo-600 via-violet-600 to-fuchsia-500",
  "from-sky-600 via-indigo-600 to-violet-600",
  "from-violet-700 via-purple-600 to-pink-500",
  "from-emerald-600 via-teal-600 to-sky-600",
];

function priceLabel(price) {
  if (!price) return "Price on request";
  if (price >= 1e7) return `₹${(price / 1e7).toFixed(price % 1e7 ? 2 : 0)} Cr`;
  if (price >= 1e5) return `₹${(price / 1e5).toFixed(price % 1e5 ? 1 : 0)} L`;
  return formatCurrency(price);
}

export default function LaunchShowcase({ properties = [] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = properties.length;
  const go = useCallback((d) => setIndex((i) => (i + d + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return undefined;
    const id = setInterval(() => go(1), 5000);
    return () => clearInterval(id);
  }, [paused, count, go]);

  if (!count) return null;
  const p = properties[index];

  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-primary-light via-white to-secondary-light p-5 ring-1 ring-primary/10 sm:p-8 lg:p-10">
          <div className="mb-6 flex items-center gap-4">
            <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-primary/40 sm:block" />
            <h2 className="text-center font-display text-2xl font-semibold sm:text-3xl">
              Featured <span className="text-primary">Showcase</span>
            </h2>
            <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-primary/40 sm:block" />
          </div>

          <div className="grid items-center gap-6 lg:grid-cols-[280px_1fr] lg:gap-10">
            <div className="hidden lg:block">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
                <Building2 className="h-8 w-8" />
              </div>
              <p className="font-display text-2xl font-semibold leading-snug">
                <span className="text-primary">Most viewed</span> homes this week
              </p>
              <p className="mt-2 text-sm text-muted">Handpicked by our team from verified listings.</p>
              <Link
                href="/properties"
                className="mt-6 inline-flex items-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-md shadow-primary/25 transition hover:bg-primary-hover"
              >
                View all properties →
              </Link>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div
                className={cn(
                  "relative overflow-hidden rounded-2xl bg-gradient-to-br p-5 text-white shadow-xl sm:p-8",
                  GRADIENTS[index % GRADIENTS.length]
                )}
              >
                <Building2 className="pointer-events-none absolute -right-6 -top-6 h-48 w-48 text-white/10 sm:h-72 sm:w-72" />
                <div className="relative flex min-h-[220px] flex-col sm:min-h-[260px]">
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur">
                      <Sparkles className="h-3 w-3" /> Featured
                    </span>
                    <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-medium backdrop-blur">{p.type}</span>
                    <span className="rounded-full bg-emerald-400/90 px-2.5 py-1 text-xs font-semibold text-emerald-950">{p.status}</span>
                  </div>
                  <h3 key={p.slug} className="mt-4 animate-[fadeUp_.5s_ease-out] font-display text-2xl font-semibold sm:text-4xl">
                    {p.title}
                  </h3>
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
                      <Link
                        href={`/contact-us?property=${encodeURIComponent(p.slug)}`}
                        className="flex-1 rounded-xl bg-white px-4 py-2.5 text-center text-sm font-semibold text-primary transition hover:bg-primary-light sm:flex-none"
                      >
                        Book site visit
                      </Link>
                      <Link
                        href={`/properties/${p.slug}`}
                        className="flex-1 rounded-xl bg-white/15 px-4 py-2.5 text-center text-sm font-semibold ring-1 ring-white/40 backdrop-blur transition hover:bg-white/25 sm:flex-none"
                      >
                        Explore →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="absolute -left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary shadow-lg sm:flex"
                    aria-label="Previous property"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="absolute -right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary shadow-lg sm:flex"
                    aria-label="Next property"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="mt-4 flex justify-center gap-1.5">
                    {properties.map((x, i) => (
                      <button
                        key={x.slug}
                        type="button"
                        onClick={() => setIndex(i)}
                        className={cn("h-1.5 rounded-full transition-all", i === index ? "w-6 bg-primary" : "w-1.5 bg-primary/30")}
                        aria-label={`Show ${x.title}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="mt-6 text-center lg:hidden">
            <Link href="/properties" className="inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white">
              View all properties →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
