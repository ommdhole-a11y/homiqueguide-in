import Link from "next/link";
import { CheckCircle2, ChevronRight, ShieldCheck, Sparkles, Zap } from "lucide-react";

const CHIP_ICONS = [Zap, CheckCircle2, ShieldCheck];

// The hero of every calculator page: the tool's name as the big gradient line
// and a plain search phrase under it, both inside the H1. The calculator card
// that follows sits over its lower edge (use -mt-20 sm:-mt-24 on it).
export default function CalcHero({ name, crumb = name, tag, line, lead, chips, Left, Right }) {
  return (
    <section className="relative isolate overflow-hidden px-4 pb-28 pt-10 sm:px-6 sm:pb-32 sm:pt-14">
      <div className="gradient-hero absolute inset-0 -z-10" />
      <div className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -right-20 top-10 -z-10 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
      <span aria-hidden="true" className="absolute left-[8%] top-40 hidden rounded-2xl bg-white p-3 text-primary shadow-lg shadow-primary/10 motion-safe:animate-[floaty_6s_ease-in-out_infinite] lg:block"><Left size={26} /></span>
      <span aria-hidden="true" className="absolute right-[9%] top-28 hidden rounded-2xl bg-white p-3 text-amber-500 shadow-lg shadow-primary/10 motion-safe:animate-[floaty_7s_ease-in-out_1s_infinite] lg:block"><Right size={26} /></span>
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center justify-center gap-1 text-xs text-muted">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={13} />
          <Link href="/calculators" className="hover:text-primary">Calculators</Link>
          <ChevronRight size={13} />
          <span className="font-semibold text-heading">{crumb}</span>
        </nav>
        <div className="mx-auto max-w-4xl text-center motion-safe:animate-[fadeUp_0.6s_ease-out_both]">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wide text-primary shadow-sm ring-1 ring-primary/10 backdrop-blur"><Sparkles size={14} className="shrink-0" /> {tag}</span>
          <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-heading text-balance sm:text-5xl lg:text-[56px]">
            <span className="bg-gradient-to-r from-primary via-secondary to-brand-blue bg-clip-text text-transparent">{name}</span>{" "}
            <span className="mt-2 block text-2xl font-bold text-heading sm:text-3xl lg:text-4xl">{line}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-body sm:text-base">{lead}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2 text-xs font-semibold text-heading sm:gap-3 sm:text-sm">
            {chips.map((text, i) => {
              const Icon = CHIP_ICONS[i % 3];
              return <li key={text} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-sm ring-1 ring-slate-100"><Icon size={15} className="text-primary" /> {text}</li>;
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
