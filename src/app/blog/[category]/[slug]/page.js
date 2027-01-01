import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarDays, ChevronRight, Clock, PenLine, Sparkles, UserRound } from "lucide-react";
import { getCategoryBySlug } from "@/data/blog";
import { getPost, getPosts } from "@/lib/blog";
import { createSiteApi, imageSmall } from "@/lib/api";
import { JsonLd, breadcrumbLd, absUrl, BRAND } from "@/lib/seo";
import { cities } from "@/data/cities";
import { PostCard, PostCover, byNewest, formatDate, postUrl, readMinutes } from "@/components/blog/PostCard";
import { BlogStatsBar, BlogComments } from "@/components/blog/BlogEngagement";
import RelatedContent from "@/components/related/RelatedContent";
import NearListings from "@/components/property/NearListings";
import CityTile from "@/components/city/CityTile";
import Reveal from "@/components/home/Reveal";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { SITE_URL } from "@/lib/site";

const REGION = "India";

// Made on each visit (the post itself is cached for a minute). There is no
// generateStaticParams on purpose: with it, Next.js keeps answering 404 for a post
// that was opened before it was published.

// Blog titles go out without the site name, so Google does not cut them (some old titles still end with it).
const cleanTitle = (t = "") => t.replace(/\s*\|\s*HomiqueGuide India\s*$/i, "");

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const post = await getPost(params.category, params.slug);
  if (!post) return {};
  const title = cleanTitle(post.metaTitle || post.title);
  const url = `${SITE_URL}${postUrl(post)}`;
  return {
    title: { absolute: title },
    description: post.metaDescription || post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: post.metaDescription || post.excerpt,
      url,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      ...(post.coverUrl ? { images: [{ url: imageSmall(post.coverUrl), alt: post.coverAlt || post.title }] } : {}),
    },
  };
}

// Which listings to show under a post.
const PURPOSE = { renting: "rent", buying: "buy", "home-loans": "buy", "home-loan-finance": "buy", rera: "buy" };

