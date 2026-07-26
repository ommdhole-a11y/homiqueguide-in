import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import {
  blogPosts,
  getCategoryBySlug,
  getPostBySlug,
} from "@/data/blog";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    category: post.category,
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const post = getPostBySlug(params.category, params.slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
  };
}

export default function BlogPostPage({ params }) {
  const category = getCategoryBySlug(params.category);
  const post = getPostBySlug(params.category, params.slug);
  if (!category || !post) notFound();

  return (
    <>
      <PageHero title={post.title} compact>
        <p className="text-sm text-muted">
          {post.date} · {post.author} · {category.name}
        </p>
      </PageHero>
      <article className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div
            className="prose prose-slate max-w-none prose-p:text-body prose-headings:text-heading"
            dangerouslySetInnerHTML={{ __html: post.content.trim() }}
          />
          <div className="mt-10 flex gap-4">
            <Link
              href={`/blog/${params.category}`}
              className="text-sm font-medium text-primary hover:text-primary-hover"
            >
              ← More in {category.name}
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium text-muted hover:text-primary"
            >
              All Blog
            </Link>
          </div>
        </div>
      </article>
      <CtaBanner />
    </>
  );
}
