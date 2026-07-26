import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import {
  blogCategories,
  getCategoryBySlug,
  getPostsByCategory,
} from "@/data/blog";

export async function generateStaticParams() {
  return blogCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }) {
  const category = getCategoryBySlug(params.category);
  if (!category) return {};
  return {
    title: `${category.name} Articles`,
    description: `Expert ${category.name.toLowerCase()} articles and guides for Indian real estate.`,
  };
}

export default function BlogCategoryPage({ params }) {
  const category = getCategoryBySlug(params.category);
  if (!category) notFound();

  const posts = getPostsByCategory(params.category);

  return (
    <>
      <PageHero
        title={category.name}
        subtitle={`Articles and guides about ${category.name.toLowerCase()} in Indian real estate.`}
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <p className="text-body">No articles in this category yet.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.category}/${post.slug}`}
                  className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <h2 className="font-semibold text-heading">{post.title}</h2>
                  <p className="mt-2 text-sm text-body line-clamp-3">{post.excerpt}</p>
                  <p className="mt-4 text-xs text-muted">{post.date}</p>
                </Link>
              ))}
            </div>
          )}
          <div className="mt-10">
            <Link href="/blog" className="text-sm font-medium text-primary hover:text-primary-hover">
              ← All Blog Categories
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
