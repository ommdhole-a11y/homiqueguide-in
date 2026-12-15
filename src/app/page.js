import { withSeo, REGION_HOMES } from "@/lib/seo";
import Link from "next/link";
import {
  Calculator,
  MapPinned,
  ShieldCheck,
  BadgeCheck,
  Users,
  Building2,
  ArrowRight,
  FileSearch,
} from "lucide-react";
import HeroSearch from "@/components/home/HeroSearch";
import LaunchShowcase from "@/components/home/LaunchShowcase";
import ExploreSection from "@/components/home/ExploreSection";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import VoiceListingBanner from "@/components/home/VoiceListingBanner";
import { cities } from "@/data/cities";
import { getPosts } from "@/lib/blog";
import { PostCover } from "@/components/blog/PostCard";
import { calculators } from "@/data/calculators";
import { createSiteApi } from "@/lib/api";

export const dynamic = "force-dynamic";

const api = createSiteApi("India");

export const metadata = withSeo("/", {
  absoluteTitle: true,
  title: "HomiqueGuide India | Buy, Rent & Sell Property in India",
  description:
    "Search verified homes, new launches, commercial spaces and plots across India. Free property listing, city guides, EMI calculators and expert advice.",
  languages: REGION_HOMES,
});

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
  const blogPosts = await getPosts();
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

      <ExploreSection banners={banners} />

      <LaunchShowcase slides={banners.showcase || []} properties={properties.slice(0, 8)} />

      <VoiceListingBanner />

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
          {blogPosts.slice(0, 3).map((post) => (
            <Link key={post.slug} href={`/blog/${post.category}/${post.slug}`} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="aspect-[16/9] overflow-hidden">
                <PostCover post={post} />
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

      <FaqWithGuide intro="Quick answers about buying, renting and listing with HomiqueGuide." faqs={faqs.slice(0, 6).map((f) => ({ q: f.question, a: f.answer }))} />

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
