import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { blogCategories, getAllPosts } from "@/data/blog";

export const metadata = {
  title: "Blog",
  description:
    "Expert articles on buying, selling, renting, home loans, RERA, and Indian real estate investment.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHero
        title="Blog"
        subtitle="Expert insights for Indian home buyers, sellers, and investors."
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap gap-2">
            {blogCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog/${cat.slug}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-body transition-colors hover:border-primary hover:text-primary"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.category}/${post.slug}`}
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {post.category.replace(/-/g, " ")}
                </p>
                <h2 className="mt-2 font-semibold text-heading">{post.title}</h2>
                <p className="mt-2 text-sm text-body line-clamp-3">{post.excerpt}</p>
                <p className="mt-4 text-xs text-muted">
                  {post.date} · {post.author}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
