import { JsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Landmark, LineChart, ShieldCheck } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { FeaturedPost, PostCard, byNewest } from "@/components/blog/PostCard";
import RelatedContent from "@/components/related/RelatedContent";
import Reveal from "@/components/home/Reveal";
import { getPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

const title = "Real Estate News & Insights: Market Trends, RERA & Home Loans";
const description =
  "Insights on Indian real estate: property market trends, investment, RERA rules and home loan updates, explained simply for buyers and investors.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/news-insights` },
  openGraph: { title, description, url: `${SITE_URL}/news-insights`, type: "website" },
};

// Built only from published articles: no made-up headlines.
const GROUPS = [
  { title: "Market trends & investment", intro: "Where prices and demand are heading, and what it means for your money.", cats: ["market-trends", "investment"], icon: LineChart },
  { title: "Rules, RERA & policy", intro: "The laws and rules that protect buyers, explained without legal jargon.", cats: ["rera"], icon: ShieldCheck },
  { title: "Home loans & finance", intro: "Interest rates, EMIs, eligibility and smart ways to pay less.", cats: ["home-loans", "home-loan-finance"], icon: Landmark },
];

export const revalidate = 60;

export default async function NewsInsightsPage() {
  const posts = byNewest(await getPosts());
  const insightCats = GROUPS.flatMap((g) => g.cats);
  const latest = posts.find((p) => insightCats.includes(p.category)) || posts[0];

  return (
    <div className="w-full overflow-x-clip bg-white">
      <JsonLd data={[breadcrumbLd([["News & Insights", "/news-insights"]]), itemListLd(posts.map((p) => [p.title, `/blog/${p.category}/${p.slug}`]))]} />
      <BlogHero crumb="News & Insights" eyebrow="NEWS & INSIGHTS" title="Indian real estate," highlight="explained simply">
        Market trends, RERA rules and home loan changes, broken down so you know what they mean for buying, renting or investing.
      </BlogHero>

      <section className="relative -mt-6 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">{latest && <FeaturedPost post={latest} label="Latest insight" />}</div>
      </section>

      {GROUPS.map((g, gi) => {
        const list = posts.filter((p) => g.cats.includes(p.category) && p !== latest);
        if (!list.length) return null;
        const Icon = g.icon;
        return (
          <section key={g.title} className={`px-4 py-14 sm:px-6 sm:py-16 ${gi % 2 ? "bg-slate-50" : ""}`}>
            <div className="mx-auto max-w-6xl">
              <Reveal className="mb-8 flex items-end justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl bg-primary-light p-3 text-primary"><Icon className="h-6 w-6" /></span>
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">{g.title}</h2>
                    <p className="mt-1 text-sm text-body">{g.intro}</p>
                  </div>
                </div>
                <Link href={`/blog/${g.cats[0]}`} className="hidden shrink-0 items-center gap-1 text-sm font-bold text-primary hover:gap-2 sm:inline-flex">
                  See all <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.slice(0, 3).map((post, i) => (
                  <Reveal key={post.slug} delay={i * 80} className="h-full">
                    <PostCard post={post} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 rounded-3xl bg-gradient-to-r from-brand-deep via-primary to-secondary p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-extrabold">Looking for step-by-step guides?</h2>
            <p className="mt-1 text-sm text-white/80">Buying checklists, renting tips, selling advice and more on the HomiqueGuide blog.</p>
          </div>
          <Link href="/blog" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary transition hover:-translate-y-0.5">
            Read the blog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <RelatedContent showBlog={false} />
    </div>
  );
}
