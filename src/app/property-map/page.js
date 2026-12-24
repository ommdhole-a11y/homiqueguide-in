import nextDynamic from "next/dynamic";
import { LocateFixed, Map, SlidersHorizontal } from "lucide-react";
import { DuoHero, heroCard, heroMain, heroSide } from "@/components/hero/Hero";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

const PropertyMap = nextDynamic(() => import("@/components/map/PropertyMap"), { ssr: false, loading: () => <div className="mx-auto h-[640px] max-w-[1500px] animate-pulse rounded-3xl bg-slate-100" /> });

export const revalidate = 600;
export const metadata = pageMeta("/property-map", {
  title: "Property Map: Homes for Sale and Rent Near You",
  description: "See live flats, houses, plots and shops on a map of your city. Set a distance from 5 to 100 km, tap a price pin and open the listing.",
});

const FAQS = [
  { q: "How do I find homes near me on the map?", a: "Tap the location button on the map and allow location in your browser. The map moves to you and shows live homes within the distance you choose." },
  { q: "Can I search 40 or 50 km around my city?", a: "Yes. Use the distance slider to pick 5, 10, 20, 40, 50 or 100 km. The circle on the map shows the area being searched." },
  { q: "Are the pins exact?", a: "A pin is exact when the lister has marked the property on the map. Otherwise it stands in the middle of the area, and the card says so." },
  { q: "What do the pin colours mean?", a: "Each colour is one kind of listing: buy, rent, new projects, commercial or plots. The same colours are on the buttons above the map." },
  { q: "Is my location saved?", a: "Your exact position is used only to load homes on the map. We do not save it with your account." },
];
const POINTS = [[LocateFixed, "Use your location or pick any city"], [SlidersHorizontal, "Set the distance: 5 km to 100 km"], [Map, "Tap a price pin to open the home"]];

export default function PropertyMapPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Properties", "/properties"], ["Property map", "/property-map"]])} />
      <DuoHero crumb="Property map" parents={[["Properties", "/properties"]]} Icon={Map} eyebrow="Live listings only" before="See every home" highlight="around you on the map" lead="Price pins, a distance slider and a matching list, so you can judge the area before you visit." photo="green" photo2="map" card={["Tap a price pin", "The home opens at once"]} action={<a href="#map" className={heroMain}>Open the map</a>}>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">{POINTS.map(([Icon, t]) => <li key={t} className={`flex items-center gap-3 text-sm font-semibold text-heading ${heroCard}`}><Icon className="h-5 w-5 shrink-0 text-primary" /> {t}</li>)}</ul>
      </DuoHero>
      <section id="map" className="scroll-mt-20 bg-slate-50/70 py-8 sm:py-10"><PropertyMap /></section>
      <RelatedContent blog={["buying", "renting"]} />
      <FaqWithGuide faqs={FAQS} />
    </>
  );
}
