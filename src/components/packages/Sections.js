import Link from "next/link";
import { ArrowRight, Building2, Home, KeyRound } from "lucide-react";
import Reveal from "@/components/home/Reveal";
import { AUDIENCE, AUDIENCES, packagePath } from "@/data/packages";

export function Heading({ title, text, light }) {
  return (
    <Reveal className="max-w-2xl">
      <h2 className={`text-balance text-2xl font-extrabold tracking-tight sm:text-3xl ${light ? "!text-white" : "text-heading"}`}>{title}</h2>
      {text && <p className={`mt-2 text-sm leading-6 sm:text-base ${light ? "text-white/80" : "text-body"}`}>{text}</p>}
    </Reveal>
  );
}
export const Wrap = ({ id, className = "", children }) => <section id={id} className={`scroll-mt-20 py-14 md:py-20 ${className}`}><div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div></section>;

export function Steps({ title, items }) {
  return (
    <Wrap className="bg-slate-50">
      <Heading title={title} />
      <ol className={`mt-10 grid gap-8 ${items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
        {items.map(([t, d], i) => (
          <Reveal as="li" key={t} delay={i * 90} className="relative flex gap-4 md:block">
            {i < items.length - 1 && <span aria-hidden="true" className="absolute left-6 top-12 h-[calc(100%-1rem)] w-px bg-primary/20 md:left-14 md:top-6 md:h-px md:w-[calc(100%-2rem)]" />}
            <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-extrabold text-white shadow-lg shadow-primary/25">{i + 1}</span>
            <div className="md:mt-5"><h3 className="font-bold text-heading">{t}</h3><p className="mt-1 text-sm leading-6 text-body">{d}</p></div>
          </Reveal>
        ))}
      </ol>
    </Wrap>
  );
}

const WHO = { owner: Home, agent: KeyRound, developer: Building2 };
export function Categories({ title = "Which one are you?", text, plans = [] }) {
  return (
    <Wrap id="categories">
      <Heading title={title} text={text} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {AUDIENCES.map((k, i) => {
          const Icon = WHO[k];
          const a = AUDIENCE[k];
          const prices = plans.filter((p) => p.audience === k && p.price > 0).map((p) => p.price);
          return (
            <Reveal key={k} delay={i * 60}>
              <Link href={packagePath(k)} className="group flex h-full items-start gap-5 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white"><Icon className="h-7 w-7" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-extrabold text-heading">{a.label}</span>
                  <span className="mt-1 block text-sm leading-6 text-body">{a.tagline}</span>
                  <span className="mt-3 flex items-center justify-between text-sm font-bold text-primary"><span>{prices.length ? `From ₹${Math.min(...prices).toLocaleString("en-IN")}` : k === "developer" ? "Written quote" : "Free to start"}</span><ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" /></span>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Wrap>
  );
}

export function FinalCta({ title, text, children }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div className="vh-bg relative overflow-hidden rounded-[2rem] px-6 py-12 text-center text-white sm:px-12">
        <span aria-hidden="true" className="vh-orb pointer-events-none absolute -left-10 -top-16 h-56 w-56 rounded-full bg-fuchsia-500/30 blur-3xl" />
        <h2 className="relative mx-auto max-w-2xl text-balance text-2xl font-extrabold !text-white sm:text-3xl">{title}</h2>
        <p className="relative mx-auto mt-3 max-w-xl text-white/85">{text}</p>
        <div className="relative mt-6 flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </div>
  );
}
export const whiteBtn = "btn-shine inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary";
export const glassBtn = "inline-flex items-center gap-2 rounded-xl bg-white/15 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/30 hover:bg-white/25";

export function LeadRules({ rules }) {
  if (!rules) return null;
  return (
    <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-extrabold text-heading">How package leads work</h3>
      <dl className="mt-4 grid gap-5 text-sm leading-6 md:grid-cols-3">
        {[["What counts as a lead", rules.definition], ["How leads arrive", rules.delivery], ["If the number is not reached", rules.unused]].map(([t, d]) => <div key={t}><dt className="font-bold text-heading">{t}</dt><dd className="mt-1 whitespace-pre-line text-body">{d}</dd></div>)}
      </dl>
      <p className="mt-4 text-sm text-body">You can report a wrong lead within {rules.reportDays} days.</p>
    </div>
  );
}