export default async function BlogPostPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const category = getCategoryBySlug(params.category);
  const post = category ? await getPost(params.category, params.slug) : null;
  if (!category || !post) notFound();

  const all = byNewest(await getPosts());
  const others = all.filter((p) => p.slug !== post.slug);
  const sameTopic = others.filter((p) => p.category === post.category);
  // Longer articles get a longer sidebar: about one more property, guide and city
  // for every 150 words (between 4 and 12 each), so the column fills as the text grows.
  const perList = Math.min(12, Math.max(4, Math.round((post.words || 0) / 150)));
  const sidebarPosts = [...sameTopic, ...others.filter((p) => p.category !== post.category)].slice(0, perList);
  const sidebarCities = cities.slice(0, perList);
  const faqs = post.faqs || [];

  // Listings for the sidebar: rentals under renting guides, homes for sale elsewhere.
  let homes = [];
  try {
    const want = PURPOSE[post.category];
    homes = ((await createSiteApi(REGION).getProperties()).data || [])
      .filter((p) => (want === "rent" ? p.purpose === "rent" : want === "buy" ? p.purpose !== "rent" : true))
      .slice(0, perList);
  } catch {
    homes = [];
  }
  const engage = { region: REGION, category: post.category, slug: post.slug, title: post.title };

  const url = absUrl(postUrl(post));
  const schema = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.metaDescription || post.excerpt,
      ...(post.coverUrl ? { image: [imageSmall(post.coverUrl)] } : {}),
      datePublished: post.date,
      dateModified: String(post.updatedAt || post.date).slice(0, 10),
      author: { "@type": "Organization", name: post.author || BRAND.name, url: BRAND.url },
      publisher: { "@id": `${BRAND.url}#organization` },
      mainEntityOfPage: url,
      articleSection: category.name,
      wordCount: post.words || undefined,
      inLanguage: "en-IN",
    },
    breadcrumbLd([["Blog", "/blog"], [category.name, `/blog/${category.slug}`], [post.title, postUrl(post)]]),
  ];

  return (
    <div className="w-full overflow-x-clip bg-white">
      <JsonLd data={schema} />
      {/* HEADER */}
      <header className="relative isolate overflow-hidden px-4 pb-24 pt-6 sm:px-6">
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
        </div>
      </header>

      {/* ARTICLE + SIDEBAR */}
      <div className="relative z-10 -mt-20 px-4 pb-16 sm:px-6">
        <div className="mx-auto grid grid-cols-1 max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0">
            <div className="aspect-video overflow-hidden rounded-3xl shadow-[0_24px_60px_-24px_rgba(27,20,102,0.35)]">
              <PostCover post={post} big />
            </div>

              <div className="mt-7">
                <Link href={`/blog/${category.slug}`} className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-sm ring-1 ring-primary/10 hover:bg-primary hover:text-white">
                  {category.name}
                </Link>
                <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-heading text-balance sm:text-3xl lg:text-[2.25rem]">{post.title}</h1>
                <p className="mt-4 text-base leading-7 text-body sm:text-lg">{post.excerpt}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                  <span className="flex items-center gap-1.5"><UserRound className="h-4 w-4 text-primary" /> {post.author}</span>
                  <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-primary" /> <time dateTime={post.date}>{formatDate(post.date)}</time></span>
                  <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-primary" /> {readMinutes(post)} min read</span>
                </div>
              </div>

            <div className="mt-6"><BlogStatsBar {...engage} /></div>

            <div
              className="mt-8 text-[17px] leading-8 text-body [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-heading [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-heading [&_li]:mt-2 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p:first-child]:mt-0 [&_p:first-child]:text-lg [&_p:first-child]:text-heading [&_p]:mt-5 [&_strong]:text-heading [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_table]:mt-6 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:rounded-2xl [&_table]:border [&_table]:border-slate-200 [&_table]:text-left [&_table]:text-[15px] [&_table]:leading-6 [&_th]:bg-slate-50 [&_th]:px-4 [&_th]:py-3 [&_th]:font-bold [&_th]:text-heading [&_td]:border-t [&_td]:border-slate-200 [&_td]:px-4 [&_td]:py-3 [&_td]:align-top"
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
          <aside className="space-y-6 lg:pt-0">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-deep via-primary to-secondary p-6 text-white shadow-lg shadow-primary/25">
              <span className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10" />
              <span className="relative inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider"><Sparkles className="h-3.5 w-3.5" /> 100% free</span>
              <p className="relative mt-4 text-xl font-extrabold leading-snug">List your property for free</p>
              <p className="relative mt-2 text-sm leading-6 text-white/85">Reach genuine buyers and tenants. Post your flat, house or plot in a few minutes.</p>
              <Link href="/post-property" className="btn-shine relative mt-5 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary transition hover:-translate-y-0.5">
                Post property free <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <NearListings items={homes} deal={PURPOSE[post.category] || ""} limit={perList} variant="list" />

            <Reveal className="rounded-3xl border border-slate-100 bg-white p-5">
              <p className="text-sm font-extrabold uppercase tracking-wider text-heading">{sameTopic.length ? `More on ${category.name}` : "Popular guides"}</p>
              <ul className="mt-4 space-y-4">
                {sidebarPosts.map((p) => (
                  <li key={p.slug}>
                    <Link href={postUrl(p)} className="group block overflow-hidden rounded-2xl border border-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
                      <span className="block aspect-[16/9] overflow-hidden"><PostCover post={p} /></span>
                      <span className="block p-3">
                        <span className="line-clamp-2 text-sm font-bold leading-snug text-heading transition group-hover:text-primary">{p.title}</span>
                        <span className="mt-1 block text-xs text-muted">{readMinutes(p)} min read</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/blog" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary hover:gap-2">All guides <ArrowRight className="h-4 w-4" /></Link>
            </Reveal>

            {/* Last block follows the reader down if the article is still longer than the sidebar. */}
            <Reveal className="rounded-3xl border border-slate-100 bg-white p-5 lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <p className="text-sm font-extrabold uppercase tracking-wider text-heading">Explore cities</p>
                <Link href="/cities" className="text-xs font-bold text-primary hover:underline">All cities</Link>
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-3">
                {sidebarCities.map((c) => <li key={c.slug}><CityTile slug={c.slug} name={c.name} state={c.state} small /></li>)}
              </ul>
            </Reveal>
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
            {cities.map((c) => <li key={c.slug}><CityTile slug={c.slug} name={c.name} state={c.state} small /></li>)}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <FaqWithGuide intro="Quick answers to the questions readers ask most about this topic." faqs={faqs} />
    </div>
  );
}
