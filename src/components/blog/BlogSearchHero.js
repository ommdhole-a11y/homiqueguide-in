import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { imageSmall } from "@/lib/api";

// Photo header for the blog pages: dark overlay, centred title, a search box that
// sends readers to the guide list (/blog?q=...#guides), and topic links below.
export default function BlogSearchHero({ crumbs = [], title, subtitle, image, categories = [], active = "" }) {
  const pill = (on) =>
    `shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${on ? "bg-primary text-white shadow-md shadow-primary/30" : "bg-white text-heading shadow-sm ring-1 ring-slate-200 hover:text-primary hover:ring-primary/40"}`;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-deep px-4 pb-20 pt-8 sm:px-6 sm:pb-24 sm:pt-10">
        {image && (
          <img src={imageSmall(image)} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover opacity-45 blur-[6px]" />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#120c3a]/90 via-[#1b1466]/80 to-[#3b2a8f]/95" />
        <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-secondary/30 blur-3xl" />

        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-1 text-xs text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            {crumbs.map(([label, href]) => (
              <span key={label} className="flex items-center gap-1">
                <ChevronRight size={13} />
                {href ? <Link href={href} className="hover:text-white">{label}</Link> : <span className="font-semibold text-white">{label}</span>}
              </span>
            ))}
          </nav>

          <div className="mx-auto mt-10 max-w-3xl text-center motion-safe:animate-[fadeUp_0.6s_ease-out_both] sm:mt-14">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white text-balance sm:text-5xl">{title}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-medium leading-7 text-white/85 sm:text-lg">{subtitle}</p>
          </div>

          <form action="/blog" method="get" role="search" className="mx-auto mt-8 flex max-w-3xl items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-2xl shadow-black/30 sm:mt-10 sm:p-2 sm:pl-7">
            <label htmlFor="blog-search" className="sr-only">Search the blog</label>
            <Search className="h-5 w-5 shrink-0 text-muted sm:hidden" />
            <input
              id="blog-search"
              type="search"
              name="q"
              placeholder="Search guides, e.g. stamp duty, RERA, home loan"
              className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-heading outline-none placeholder:text-muted sm:text-base"
            />
            <button type="submit" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-primary-hover sm:px-7 sm:text-base">
              <Search className="hidden h-5 w-5 sm:block" /> Search
            </button>
          </form>
        </div>
      </section>

      {categories.length > 0 && (
        <nav aria-label="Blog topics" className="border-b border-slate-100 bg-primary-light/40 px-4 py-5 sm:px-6">
          <div className="mx-auto flex max-w-6xl gap-3 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:justify-center [&::-webkit-scrollbar]:hidden">
            <Link href="/blog" className={pill(!active)} aria-current={!active ? "page" : undefined}>All</Link>
            {categories.map((c) => (
              <Link key={c.slug} href={`/blog/${c.slug}`} className={pill(active === c.slug)} aria-current={active === c.slug ? "page" : undefined}>
                {c.name}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}
