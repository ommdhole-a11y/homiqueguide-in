import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Home, KeyRound, Landmark, LineChart, ShieldCheck, Tag, TrendingUp } from "lucide-react";
import { blogCategories } from "@/data/blog";
import { imageSmall, imageSrcSet } from "@/lib/api";

// Shared blog pieces: category look, reading time, date, and the post cards.
// Plain components (no hooks), so they work on server pages and in client lists.

const STYLE = {
  buying: { icon: Home, from: "from-primary", to: "to-secondary" },
  renting: { icon: KeyRound, from: "from-secondary", to: "to-brand-blue" },
  selling: { icon: Tag, from: "from-brand-deep", to: "to-primary" },
  "home-loans": { icon: Landmark, from: "from-primary", to: "to-brand-blue" },
  "home-loan-finance": { icon: Landmark, from: "from-brand-blue", to: "to-brand-deep" },
  rera: { icon: ShieldCheck, from: "from-brand-deep", to: "to-secondary" },
  investment: { icon: TrendingUp, from: "from-secondary", to: "to-primary" },
  "market-trends": { icon: LineChart, from: "from-brand-blue", to: "to-primary" },
};
const style = (cat) => STYLE[cat] || { icon: BookOpen, from: "from-primary", to: "to-secondary" };

export const categoryName = (slug) => blogCategories.find((c) => c.slug === slug)?.name || "Guide";
export const postUrl = (p) => `/blog/${p.category}/${p.slug}`;
export const readMinutes = (p) =>
  Math.max(1, Math.round((p.words || String(p.content || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length) / 200));
export const formatDate = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "");
export const byNewest = (list) => [...list].sort((a, b) => String(b.date).localeCompare(String(a.date)));

// Cover: the post's own photo when it has one, otherwise a branded cover for its category.
export function PostCover({ post, big = false, mini = false }) {
  const s = style(post.category);
  const Icon = s.icon;
  if (post.coverUrl) {
    return (
      <img
        src={imageSmall(post.coverUrl)}
        srcSet={big ? imageSrcSet(post.coverUrl) : undefined}
        sizes={big ? "(min-width: 1024px) 800px, 100vw" : undefined}
        alt={post.coverAlt || post.title}
        loading={big ? "eager" : "lazy"}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    );
  }
  if (mini) {
    return (
      <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${s.from} ${s.to} text-white`}>
        <Icon className="h-6 w-6 opacity-90" />
      </div>
    );
  }
  return (
    <div className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${s.from} ${s.to} p-5 text-white`}>
      <span className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
      <span className="absolute -bottom-10 right-10 h-24 w-24 rounded-full bg-white/10" />
      <Icon className={`relative opacity-90 transition duration-500 group-hover:scale-110 ${big ? "h-12 w-12" : "h-8 w-8"}`} />
      <span className="relative text-xs font-bold uppercase tracking-[0.18em] text-white/85">{categoryName(post.category)}</span>
    </div>
  );
}

const Meta = ({ post }) => (
  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
    <time dateTime={post.date}>{formatDate(post.date)}</time>
    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {readMinutes(post)} min read</span>
  </p>
);

export function PostCard({ post, as: H = "h3" }) {
  return (
    <Link href={postUrl(post)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
      <div className="aspect-[16/9] overflow-hidden">
        <PostCover post={post} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="w-fit rounded-full bg-primary-light px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">{categoryName(post.category)}</span>
        <H className="mt-3 line-clamp-2 text-base font-bold leading-snug text-heading transition group-hover:text-primary">{post.title}</H>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-body">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <Meta post={post} />
          <ArrowRight className="h-4 w-4 shrink-0 text-primary transition group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

// Large card for the newest post.
export function FeaturedPost({ post, label = "Latest guide" }) {
  return (
    <Link href={postUrl(post)} className="group grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_24px_60px_-24px_rgba(27,20,102,0.3)] transition duration-300 hover:-translate-y-1 md:grid-cols-2">
      <div className="aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[300px]">
        <PostCover post={post} big />
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-600">{label}</span>
        <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-heading transition group-hover:text-primary sm:text-3xl">{post.title}</h2>
        <p className="mt-3 text-sm leading-7 text-body sm:text-base">{post.excerpt}</p>
        <div className="mt-5"><Meta post={post} /></div>
        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white shadow-md shadow-primary/25 transition group-hover:bg-primary-hover">
          Read guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
