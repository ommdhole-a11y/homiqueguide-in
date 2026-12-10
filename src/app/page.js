import Link from "next/link";
import {
  Home,
  KeyRound,
  TrendingUp,
  Megaphone,
  Trees,
  Calculator,
  MapPinned,
  Newspaper,
  ShieldCheck,
  BadgeCheck,
  Users,
  Building2,
  ArrowRight,
  ArrowUpRight,
  FileSearch,
  Landmark,
} from "lucide-react";
import HeroSearch from "@/components/home/HeroSearch";
import LaunchShowcase from "@/components/home/LaunchShowcase";
import FaqAccordion from "@/components/home/FaqAccordion";
import { cities } from "@/data/cities";
import { blogPosts } from "@/data/blog";
import { calculators } from "@/data/calculators";
import { createSiteApi } from "@/lib/api";

export const dynamic = "force-dynamic";

const api = createSiteApi("India");

export const metadata = {
  title: "HomiqueGuide India | Buy, Rent & Sell Property in India",
  description:
    "Search verified homes, new launches, commercial spaces and plots across India. Free property listing, city guides, EMI calculators and expert advice.",
};

const EXPLORE = [
  { title: "Buying a home", text: "Flats, villas & houses", href: "/properties?tab=buy", icon: Home, tone: "from-brand-purple to-brand-indigo" },
  { title: "Renting a home", text: "Ready-to-move rentals", href: "/properties?tab=rent", icon: KeyRound, tone: "from-teal-500 to-emerald-500" },
  { title: "Invest in real estate", text: "Yields, trends & advice", href: "/advisor", icon: TrendingUp, tone: "from-amber-500 to-orange-500", tag: "NEW" },
  { title: "Sell / Rent your property", text: "List free in 2 minutes", href: "/post-property", icon: Megaphone, tone: "from-pink-500 to-rose-500" },
  { title: "Plots / Land", text: "Clear-title plots", href: "/properties?tab=plots", icon: Trees, tone: "from-lime-500 to-green-600" },
  { title: "City guides", text: "Prices by locality", href: "/cities", icon: MapPinned, tone: "from-sky-500 to-blue-600" },
  { title: "Calculators", text: "EMI, stamp duty & more", href: "/calculators", icon: Calculator, tone: "from-brand-indigo to-brand-purple" },
  { title: "News & insights", text: "Market updates", href: "/news-insights", icon: Newspaper, tone: "from-slate-600 to-slate-800", tag: "NEW" },
];

const CATEGORIES = [
  { title: "Buy Properties", text: "Explore homes that match your budget and lifestyle.", href: "/properties?tab=buy", icon: Home },
  { title: "Rent Properties", text: "Find the right rental in your preferred locality.", href: "/properties?tab=rent", icon: KeyRound },
  { title: "Commercial", text: "Shops, offices and showrooms for your business.", href: "/properties?tab=commercial", icon: Building2 },
  { title: "List Your Property", text: "Sell or rent out for free and reach genuine buyers.", href: "/post-property", icon: Megaphone },
];

const TRUST = [
  { icon: BadgeCheck, value: "100%", label: "Listings checked by our team" },
  { icon: MapPinned, value: "10+", label: "Major cities covered" },
  { icon: Users, value: "0", label: "Spam calls — we never sell your number" },
  { icon: ShieldCheck, value: "RERA", label: "Guidance on every project" },
];

const FALLBACK_FAQS = [
  { question: "Is listing my property on HomiqueGuide really free?", answer: "Yes. Posting a property for sale or rent is free. You only share your contact with buyers or tenants you choose to talk to." },
  { question: "Are the properties on HomiqueGuide verified?", answer: "Our team checks every listing for basic details and ownership information before it goes live, and we flag RERA registration for new projects." },
  { question: "Can I buy a property without a broker?", answer: "Yes. Many listings are posted directly by owners and builders, so you can contact them directly and avoid brokerage." },
  { question: "Do you help with site visits and home loans?", answer: "Use “Book site visit” on any property and our advisors will help schedule it. Our EMI and eligibility calculators help you plan your loan." },
];

