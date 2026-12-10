import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/home/Reveal";
import { imageSrcSet, assetUrl } from "@/lib/api";

// Card colours match the background of each illustration so the picture blends in.
const EXPLORE = [
  { title: "Buying a home", text: "Flats, villas & houses", href: "/properties?tab=buy", icon: "house", bg: "#f2f1fd" },
  { title: "Renting a home", text: "Ready-to-move rentals", href: "/properties?tab=rent", icon: "key", bg: "#fef7ee" },
  { title: "Invest in real estate", text: "Yields, trends & advice", href: "/advisor", icon: "chart", bg: "#f0fafa", tag: "New" },
  { title: "Sell / Rent your property", text: "List free in 2 minutes", href: "/post-property", icon: "sign", bg: "#fef1f5" },
  { title: "Plots / Land", text: "Clear-title plots", href: "/properties?tab=plots", icon: "land", bg: "#f0fbf0" },
  { title: "Commercial", text: "Shops, offices & showrooms", href: "/properties?tab=commercial", icon: "buildings", bg: "#eaf5fe" },
  { title: "Calculators", text: "EMI, stamp duty & more", href: "/calculators", icon: "calc", bg: "#f3effd" },
  { title: "News & insights", text: "Market updates", href: "/news-insights", icon: "news", bg: "#ecf3fe", tag: "New" },
];

// The photo can be replaced from Admin → Banners → "Card: …".
const QUICK = [
  { key: "card-buy", title: "Buy Properties", text: "Explore homes that match your budget and lifestyle.", href: "/properties?tab=buy", cta: "Explore Now", photo: "buy" },
  { key: "card-rent", title: "Rent Properties", text: "Find the right rental in your preferred locality.", href: "/properties?tab=rent", cta: "Explore Now", photo: "rent" },
  { key: "card-commercial", title: "Commercial", text: "Shops, offices and showrooms for your business.", href: "/properties?tab=commercial", cta: "Explore Now", photo: "commercial" },
  { key: "card-list", title: "List Your Property", text: "Sell or rent out for free and reach genuine buyers.", href: "/post-property", cta: "List Now", photo: "list", solid: true },
];

const FADE = "[mask-image:radial-gradient(closest-side,black_78%,transparent)]";

function ExploreCard({ item, index }) {
  const { title, text, href, icon, bg, tag } = item;
  return (
    <Reveal delay={index * 60} className="h-full">
      <Link
        href={href}
        style={{ backgroundColor: bg }}
        className="group relative flex h-full flex-col items-center rounded-2xl px-2 pb-4 pt-3 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)] ring-1 ring-slate-900/[0.05] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-18px_rgba(55,43,216,0.4)] hover:ring-brand-purple/20"
      >
        {tag && (
          <span className="absolute -top-2 right-2 z-10 rounded-full bg-gradient-to-r from-brand-purple to-brand-indigo px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-md shadow-brand-purple/30">
            {tag}
          </span>
        )}
        <img
          src={`/home/icon-${icon}.webp`}
          alt=""
          width="96"
          height="72"
          loading="lazy"
          decoding="async"
          className={`h-[68px] w-auto max-w-[92px] object-contain transition-transform duration-500 ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:-translate-y-1 group-hover:scale-110 ${FADE}`}
        />
        <span className="mt-2 text-[15px] font-bold leading-tight text-heading">{title}</span>
        <span className="mt-1 text-[12.5px] leading-snug text-body">{text}</span>
      </Link>
    </Reveal>
  );
}

function QuickCard({ item, image, index }) {
  const { title, text, href, cta, photo, solid } = item;
  const custom = image?.imageUrl;
  return (
    <Reveal delay={index * 90} className="h-full">
      <Link
        href={href}
        className="group relative flex h-full min-h-[118px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-purple/25 hover:shadow-[0_22px_45px_-20px_rgba(102,51,236,0.4)]"
      >
        <div className="relative z-10 flex w-[58%] flex-col py-4 pl-5 pr-1 xl:pl-6">
          <h3 className="whitespace-nowrap text-base font-bold xl:text-[17px] leading-tight text-heading">{title}</h3>
          <p className="mt-1 pb-3 text-[13px] leading-snug text-body">{text}</p>
          <span
            className={`mt-auto inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-semibold transition ${
              solid
                ? "bg-gradient-to-r from-brand-purple to-brand-indigo px-5 text-white shadow-md shadow-brand-purple/30"
                : "border border-brand-purple/70 text-brand-indigo group-hover:bg-brand-purple group-hover:text-white"
            }`}
          >
            {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
        <div className="absolute inset-y-0 right-0 w-[42%] overflow-hidden">
          <img
            src={custom ? assetUrl(custom) : `/home/qa-${photo}.webp`}
            srcSet={custom ? imageSrcSet(custom) : undefined}
            sizes="(min-width: 1024px) 160px, 45vw"
            alt={title}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
              custom ? "[mask-image:linear-gradient(to_right,transparent,black_30%)]" : ""
            }`}
          />
        </div>
      </Link>
    </Reveal>
  );
}

export default function ExploreSection({ banners = {} }) {
  return (
    <section className="pb-6 pt-10 md:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="mb-5 flex items-center justify-center gap-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="hidden h-px w-12 bg-gradient-to-r from-transparent to-brand-purple/40 sm:block" />
            Get started with exploring real estate options
            <span className="hidden h-px w-12 bg-gradient-to-l from-transparent to-brand-purple/40 sm:block" />
          </p>
        </Reveal>
        <div className="-mx-4 grid snap-x snap-mandatory auto-cols-[40%] grid-flow-col gap-3 overflow-x-auto scroll-px-4 px-4 pb-3 pt-2 [scrollbar-width:none] sm:mx-0 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-8 [&::-webkit-scrollbar]:hidden">
          {EXPLORE.map((item, i) => (
            <div key={item.title} className="snap-start">
              <ExploreCard item={item} index={i} />
            </div>
          ))}
        </div>

        <Reveal className="mb-4 mt-8 border-l-[3px] border-brand-purple pl-4 md:mt-10">
          <h2 className="text-2xl font-bold leading-tight text-heading">Quick Actions</h2>
          <p className="mt-0.5 text-sm text-body">Explore key real estate options based on your goal.</p>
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
