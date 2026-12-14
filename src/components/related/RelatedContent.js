import Link from "next/link";
import { ArrowRight, BookOpen, Building2, MapPin, Calculator } from "lucide-react";
import AutoSlider from "./AutoSlider";
import { createSiteApi, imageSmall, imageSrcSet } from "@/lib/api";
import { shortInr } from "@/lib/utils";
import { getAllPosts, blogCategories } from "@/data/blog";
import { calculators } from "@/data/calculators";

const api = createSiteApi("India");

// Reusable "keep exploring" block for any page, placed above the FAQ:
// live listings and guides as auto sliders, plus links to the other calculators,
// so every page links onward and is linked back (no orphan pages).
//   <RelatedContent purpose="rent" blog={["renting"]} current="rent-cost" />
export default async function RelatedContent({ purpose = "all", blog = [], current = "", showBlog = true }) {
  let listings = [];
  try {
    const res = await api.getProperties();
    listings = (res.data || []).filter((p) =>
      purpose === "rent" ? p.purpose === "rent" : purpose === "buy" ? p.purpose === "sale" || p.purpose === "project" : true
    );
  } catch {
    listings = [];
  }
  listings = listings.slice(0, 10);

  const all = getAllPosts();
  const posts = [...all.filter((p) => blog.includes(p.category)), ...all.filter((p) => !blog.includes(p.category))].slice(0, 8);
  const catName = (slug) => blogCategories.find((c) => c.slug === slug)?.name || "Guide";
  const tab = purpose === "rent" ? "rent" : purpose === "buy" ? "buy" : "";
  const others = calculators.filter((c) => c.slug !== current);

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
      {listings.length > 0 && (
        <section className="mx-auto max-w-6xl">
          {head("Live listings", purpose === "rent" ? "Homes for rent you can move into" : purpose === "buy" ? "Homes for sale that fit your budget" : "Latest properties", `/properties${tab ? `?tab=${tab}` : ""}`, "View all properties")}
          <AutoSlider label="Properties">
            {listings.map((p) => (
              <Link key={p.slug} href={`/properties/${p.slug}`} className="group block h-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                  {p.coverUrl ? (
                    <>
                      {/* Whole photo, never cropped: a blurred copy fills the frame. */}
                      <img src={imageSmall(p.coverUrl)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
                      <img src={imageSmall(p.coverUrl)} srcSet={imageSrcSet(p.coverUrl)} sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 80vw" alt={p.coverAlt || p.title} loading="lazy" className="relative h-full w-full object-contain transition duration-500 group-hover:scale-105" />
                    </>
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary-light to-slate-50">
                      <Building2 className="h-12 w-12 text-primary/30" />
                    </div>
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow">
                    {p.purpose === "rent" ? "For rent" : p.purpose === "project" ? "New project" : "For sale"}
                  </span>
                </div>
                <div className="p-4">
                  <p className="flex items-center gap-1 text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5" /> {[p.locality, p.city].filter(Boolean).join(", ")}
                  </p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-bold text-heading transition group-hover:text-primary">{p.title}</h3>
                  <p className="mt-2 font-extrabold text-heading">
                    {p.price ? shortInr(p.price) : "Price on request"}
                    {p.purpose === "rent" && p.price ? <span className="text-xs font-medium text-muted"> /mo</span> : null}
                  </p>
                </div>
              </Link>
            ))}
          </AutoSlider>
        </section>
      )}

      {showBlog && posts.length > 0 && (
        <section className="mx-auto max-w-6xl">
          {head("From our blog", "Guides to help you decide", "/blog", "Read all guides")}
          <AutoSlider label="Blog guides" interval={4800}>
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.category}/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden">
                  {post.image ? (
                    <img src={imageSmall(post.image)} alt={post.imageAlt || post.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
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

      {others.length > 0 && (
        <nav aria-label="More calculators" className="mx-auto max-w-6xl">
          <h2 className="text-lg font-bold text-heading">More property calculators</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((c) => (
              <li key={c.slug}>
                <Link href={`/calculators/${c.slug}`} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary">
                  <Calculator className="h-4 w-4 text-primary" /> {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
