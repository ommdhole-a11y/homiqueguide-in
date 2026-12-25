"use client";

import CityTile from "@/components/city/CityTile";
import { useCity } from "@/components/city/CityProvider";
import { kmBetween } from "@/lib/city";

// Photo tiles for the big cities; the visitor's nearest ones come first.
export default function TopCities({ cities }) {
  const { city } = useCity();
  const list = city?.lat ? [...cities].sort((a, b) => kmBetween(city, a) - kmBetween(city, b)) : cities;
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
      {list.slice(0, 10).map((c) => <CityTile key={c.slug} slug={c.slug} name={c.name} state={c.state} href={c.href} note={c.count ? `${c.count} live ${c.count === 1 ? "home" : "homes"}` : ""} />)}
    </div>
  );
}
