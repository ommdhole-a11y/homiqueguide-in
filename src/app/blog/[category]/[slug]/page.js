import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarDays, ChevronDown, ChevronRight, Clock, HelpCircle, MapPin, PenLine, Sparkles, UserRound } from "lucide-react";
import { blogPosts, getCategoryBySlug, getPostBySlug } from "@/data/blog";
import { blogFaqs } from "@/data/blogFaqs";
import { cities } from "@/data/cities";
import { PostCard, PostCover, byNewest, formatDate, postUrl, readMinutes } from "@/components/blog/PostCard";
import { BlogStatsBar, BlogComments } from "@/components/blog/BlogEngagement";
import RelatedContent from "@/components/related/RelatedContent";
import Reveal from "@/components/home/Reveal";
import { SITE_URL } from "@/lib/site";

const REGION = "India";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ category: post.category, slug: post.slug }));
}

// Post titles in the data still end with the site name; the layout adds it already.
const cleanTitle = (t = "") => t.replace(/\s*\|\s*HomiqueGuide India\s*$/i, "");

export async function generateMetadata({ params }) {
  const post = getPostBySlug(params.category, params.slug);
  if (!post) return {};
  const title = cleanTitle(post.metaTitle || post.title);
  const url = `${SITE_URL}${postUrl(post)}`;
  return {
    title,
    description: post.metaDescription,
    alternates: { canonical: url },
    openGraph: { title, description: post.metaDescription, url, type: "article", publishedTime: post.date, authors: [post.author] },
  };
}

// Which listings to show under a post.
const PURPOSE = { renting: "rent", buying: "buy", "home-loans": "buy", "home-loan-finance": "buy", rera: "buy" };

