import Link from "next/link";
import Reveal from "@/components/home/Reveal";

// Card colours match the background of each illustration so the picture blends in.
const EXPLORE = [
  { title: "Buying a home", text: "Flats, villas & houses", href: "/property-for-sale", icon: "house", bg: "#f2f1fd" },
  { title: "Renting a home", text: "Ready-to-move rentals", href: "/property-for-rent", icon: "key", bg: "#fef7ee" },
  { title: "Invest in real estate", text: "Yields, trends & advice", href: "/advisor", icon: "chart", bg: "#f0fafa", tag: "New" },
  { title: "Sell / Rent your property", text: "Free, takes a few minutes", href: "/post-property", icon: "sign", bg: "#fef1f5" },
  { title: "Plots / Land", text: "Homes and farm plots", href: "/plots-for-sale", icon: "land", bg: "#f0fbf0" },
  { title: "Commercial", text: "Shops, offices & showrooms", href: "/commercial-property", icon: "buildings", bg: "#eaf5fe" },
  { title: "Calculators", text: "EMI, stamp duty & more", href: "/calculators", icon: "calc", bg: "#f3effd" },
  { title: "News & insights", text: "Market updates", href: "/news-insights", icon: "news", bg: "#ecf3fe", tag: "New" },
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

export default function ExploreSection() {
  return (
    <section className="py-6 md:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-heading sm:mb-6 sm:text-3xl">What do you want to do?</h2>
        </Reveal>
        <div className="-mx-4 grid snap-x snap-mandatory auto-cols-[40%] grid-flow-col gap-3 overflow-x-auto scroll-px-4 px-4 pb-3 pt-2 [scrollbar-width:none] sm:mx-0 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-8 [&::-webkit-scrollbar]:hidden">
          {EXPLORE.map((item, i) => (
            <div key={item.title} className="snap-start">
              <ExploreCard item={item} index={i} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
