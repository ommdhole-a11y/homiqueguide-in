import Link from "next/link";
import { ChevronRight } from "lucide-react";

// Hero for the tool pages: gradient background, one highlighted phrase, a
// visual on the right (children, "bare" when it has its own frame) and room for a form or buttons (action).
export default function ToolHero({ crumb, parents = [], eyebrow, Icon, before, highlight, after = "", lead, action, children, bare }) {
  return (
    <section className="vh-bg relative overflow-hidden text-white">
      <span aria-hidden="true" className="vh-orb pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/35 blur-3xl" />
      <span aria-hidden="true" className="vh-orb vh-orb-2 pointer-events-none absolute -bottom-28 right-10 h-80 w-80 rounded-full bg-sky-400/25 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 lg:px-8">
        <nav className="flex flex-wrap items-center gap-1 text-xs text-white/70 sm:text-sm" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-white">Home</Link>
          {parents.map(([label, href]) => (
            <span key={href} className="flex items-center gap-1"><ChevronRight className="h-3.5 w-3.5" /><Link href={href} className="hover:text-white">{label}</Link></span>
          ))}
          <ChevronRight className="h-3.5 w-3.5" /><span className="text-white">{crumb}</span>
        </nav>
        <div className={`mt-6 grid grid-cols-1 items-center gap-10 ${children ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" : ""}`}>
          <div className="min-w-0">
            <p className="inline-flex animate-[fadeUp_.5s_ease-out_both] items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold ring-1 ring-white/25 backdrop-blur"><Icon className="h-3.5 w-3.5" /> {eyebrow}</p>
            <h1 className="mt-4 animate-[fadeUp_.6s_.05s_ease-out_both] font-display text-[2rem] font-semibold leading-[1.12] tracking-tight !text-white text-balance sm:text-4xl lg:text-[2.9rem]">
              {before} <span className="vh-shine inline-block bg-clip-text pb-[0.14em] text-transparent">{highlight}</span> {after}
            </h1>
            <p className="mt-4 max-w-2xl animate-[fadeUp_.6s_.12s_ease-out_both] text-sm leading-relaxed text-white/85 sm:text-base">{lead}</p>
            {action && <div className="mt-6 animate-[fadeUp_.6s_.18s_ease-out_both]">{action}</div>}
          </div>
          {children && bare && <div className="min-w-0 py-2">{children}</div>}
          {children && !bare && <div className="vh-float min-w-0 rounded-[1.75rem] border border-white/15 bg-white/10 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl">{children}</div>}
        </div>
      </div>
    </section>
  );
}
