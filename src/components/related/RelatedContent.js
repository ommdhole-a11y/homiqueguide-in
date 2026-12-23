import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import AutoSlider from "./AutoSlider";
import CalculatorLinks from "./CalculatorLinks";
import NearListings from "@/components/property/NearListings";
import { createSiteApi, imageSmall } from "@/lib/api";
import { blogCategories } from "@/data/blog";
import { getPosts } from "@/lib/blog";

const api = createSiteApi("India");

// Reusable "keep exploring" block for any page, placed above the FAQ:
// live listings and guides as auto sliders, plus links to the other calculators,
// so every page links onward and is linked back (no orphan pages).
//   <RelatedContent purpose="rent" blog={["renting"]} current="rent-cost" />
export default async function RelatedContent({ purpose = "all", blog = [], current = "", showBlog = true, showListings = true, showTools = true }) {
  let listings = [];
  if (showListings) try {
    const res = await api.getProperties();
    listings = (res.data || []).filter((p) =>
      purpose === "rent" ? p.purpose === "rent" : purpose === "buy" ? p.purpose === "sale" || p.purpose === "project" : true
    );
  } catch {
    listings = [];
  }
  listings = listings.slice(0, 10);

  const all = await getPosts();
  const posts = [...all.filter((p) => blog.includes(p.category)), ...all.filter((p) => !blog.includes(p.category))].slice(0, 8);
  const catName = (slug) => blogCategories.find((c) => c.slug === slug)?.name || "Guide";

  const head = (eyebrow, title, href, linkText) => (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{eyebrow}</span>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">{title}</h2>
      </div>
      <Link href={href} className="hidden shrink-0 items-center gap-1 text-sm font-bold text-primary hover:gap-2 sm:inline-flex">
        {linkText} <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );

  return (
    <div className="space-y-16 px-4 py-16 sm:px-6 sm:py-20">
      {showListings && <NearListings items={listings} deal={purpose === "rent" ? "rent" : purpose === "buy" ? "buy" : ""} />}

      {showBlog && posts.length > 0 && (
        <section className="mx-auto max-w-6xl">
          {head("From our blog", "Guides to help you decide", "/blog", "Read all guides")}
          <AutoSlider label="Blog guides" interval={4800}>
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.category}/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-video overflow-hidden">
                  {post.coverUrl ? (
                    <img src={imageSmall(post.coverUrl)} alt={post.coverAlt || post.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  ) : (
                    // No photo for this post yet: a branded cover with its category.
                    <div className="flex h-full flex-col justify-between bg-gradient-to-br from-primary via-secondary to-brand-deep p-4 text-white">
                      <BookOpen className="h-7 w-7 opacity-80 transition duration-500 group-hover:scale-110" />
                      <span className="text-xs font-bold uppercase tracking-wider text-white/80">{catName(post.category)}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">{catName(post.category)}</span>
                  <h3 className="mt-1 line-clamp-2 text-sm font-bold text-heading transition group-hover:text-primary">{post.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted">{post.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-bold text-primary">
                    Read guide <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </AutoSlider>
        </section>
      )}

      {showTools && <CalculatorLinks current={current} />}
    </div>
  );
}
