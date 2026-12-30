"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AutoSlider from "@/components/related/AutoSlider";
import ListingCard from "@/components/property/ListingCard";
import { useCity } from "@/components/city/CityProvider";
import { API_BASE } from "@/lib/api";
import { inCity } from "@/lib/city";
import { DEALS, dealHref } from "@/lib/deals";

const WHAT = { buy: "Homes for sale", rent: "Homes for rent", projects: "New projects", commercial: "Commercial spaces", plots: "Plots and land", "": "Homes" };

// Listings that follow the visitor's city. `items` is what the server rendered
// (all of India); once the city is known the nearest homes replace them.
export default function NearListings({ items = [], deal = "", limit = 10, variant = "slider", title, exclude = "" }) {
  const { city, openPicker } = useCity();
  const [near, setNear] = useState(null);
  useEffect(() => {
    if (!city) { setNear(null); return undefined; }
    let alive = true;
    fetch(`${API_BASE}/public/india/nearby?${new URLSearchParams({ city: city.slug, show: DEALS[deal]?.show || "", limit: String(limit + 1) })}`)
      .then((r) => (r.ok ? r.json() : null)).then((r) => alive && setNear(r?.data?.items || null)).catch(() => {});
    return () => { alive = false; };
  }, [city, deal, limit]);

  const list = (near?.length ? near : items).filter((p) => p.slug !== exclude).slice(0, limit);
  if (!list.length) return null;
  const local = near?.length && city;
  const here = local && list.some((p) => inCity(p, city));
  const what = WHAT[deal] || WHAT[""];
  const heading = local ? (here ? `${what} in and around ${city.name}` : `${what} closest to ${city.name}`) : title || `Latest ${what.toLowerCase()} in India`;
  const href = local && here ? (deal ? dealHref(deal, city.slug) : "/properties") : dealHref(deal);

  if (variant === "list") {
    return (
      <div className="rounded-3xl border border-slate-100 bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-extrabold uppercase tracking-wider text-heading">{local ? `${what} near ${city.name}` : what}</p>
          <Link href={href} className="shrink-0 text-xs font-bold text-primary hover:underline">View all</Link>
        </div>
        <ul className="mt-4 space-y-4">{list.map((p) => <li key={p.slug}><ListingCard p={p} compact /></li>)}</ul>
      </div>
    );
  }
  return (
    <section className="mx-auto max-w-6xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Live listings</span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">{heading}</h2>
          <p className="mt-1 text-sm text-body">{local && !here ? `No live home in ${city.name} yet, so these are the nearest ones. ` : ""}<button type="button" onClick={openPicker} className="py-1.5 font-bold text-primary hover:underline">{city ? "Change city" : "Choose your city"}</button></p>
        </div>
        <Link href={href} className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-primary hover:gap-2">View all properties <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <AutoSlider label="Properties" key={local ? city.slug : "all"}>{list.map((p) => <ListingCard key={p.slug} p={p} compact />)}</AutoSlider>
    </section>
  );
}
