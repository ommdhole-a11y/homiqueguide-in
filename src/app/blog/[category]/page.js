import { JsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlogSearchHero from "@/components/blog/BlogSearchHero";
import { PostCard, byNewest } from "@/components/blog/PostCard";
import RelatedContent from "@/components/related/RelatedContent";
import Reveal from "@/components/home/Reveal";
import { blogCategories, getCategoryBySlug } from "@/data/blog";
import { getPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { blogCategoryFaqs } from "@/data/pageFaqs";

export const revalidate = 60;

export async function generateStaticParams() {
  return blogCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const category = getCategoryBySlug(params.category);
  if (!category) return {};
  const title = `${category.name} Guides: Tips & Advice for India`;
  const description = `Practical ${category.name.toLowerCase()} guides for Indian home buyers, tenants, sellers and investors from the HomiqueGuide blog.`;
  const url = `${SITE_URL}/blog/${category.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website" } };
}

export default async function BlogCategoryPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const category = getCategoryBySlug(params.category);
  if (!category) notFound();
  const all = byNewest(await getPosts());
  const posts = all.filter((p) => p.category === category.slug);
  const count = (slug) => all.filter((p) => p.category === slug).length;

  return (
    <div className="w-full overflow-x-clip bg-white">
      <JsonLd data={[breadcrumbLd([["Blog", "/blog"], [category.name, `/blog/${category.slug}`]]), itemListLd(posts.map((p) => [p.title, `/blog/${p.category}/${p.slug}`]))]} />
      <BlogSearchHero
        crumbs={[["Blog", "/blog"], [category.name]]}
        title={`${category.name} Guides`}
        subtitle={`Clear, practical articles about ${category.name.toLowerCase()} in Indian real estate, written for buyers, tenants, sellers and investors.`}
        image={(posts.find((p) => p.coverUrl) || all.find((p) => p.coverUrl))?.coverUrl}
        categories={blogCategories.filter((c) => count(c.slug))}
        active={category.slug}
      />

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          {posts.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <Reveal key={post.slug} delay={(i % 3) * 80} className="h-full">
                  <PostCard post={post} as="h2" />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
              <p className="font-semibold text-heading">No articles in this topic yet.</p>
              <Link href="/blog" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">Read all guides <ArrowRight className="h-4 w-4" /></Link>
            </div>
          )}

          <h2 className="mt-14 text-xl font-extrabold text-heading">Other topics</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {blogCategories.filter((c) => c.slug !== category.slug).map((c) => (
              <li key={c.slug}>
                <Link href={`/blog/${c.slug}`} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary">
                  {c.name} <span className="rounded-full bg-primary-light px-2 text-xs text-primary">{count(c.slug)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedContent showBlog={false} />
      <FaqWithGuide faqs={blogCategoryFaqs(category, posts.length)} />
    </div>
  );
}
