import Link from "next/link";
import { Building2, MapPin } from "lucide-react";
import { CITY_PHOTOS } from "@/data/cityPhotos";

export const photoSlug = (slug) => (slug === "delhi-ncr" ? "delhi" : slug);

// Photo tile for a city. `note` is the small line, e.g. a price or a count.
export default function CityTile({ slug, name, state, note, href, small = false }) {
  const key = photoSlug(slug);
  const has = CITY_PHOTOS[key];
  return (
    <Link href={href || `/cities/${slug}`} className="group relative block overflow-hidden rounded-2xl bg-brand-deep shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20">
      <span className={`block ${small ? "aspect-[4/3]" : "aspect-[4/5] sm:aspect-[5/6]"}`}>
        {has ? (
          <img src={`/cities/${key}${small ? "-s" : ""}.webp`} alt={`${has.what}, ${name}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        ) : <span className="flex h-full items-center justify-center bg-gradient-to-br from-primary to-secondary"><Building2 className="h-10 w-10 text-white/60" /></span>}
      </span>
      <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      <span className={`absolute inset-x-0 bottom-0 text-white ${small ? "p-2.5" : "p-4"}`}>
        <span className={`block font-extrabold leading-tight ${small ? "text-sm" : "text-lg"}`}>{name}</span>
        <span className={`flex items-center gap-1 text-white/80 ${small ? "text-[11px]" : "text-xs"}`}>{!small && <MapPin className="h-3 w-3" />} <span className="truncate">{state}</span></span>
        {note && <span className="mt-2 inline-block rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold backdrop-blur">{note}</span>}
      </span>
    </Link>
  );
}
