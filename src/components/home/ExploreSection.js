import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/home/Reveal";
import { imageSrcSet, assetUrl } from "@/lib/api";
import {
  HouseIcon,
  KeyIcon,
  ChartIcon,
  SellSignIcon,
  LandIcon,
  BuildingsIcon,
  CalculatorIcon,
  NewsIcon,
} from "@/components/home/ExploreIcons";

const EXPLORE = [
  { title: "Buying a home", text: "Flats, villas & houses", href: "/properties?tab=buy", Icon: HouseIcon, bg: "from-violet-50 to-violet-100/70", ring: "hover:ring-violet-200" },
  { title: "Renting a home", text: "Ready-to-move rentals", href: "/properties?tab=rent", Icon: KeyIcon, bg: "from-amber-50 to-orange-100/60", ring: "hover:ring-amber-200" },
  { title: "Invest in real estate", text: "Yields, trends & advice", href: "/advisor", Icon: ChartIcon, bg: "from-emerald-50 to-green-100/60", ring: "hover:ring-emerald-200", tag: "New" },
  { title: "Sell / Rent your property", text: "List free in 2 minutes", href: "/post-property", Icon: SellSignIcon, bg: "from-rose-50 to-pink-100/60", ring: "hover:ring-rose-200" },
  { title: "Plots / Land", text: "Clear-title plots", href: "/properties?tab=plots", Icon: LandIcon, bg: "from-lime-50 to-green-100/60", ring: "hover:ring-lime-200" },
  { title: "Commercial", text: "Shops, offices & showrooms", href: "/properties?tab=commercial", Icon: BuildingsIcon, bg: "from-sky-50 to-blue-100/60", ring: "hover:ring-sky-200" },
  { title: "Calculators", text: "EMI, stamp duty & more", href: "/calculators", Icon: CalculatorIcon, bg: "from-indigo-50 to-violet-100/60", ring: "hover:ring-indigo-200" },
  { title: "News & insights", text: "Market updates", href: "/news-insights", Icon: NewsIcon, bg: "from-slate-50 to-indigo-100/50", ring: "hover:ring-slate-200", tag: "New" },
];

const QUICK = [
  { key: "card-buy", title: "Buy Properties", text: "Explore homes that match your budget and lifestyle.", href: "/properties?tab=buy", cta: "Explore Now", Icon: HouseIcon },
  { key: "card-rent", title: "Rent Properties", text: "Find the right rental in your preferred locality.", href: "/properties?tab=rent", cta: "Explore Now", Icon: KeyIcon },
  { key: "card-commercial", title: "Commercial", text: "Shops, offices and showrooms for your business.", href: "/properties?tab=commercial", cta: "Explore Now", Icon: BuildingsIcon },
  { key: "card-list", title: "List Your Property", text: "Sell or rent out for free and reach genuine buyers.", href: "/post-property", cta: "List Now", Icon: SellSignIcon, solid: true },
];

function ExploreCard({ item, index }) {
  const { title, text, href, Icon, bg, ring, tag } = item;
  return (
    <Reveal delay={index * 60} className="h-full">
      <Link
        href={href}
        className={`group relative flex h-full flex-col items-center rounded-2xl bg-gradient-to-b ${bg} px-3 pb-4 pt-5 text-center ring-1 ring-slate-900/[0.04] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-18px_rgba(55,43,216,0.45)] hover:ring-2 ${ring}`}
      >
        {tag && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-brand-purple px-2 py-0.5 text-[10px] font-bold text-white shadow-sm shadow-brand-purple/40">
            {tag}
          </span>
        )}
        <span className="relative mb-3 block h-16 w-16 transition-transform duration-500 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:-translate-y-1 group-hover:scale-110 sm:h-[72px] sm:w-[72px]">
          <Icon />
        </span>
        <span className="text-[13px] font-bold leading-snug text-heading sm:text-sm">{title}</span>
        <span className="mt-1 text-[11px] leading-snug text-muted sm:text-xs">{text}</span>
      </Link>
    </Reveal>
  );
}

function QuickCard({ item, image, index }) {
  const { title, text, href, cta, Icon, solid } = item;
  const src = image?.imageUrl;
  return (
    <Reveal delay={index * 90} className="h-full">
      <Link
        href={href}
        className="group relative flex h-full min-h-[150px] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-purple/25 hover:shadow-[0_22px_45px_-20px_rgba(102,51,236,0.45)]"
      >
        <div className="relative z-10 flex w-[64%] flex-col p-4 sm:p-5">
          <h3 className="whitespace-nowrap text-[17px] font-bold text-heading">{title}</h3>
          <p className="mt-1.5 pb-3 text-[13px] leading-snug text-body">{text}</p>
          <span
            className={`mt-auto inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
              solid
                ? "bg-gradient-to-r from-brand-purple to-brand-indigo text-white shadow-md shadow-brand-purple/30"
                : "border border-brand-purple/60 text-brand-purple group-hover:bg-brand-purple group-hover:text-white"
            }`}
          >
            {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
        <div className="absolute inset-y-0 right-0 w-[46%]">
          {src ? (
            <img
              src={assetUrl(src)}
              srcSet={imageSrcSet(src)}
              sizes="(min-width: 1024px) 180px, 50vw"
              alt={title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 [mask-image:linear-gradient(to_right,transparent,black_35%)]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-l from-primary-light via-primary-light/60 to-transparent">
              <span className="mr-1 block h-20 w-20 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110">
                <Icon />
              </span>
            </div>
          )}
        </div>
      </Link>
    </Reveal>
  );
}

export default function ExploreSection({ banners = {} }) {
  return (
    <section className="pb-6 pt-10 md:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="mb-6 flex items-center justify-center gap-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="hidden h-px w-12 bg-gradient-to-r from-transparent to-brand-purple/40 sm:block" />
            Get started with exploring real estate options
            <span className="hidden h-px w-12 bg-gradient-to-l from-transparent to-brand-purple/40 sm:block" />
          </p>
        </Reveal>
        <div className="-mx-4 grid snap-x snap-mandatory auto-cols-[42%] grid-flow-col gap-3 overflow-x-auto scroll-px-4 px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-8 [&::-webkit-scrollbar]:hidden">
          {EXPLORE.map((item, i) => (
            <div key={item.title} className="snap-start">
              <ExploreCard item={item} index={i} />
            </div>
          ))}
        </div>

        <Reveal className="mb-5 mt-10 border-l-4 border-brand-purple pl-3 md:mt-14">
          <h2 className="text-2xl font-bold text-heading sm:text-[26px]">Quick Actions</h2>
          <p className="mt-0.5 text-sm text-muted">Explore key real estate options based on your goal.</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK.map((item, i) => (
            <QuickCard key={item.key} item={item} image={banners[item.key]?.[0]} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
