import { withSeo, REGION_HOMES } from "@/lib/seo";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowRight,
  FileSearch,
} from "lucide-react";
import HeroSearch from "@/components/home/HeroSearch";
import LaunchShowcase from "@/components/home/LaunchShowcase";
import ExploreSection from "@/components/home/ExploreSection";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import VoiceListingBanner from "@/components/home/VoiceListingBanner";
import TopCities from "@/components/home/TopCities";
import HomeListings from "@/components/home/HomeListings";
import HowWeCheck from "@/components/home/HowWeCheck";
import { looksRight } from "@/lib/listingSense";
import { visitorCity } from "@/lib/cityServer";
import { nearFirst } from "@/lib/city";
import { photoCities } from "@/lib/cityList";
import { CALC_FALLBACK, CALC_ICON, calcTone } from "@/data/calculatorMeta";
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
    "Search homes, new launches, commercial spaces and plots across India, reviewed before they go live. Free property listing, city guides, EMI calculators and expert advice.",
  languages: REGION_HOMES,
});

const FALLBACK_FAQS = [
  { question: "Is listing my property on HomiqueGuide really free?", answer: "Yes. Posting a property for sale or rent is free. You only share your contact with buyers or tenants you choose to talk to." },
  { question: "Are the properties on HomiqueGuide verified?", answer: "Our team reviews every listing before it goes live, and approvals and RERA numbers given by the lister are shown on the page. Always check the ownership papers yourself or with a lawyer before you pay." },
  { question: "Can I buy a property without a broker?", answer: "Yes. Many listings are posted directly by owners and builders, so you can contact them directly and avoid brokerage." },
  { question: "Do you help with site visits and home loans?", answer: "Use “Book site visit” on any property and our advisors will help schedule it. Our EMI and eligibility calculators help you plan your loan." },
];

function Section({ title, sub, action, children, className = "" }) {
  return (
    <section className={`py-10 md:py-16 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-1 sm:mb-8 sm:flex-row sm:gap-3 sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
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
  <Link href={href} className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-primary hover:underline">
    {children} <ArrowRight className="h-4 w-4" />
  </Link>
);

export default async function HomePage() {
  const [blogPosts, topCities] = await Promise.all([getPosts(), photoCities()]);
  const [bannersRes, propsRes, faqsRes] = await Promise.allSettled([
    api.getBanners(),
    api.getProperties(),
    api.getFaqs(),
  ]);
  const banners = bannersRes.status === "fulfilled" ? bannersRes.value.data || {} : {};
  const all = propsRes.status === "fulfilled" ? propsRes.value.data || [] : [];
  // The visitor's own city first, then the nearest ones.
  const near = nearFirst(all, visitorCity());
  const properties = [...near.here, ...near.away];
  const apiFaqs = faqsRes.status === "fulfilled" ? faqsRes.value.data || [] : [];
  const faqs = apiFaqs.length ? apiFaqs : FALLBACK_FAQS;

  return (
    <>
      <HeroSearch banners={banners} />

      <HomeListings items={properties} />

      {/* Only slides from the admin panel or listings with featured placement */}
      <LaunchShowcase slides={banners.showcase || []} properties={properties.filter((p) => p.featured && looksRight(p)).slice(0, 8)} />

      <VoiceListingBanner />

      <HowWeCheck />

      <ExploreSection />

      {/* Cities */}
      <Section title="Explore top cities" sub="City guides and live homes. The cities closest to you come first." action={<SeeAll href="/cities">All cities</SeeAll>}>
        <TopCities cities={topCities} />
      </Section>

      {/* Tools */}
      <Section className="bg-slate-50" title="Plan before you buy" sub="Free calculators and guides to make confident decisions." action={<SeeAll href="/calculators">All calculators</SeeAll>}>
        <div className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 pt-1 no-scrollbar sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {calculators.slice(0, 4).map((calc) => { const Icon = CALC_ICON[calc.slug] || CALC_FALLBACK; return (
            <Link key={calc.slug} href={`/calculators/${calc.slug}`} className="group w-[70%] shrink-0 snap-start rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition hover:shadow-md hover:ring-primary/20 sm:w-auto">
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${calcTone(calc.slug).tone} text-white shadow-lg transition duration-300 group-hover:-rotate-6 group-hover:scale-110`}>
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-semibold text-heading">{calc.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{calc.description}</p>
            </Link>
          ); })}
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
        <div className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 pt-1 no-scrollbar sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:gap-5 md:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <Link key={post.slug} href={`/blog/${post.category}/${post.slug}`} className="group w-[80%] shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg sm:w-auto">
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

    </>
  );
}
