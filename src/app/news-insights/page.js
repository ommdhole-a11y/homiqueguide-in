import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { blogPosts } from "@/data/blog";

export const metadata = {
  title: "News & Insights",
  description:
    "Latest news and insights on Indian real estate markets, policy changes, and trends.",
};

const newsItems = [
  {
    title: "RBI Holds Repo Rate Steady in July 2026",
    date: "2026-07-10",
    excerpt: "Home loan rates expected to remain stable as RBI maintains current monetary policy stance.",
  },
  {
    title: "Mumbai Metro Line 7 Opens New Connectivity Corridor",
    date: "2026-07-05",
    excerpt: "Property prices along the Andheri-East corridor see renewed interest from end-users.",
  },
  {
    title: "Karnataka RERA Tightens Project Disclosure Norms",
    date: "2026-06-28",
    excerpt: "Developers must now publish quarterly construction progress reports on RERA portal.",
  },
];

export default function NewsInsightsPage() {
  return (
    <>
      <PageHero
        title="News & Insights"
        subtitle="Stay updated with the latest developments in Indian real estate."
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-xl font-semibold text-heading">Latest News</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {newsItems.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm"
              >
                <time className="text-xs text-muted">{item.date}</time>
                <h3 className="mt-2 font-semibold text-heading">{item.title}</h3>
                <p className="mt-2 text-sm text-body">{item.excerpt}</p>
              </article>
            ))}
          </div>

          <h2 className="mb-6 mt-14 text-xl font-semibold text-heading">
            From the Blog
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.slice(0, 6).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.category}/${post.slug}`}
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {post.category.replace(/-/g, " ")}
                </p>
                <h3 className="mt-2 font-semibold text-heading">{post.title}</h3>
                <p className="mt-2 text-sm text-body line-clamp-2">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
