import { JsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import BlogSearchHero from "@/components/blog/BlogSearchHero";
import BlogExplorer from "@/components/blog/BlogExplorer";
import { FeaturedPost, byNewest } from "@/components/blog/PostCard";
import RelatedContent from "@/components/related/RelatedContent";
import Reveal from "@/components/home/Reveal";
import { blogCategories } from "@/data/blog";
import { getPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { indexFaqs } from "@/data/pageFaqs";

const title = "Real Estate Blog: Guides on Buying, Renting & Home Loans";
const description =
  "Simple, practical guides for Indian home buyers, tenants, sellers and investors: home loans, RERA, stamp duty, renting and market trends.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: { title, description, url: `${SITE_URL}/blog`, type: "website" },
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = byNewest(await getPosts());
  const [latest] = posts;
  const count = (slug) => posts.filter((p) => p.category === slug).length;

  return (
    <div className="w-full overflow-x-clip bg-white">
      <JsonLd data={[breadcrumbLd([["Blog", "/blog"]]), itemListLd(posts.map((p) => [p.title, `/blog/${p.category}/${p.slug}`]))]} />
      <BlogSearchHero
        crumbs={[["Blog"]]}
        title="HomiqueGuide Real Estate Blog"
        subtitle="Practical guides on buying, renting, selling and financing a home in India, with clear answers on home loans, RERA, taxes and market trends."
        image={latest?.coverUrl}
        categories={blogCategories.filter((c) => count(c.slug))}
      />

      <section className="px-4 pt-12 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-6xl">{latest && <FeaturedPost post={latest} />}</div>
      </section>

      <section id="guides" className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">All guides</span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">Find the answer you need</h2>
          </Reveal>
          <BlogExplorer posts={posts} />
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-heading">Browse by topic</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {blogCategories.map((c) => (
              <li key={c.slug}>
                <Link href={`/blog/${c.slug}`} className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                  <span>
                    <span className="block text-sm font-bold text-heading group-hover:text-primary">{c.name}</span>
                    <span className="text-xs text-muted">{count(c.slug)} {count(c.slug) === 1 ? "guide" : "guides"}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-primary transition group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/calculators" className="mt-8 flex flex-col gap-4 rounded-3xl bg-gradient-to-r from-brand-deep via-primary to-secondary p-6 text-white transition hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <span className="flex items-center gap-4">
              <span className="rounded-2xl bg-white/15 p-3"><Calculator className="h-6 w-6" /></span>
              <span>
                <span className="block text-lg font-extrabold">Put the numbers to work</span>
                <span className="text-sm text-white/80">EMI, rent cost, stamp duty and more: free property calculators.</span>
              </span>
            </span>
            <span className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary">Open calculators <ArrowRight className="h-4 w-4" /></span>
          </Link>
        </div>
      </section>

      <RelatedContent showBlog={false} />
      <FaqWithGuide faqs={indexFaqs.blog()} />
    </div>
  );
}