export default function BlogPostPage({ params }) {
  const category = getCategoryBySlug(params.category);
  const post = getPostBySlug(params.category, params.slug);
  if (!category || !post) notFound();

  const all = byNewest(blogPosts);
  const others = all.filter((p) => p.slug !== post.slug);
  const sameTopic = others.filter((p) => p.category === post.category);
  const sidebarPosts = [...sameTopic, ...others.filter((p) => p.category !== post.category)].slice(0, 4);
  const faqs = blogFaqs[post.slug] || [];
  const engage = { region: REGION, category: post.category, slug: post.slug, title: post.title };

  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* HEADER */}
      <header className="relative isolate overflow-hidden px-4 pb-10 pt-8 sm:px-6 sm:pt-10">
        <div className="gradient-hero absolute inset-0 -z-10" />
        <div className="absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-muted">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight size={13} />
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <ChevronRight size={13} />
            <Link href={`/blog/${category.slug}`} className="hover:text-primary">{category.name}</Link>
          </nav>
          <div className="mt-6 max-w-3xl motion-safe:animate-[fadeUp_0.6s_ease-out_both]">
            <Link href={`/blog/${category.slug}`} className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-sm ring-1 ring-primary/10 hover:bg-primary hover:text-white">
              {category.name}
            </Link>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-heading text-balance sm:text-4xl lg:text-5xl">{post.title}</h1>
            <p className="mt-4 text-base leading-7 text-body sm:text-lg">{post.excerpt}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="flex items-center gap-1.5"><UserRound className="h-4 w-4 text-primary" /> {post.author}</span>
              <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-primary" /> <time dateTime={post.date}>{formatDate(post.date)}</time></span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-primary" /> {readMinutes(post)} min read</span>
            </div>
          </div>
        </div>
      </header>

      {/* ARTICLE + SIDEBAR */}
      <div className="px-4 pb-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0">
            <div className="aspect-[16/8] overflow-hidden rounded-3xl shadow-[0_24px_60px_-24px_rgba(27,20,102,0.35)]">
              <PostCover post={post} big />
            </div>

            <div className="mt-6"><BlogStatsBar {...engage} /></div>

            <div
              className="mt-8 text-[17px] leading-8 text-body [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-heading [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-heading [&_li]:mt-2 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p:first-child]:mt-0 [&_p:first-child]:text-lg [&_p:first-child]:text-heading [&_p]:mt-5 [&_strong]:text-heading [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6"
              dangerouslySetInnerHTML={{ __html: post.content.trim() }}
            />

            <div className="mt-10 flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white"><PenLine className="h-5 w-5" /></span>
              <div>
                <p className="flex items-center gap-1.5 font-bold text-heading">{post.author} <BadgeCheck className="h-4 w-4 text-primary" /></p>
                <p className="mt-1 text-sm leading-6 text-body">Practical guides on buying, renting and financing homes in India. Rules and rates change, so confirm important details with the official source before you decide.</p>
              </div>
            </div>

            <div className="mt-10"><BlogComments {...engage} /></div>
          </article>

          {/* SIDEBAR */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-deep via-primary to-secondary p-6 text-white shadow-lg shadow-primary/25">
              <span className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10" />
              <span className="relative inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider"><Sparkles className="h-3.5 w-3.5" /> 100% free</span>
              <p className="relative mt-4 text-xl font-extrabold leading-snug">List your property for free</p>
              <p className="relative mt-2 text-sm leading-6 text-white/85">Reach genuine buyers and tenants. Post your flat, house or plot in a few minutes.</p>
              <Link href="/post-property" className="btn-shine relative mt-5 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary transition hover:-translate-y-0.5">
                Post property free <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-3xl border border-slate-100 bg-white p-5">
              <p className="text-sm font-extrabold uppercase tracking-wider text-heading">{sameTopic.length ? `More on ${category.name}` : "Popular guides"}</p>
              <ul className="mt-4 space-y-4">
                {sidebarPosts.map((p) => (
                  <li key={p.slug}>
                    <Link href={postUrl(p)} className="group flex gap-3">
                      <span className="h-16 w-20 shrink-0 overflow-hidden rounded-xl"><PostCover post={p} mini /></span>
                      <span className="min-w-0">
                        <span className="line-clamp-2 text-sm font-bold leading-snug text-heading transition group-hover:text-primary">{p.title}</span>
                        <span className="mt-1 block text-xs text-muted">{readMinutes(p)} min read</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/blog" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary hover:gap-2">All guides <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </aside>
        </div>
      </div>

      {/* ALL GUIDES */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-8 flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Keep reading</span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">More guides from our blog</h2>
            </div>
            <Link href="/blog" className="hidden shrink-0 items-center gap-1 text-sm font-bold text-primary hover:gap-2 sm:inline-flex">View all <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.slice(0, 6).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 80} className="h-full"><PostCard post={p} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LISTINGS + CALCULATORS */}
      <RelatedContent purpose={PURPOSE[post.category] || "all"} showBlog={false} />

      {/* CITIES */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">City guides</span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">Explore property by city</h2>
            </div>
            <Link href="/cities" className="hidden shrink-0 items-center gap-1 text-sm font-bold text-primary hover:gap-2 sm:inline-flex">All cities <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {cities.map((c) => (
              <li key={c.slug}>
                <Link href={`/cities/${c.slug}`} className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-4 transition hover:-translate-y-1 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/10">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white"><MapPin className="h-5 w-5" /></span>
                  <span className="mt-3 font-bold text-heading group-hover:text-primary">{c.name}</span>
                  <span className="text-xs text-muted">{c.state}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary"><HelpCircle className="h-4 w-4" /> FAQ</span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">Frequently asked questions</h2>
            </div>
            <div className="mt-8 space-y-3">
              {faqs.map(([q, a], i) => (
                <details key={q} open={i === 0} className="group rounded-2xl border border-slate-100 bg-white transition open:border-primary/30 open:shadow-lg open:shadow-primary/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-sm font-semibold leading-6 text-heading group-open:text-primary sm:text-base">{q}</h3>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary transition group-open:rotate-180 group-open:bg-primary group-open:text-white"><ChevronDown className="h-4 w-4" /></span>
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-7 text-body">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
