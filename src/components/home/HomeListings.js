"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BellRing, MapPin } from "lucide-react";
import AutoSlider from "@/components/related/AutoSlider";
import ListingCard from "@/components/property/ListingCard";
import { useCity } from "@/components/city/CityProvider";
import { API_BASE } from "@/lib/api";
import { inCity, kmBetween } from "@/lib/city";
import { looksRight } from "@/lib/listingSense";

const NEAR_KM = 50; // farther than this is not "near you"
const MIN_INDIA = 4; // without a city, a shorter row looks empty

// Homes near the visitor. When there are none within 50 km we say so and offer
// an alert, instead of showing homes from another state.
export default function HomeListings({ items = [], limit = 10 }) {
  const { city, openPicker } = useCity();
  const [near, setNear] = useState(null); // { slug, items }
  useEffect(() => {
    if (!city) return undefined;
    let alive = true;
    fetch(`${API_BASE}/public/india/nearby?${new URLSearchParams({ city: city.slug, limit: "30" })}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((r) => alive && r?.data?.items && setNear({ slug: city.slug, items: r.data.items }))
      .catch(() => {});
    return () => { alive = false; };
  }, [city]);

  const source = city && near?.slug === city.slug ? near.items : items;
  const close = (p) => inCity(p, city) || (p.distanceKm ?? kmBetween(city, p.point)) <= NEAR_KM;
  const list = source.filter((p) => looksRight(p) && (!city || close(p))).slice(0, limit);

  const alertHref = `/search?${new URLSearchParams({ q: city ? `homes in ${city.name}` : "homes" })}#results`;

  if (!list.length || (!city && list.length < MIN_INDIA)) {
    return (
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 md:pt-14 lg:px-8">
        <div className="flex flex-col gap-5 rounded-3xl bg-primary-light/60 p-6 ring-1 ring-primary/10 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-4">
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white sm:flex"><BellRing className="h-6 w-6" /></span>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-heading sm:text-2xl">{city ? `No homes near ${city.name} yet` : "Which city are you looking in?"}</h2>
              <p className="mt-1.5 max-w-xl text-sm leading-6 text-body">{city ? "Tell us what you want and get an alert when one is listed. Have a home here? Yours can be the first." : "Choose your city to see homes within 50 km."}</p>
              <button type="button" onClick={openPicker} className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary hover:underline"><MapPin className="h-4 w-4" /> {city ? "Change city" : "Choose your city"}</button>
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href={alertHref} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-bold text-white transition hover:bg-primary-hover">Get an alert</Link>
            <Link href="/post-property" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-6 text-sm font-bold text-heading ring-1 ring-slate-200 transition hover:ring-primary">Post property free</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 md:pt-14 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">{city ? `Homes in and around ${city.name}` : "Latest homes in India"}</h2>
          <button type="button" onClick={openPicker} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary hover:underline"><MapPin className="h-4 w-4" /> {city ? "Change city" : "Choose your city"}</button>
        </div>
        <Link href="/properties" className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-primary hover:underline">View all properties <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <AutoSlider label="Properties" key={city?.slug || "all"}>{[
        ...list.map((p) => <ListingCard key={p.slug} p={p} compact />),
        ...(list.length < 4 ? [
          <Link key="alert" href={alertHref} className="flex h-full min-h-[220px] flex-col justify-between rounded-2xl bg-primary-light/60 p-6 ring-1 ring-primary/10 transition hover:ring-primary/40">
            <BellRing className="h-7 w-7 text-primary" />
            <span>
              <span className="block text-lg font-extrabold leading-snug text-heading">Not what you need?</span>
              <span className="mt-1 block text-sm leading-6 text-body">Get an alert when a new home is listed near {city.name}.</span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">Get an alert <ArrowRight className="h-4 w-4" /></span>
            </span>
          </Link>,
        ] : []),
      ]}</AutoSlider>
    </section>
  );
}
