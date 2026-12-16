import Link from "next/link";
import { ArrowRight, BookOpen, Newspaper } from "lucide-react";
import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import { NEWS, agoLabel, arrangeNews, blogCards, explainerCards, getNewsList, newsUrl } from "@/lib/news";
import NewsHero from "@/components/news/NewsHero";
import NewsTicker from "@/components/news/NewsTicker";
import NewsExplorer from "@/components/news/NewsExplorer";
import { BlogShelf, NewsSidebar } from "@/components/news/NewsParts";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

const title = `${NEWS.heroLead}: rates, prices, policy and renting`;
const description = `The latest ${NEWS.country} property news, from interest rate decisions and house prices to tax and renting rules, with the source named on every story and what it means for you.`;

export const metadata = pageMeta("/news-insights", { title: title.charAt(0).toUpperCase() + title.slice(1), description });

export const revalidate = 60;

export default async function NewsInsightsPage() {
  const list = (await getNewsList()).map((n) => ({ ...n, ago: agoLabel(n.date) }));
  const { lead, rest, all } = arrangeNews(list);
  const [explainers, guides] = await Promise.all([explainerCards(), blogCards(4)]);

  return (
    <div className="w-full overflow-x-clip bg-slate-50/60">
      <JsonLd data={[breadcrumbLd([["News & Insights", "/news-insights"]]), all.length ? itemListLd(all.map((n) => [n.title, newsUrl(n)])) : null]} />
      <NewsHero count={all.length} lead={lead} />
      <NewsTicker stories={all} />

      {all.length ? (
        <NewsExplorer lead={lead} stories={rest} sidebar={<NewsSidebar explainers={explainers} />} />
      ) : (
        <section className="mx-auto max-w-3xl px-4 py-20 text-center">
          <Newspaper className="mx-auto mb-4 h-10 w-10 text-primary" />
          <h2 className="text-2xl font-bold text-heading">News is on its way</h2>
          <p className="mt-2 text-body">We could not load the latest stories just now. In the meantime, our guides explain the rules and costs in detail.</p>
          <Link href="/blog" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white">
            Read the guides <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      )}

      <BlogShelf posts={guides} />

      <RelatedContent blog={["market-trends", "home-loans", "home-loan-finance", "rera"]} />

      <section className="px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <div className="news-shine mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 overflow-hidden rounded-3xl bg-gradient-to-r from-[#1b1466] via-primary to-secondary p-6 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="flex items-start gap-4">
            <span className="news-float flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
              <BookOpen className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xl font-extrabold sm:text-2xl">News tells you what changed. Guides tell you what to do.</p>
              <p className="mt-1 text-sm text-white/80">Step-by-step guides on buying, renting, loans and tax, written for {NEWS.country === "UK" ? "the UK" : NEWS.country === "US" ? "the US" : "India"}.</p>
            </div>
          </div>
          <Link href="/blog" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-heading transition hover:-translate-y-0.5">
            Explore the blog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <FaqWithGuide faqs={pageFaqs.news} />
    </div>
  );
}