function Section({ title, sub, action, children, className = "" }) {
  return (
    <section className={`py-14 md:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
            {sub && <p className="mt-1.5 text-sm text-muted sm:text-base">{sub}</p>}
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}

const SeeAll = ({ href, children = "See all" }) => (
  <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
    {children} <ArrowRight className="h-4 w-4" />
  </Link>
);

export default async function HomePage() {
  const [bannersRes, propsRes, faqsRes] = await Promise.allSettled([
    api.getBanners(),
    api.getProperties(),
    api.getFaqs(),
  ]);
  const banners = bannersRes.status === "fulfilled" ? bannersRes.value.data || {} : {};
  const properties = propsRes.status === "fulfilled" ? propsRes.value.data || [] : [];
  const apiFaqs = faqsRes.status === "fulfilled" ? faqsRes.value.data || [] : [];
  const faqs = apiFaqs.length ? apiFaqs : FALLBACK_FAQS;

  return (
    <>
      <HeroSearch banners={banners} />

      {/* Explore options */}
      <section className="pb-4 pt-10 md:pt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Get started with exploring real estate options
          </p>
          <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-8 [&::-webkit-scrollbar]:hidden">
            {EXPLORE.map(({ title, text, href, icon: Icon, tone, tag }) => (
              <Link key={title} href={href} className="group w-36 shrink-0 snap-start sm:w-auto">
                <div className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${tone} shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg`}>
                  <Icon className="h-10 w-10 text-white drop-shadow transition-transform duration-300 group-hover:scale-110" />
                  <span className="absolute -bottom-6 -right-6 h-20 w-20 rounded-full bg-white/15" />
                  {tag && <span className="absolute left-2 top-2 rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-rose-600">{tag}</span>}
                </div>
                <p className="mt-2.5 text-sm font-semibold text-heading group-hover:text-primary">{title}</p>
                <p className="text-xs text-muted">{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Category cards */}
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {CATEGORIES.map(({ title, text, href, icon: Icon }) => (
              <Link
                key={title}
                href={href}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/10 sm:p-6"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[15px] font-semibold leading-snug text-heading sm:text-lg">{title}</h3>
                  <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white sm:flex">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 flex-1 text-xs text-muted sm:mt-2 sm:text-sm">{text}</p>
                <div className="mt-4 flex h-20 items-center justify-center rounded-xl bg-gradient-to-br from-primary-light to-secondary-light sm:h-28">
                  <Icon className="h-10 w-10 text-primary transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LaunchShowcase properties={properties.slice(0, 8)} />

      {/* Trust strip */}
      <section className="bg-gradient-to-r from-primary to-secondary py-10 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xl font-bold leading-tight sm:text-2xl">{value}</p>
                <p className="text-xs text-white/80 sm:text-sm">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cities */}
      <Section title="Explore top cities" sub="Average prices and neighbourhood guides for India's busiest markets." action={<SeeAll href="/cities">All cities</SeeAll>}>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {cities.slice(0, 10).map((city, i) => (
            <Link
              key={city.slug}
              href={`/cities/${city.slug}`}
              className="group rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg font-semibold text-white"
                style={{ background: `hsl(${(245 + i * 23) % 360} 70% 58%)` }}
              >
                {city.name[0]}
              </span>
              <p className="mt-3 font-semibold text-heading group-hover:text-primary">{city.name}</p>
              <p className="text-xs text-muted">{city.state}</p>
              <p className="mt-2 text-sm font-semibold text-primary">{city.avgPrice}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Tools */}
      <Section className="bg-slate-50" title="Plan before you buy" sub="Free calculators and guides to make confident decisions." action={<SeeAll href="/calculators">All calculators</SeeAll>}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {calculators.slice(0, 4).map((calc) => (
            <Link key={calc.slug} href={`/calculators/${calc.slug}`} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition hover:shadow-md hover:ring-primary/20">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white">
                <Calculator className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold text-heading">{calc.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{calc.description}</p>
            </Link>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Link href="/safety-guide" className="group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition hover:shadow-md">
            <ShieldCheck className="h-9 w-9 shrink-0 text-emerald-600" />
            <div>
              <p className="font-semibold text-heading group-hover:text-primary">Property safety guide</p>
              <p className="text-sm text-muted">Avoid fraud: checks to do before you pay a token amount.</p>
            </div>
          </Link>
          <Link href="/7-12" className="group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition hover:shadow-md">
            <FileSearch className="h-9 w-9 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold text-heading group-hover:text-primary">7/12 extract explained</p>
              <p className="text-sm text-muted">Read land records in Maharashtra the right way.</p>
            </div>
          </Link>
        </div>
      </Section>

      {/* Blog */}
      <Section title="Latest guides & news" sub="Practical articles on buying, loans, RERA and market trends." action={<SeeAll href="/blog">Read the blog</SeeAll>}>
        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.slice(0, 3).map((post, i) => (
            <Link key={post.slug} href={`/blog/${post.category}/${post.slug}`} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg">
              <div className={`flex h-36 items-center justify-center bg-gradient-to-br ${["from-brand-purple to-brand-indigo", "from-brand-indigo to-brand-blue", "from-brand-deep to-brand-purple"][i]}`}>
                <Landmark className="h-12 w-12 text-white/90" />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category.replace(/-/g, " ")}</p>
                <h3 className="mt-2 font-semibold text-heading group-hover:text-primary">{post.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-body">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <FaqAccordion faqs={faqs} />

      {/* Post property CTA */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-heading via-brand-deep to-brand-purple px-6 py-10 text-white sm:px-12 sm:py-14">
            <Building2 className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 text-white/5" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="inline-flex rounded-full bg-emerald-400 px-2.5 py-1 text-xs font-bold text-emerald-950">FREE</span>
                <h2 className="mt-3 font-display text-2xl font-semibold text-white sm:text-4xl">Are you a property owner?</h2>
                <p className="mt-2 max-w-xl text-white/80">Sell or rent out faster. List your property free and get enquiries from verified buyers and tenants.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/post-property" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-primary transition hover:bg-primary-light">
                  Post property free <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/contact-us" className="inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold ring-1 ring-white/40 transition hover:bg-white/10">
                  Talk to an advisor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
