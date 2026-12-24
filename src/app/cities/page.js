import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";
import { JsonLd, breadcrumbLd, itemListLd, withSeo } from "@/lib/seo";
import { ReelHero, heroSide } from "@/components/hero/Hero";
import CityTile from "@/components/city/CityTile";
import { CityButton } from "@/components/city/CityProvider";
import TopCities from "@/components/home/TopCities";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { cities } from "@/data/cities";
import { indexFaqs } from "@/data/pageFaqs";
import { photoCities } from "@/lib/cityList";
import { smartGet } from "@/lib/smart";
import { dealHref } from "@/lib/deals";

export const revalidate = 600;
export const metadata = withSeo("/cities", {
  title: "Property by City: Guides and Homes Across India",
  description: "Choose your city in India to see homes for sale and rent. Read property guides for Mumbai, Delhi NCR, Bangalore, Pune, Nagpur and more, or browse every state.",
});

export default async function CitiesPage() {
  const [photos, states] = await Promise.all([photoCities(), smartGet("/places/states", 86400)]);
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Cities", "/cities"]]), itemListLd(cities.map((c) => [`${c.name} property guide`, `/cities/${c.slug}`]))]} />
      <ReelHero crumb="Cities" Icon={MapPinned} eyebrow="Every state and union territory" before="Which city are you" highlight="looking in?" lead="Pick your city once. Homes, maps and articles on the site then follow it, and you can change it at any time." left={["mumbai", "jaipur", "bhopal", "kolkata", "kochi"].map((c) => `/cities/${c}.webp`)} right={["hyderabad", "delhi", "pune", "varanasi", "bangalore"].map((c) => `/cities/${c}.webp`)} action={<div className="flex flex-wrap items-center gap-3"><CityButton className="!h-[52px] !bg-primary !px-6 !text-[15px] !text-white hover:!bg-primary-hover [&_svg]:!text-white" /><Link href="/property-map" className={heroSide}>See homes on a map</Link></div>}>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:grid-cols-6">{photos.slice(0, 6).map((c) => <CityTile key={c.slug} {...c} small />)}</div>
      </ReelHero>
      <section className="py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">Property guides</h2><p className="mb-6 mt-1 text-sm text-body">What each market is like, popular areas and live homes.</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">{cities.map((c) => <CityTile key={c.slug} slug={c.slug} name={c.name} state={c.state} />)}</div>
        <h2 className="mt-14 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">Cities near you</h2><p className="mb-6 mt-1 text-sm text-body">Sorted by distance once your city is known.</p>
        <TopCities cities={photos} />
      </div></section>
      {states?.data?.length > 0 && (
        <section className="bg-slate-50 py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">All states and their cities</h2><p className="mt-1 text-sm text-body">Open a state, then choose a city to see property there.</p>
          <div className="mt-6 grid items-start gap-3 md:grid-cols-2 lg:grid-cols-3">{states.data.map((s) => (
            <details key={s.slug} className="group rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold text-heading [&::-webkit-details-marker]:hidden">{s.name}<ArrowRight className="h-4 w-4 text-primary transition group-open:rotate-90" /></summary>
              <ul className="mt-3 flex flex-wrap gap-2">{s.cities.map((c) => <li key={c.slug}><Link prefetch={false} rel="nofollow" href={dealHref("buy", c.slug)} className="inline-flex rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-body hover:bg-primary-light hover:text-primary">{c.name}</Link></li>)}</ul>
            </details>
          ))}</div>
        </div></section>
      )}
      <RelatedContent blog={["buying", "renting"]} />
      <FaqWithGuide faqs={indexFaqs.cities()} />
    </>
  );
}
