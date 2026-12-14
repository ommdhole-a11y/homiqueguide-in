import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";

// Gradient page header shared by the blog and News & Insights pages.
export default function BlogHero({ crumb, eyebrow, title, highlight, children }) {
  return (
    <section className="relative isolate overflow-hidden px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-12">
      <div className="gradient-hero absolute inset-0 -z-10" />
      <div className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -right-20 top-10 -z-10 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
      <div className="mx-auto max-w-6xl text-center">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center gap-1 text-xs text-muted">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={13} />
          <span className="font-semibold text-heading">{crumb}</span>
        </nav>
        <div className="mx-auto max-w-3xl motion-safe:animate-[fadeUp_0.6s_ease-out_both]">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold tracking-wide text-primary shadow-sm ring-1 ring-primary/10 backdrop-blur">
            <Sparkles size={14} /> {eyebrow}
          </span>
          <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-heading text-balance sm:text-5xl">
            {title} <span className="bg-gradient-to-r from-primary via-secondary to-brand-blue bg-clip-text text-transparent">{highlight}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-body sm:text-base">{children}</p>
        </div>
      </div>
    </section>
  );
}
