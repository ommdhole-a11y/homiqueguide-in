import Link from "next/link";
import { ArrowRight, Building2, CalendarCheck, Handshake, Home, KeyRound, PhoneCall, UserPlus } from "lucide-react";
import Reveal from "@/components/home/Reveal";
import { AUDIENCE, AUDIENCES, packagePath } from "@/data/packages";
import { ICONS } from "./icons";

export function Heading({ title, text, light }) {
  return (
    <Reveal className="max-w-2xl">
      <h2 className={`text-balance text-2xl font-extrabold tracking-tight sm:text-3xl ${light ? "!text-white" : "text-heading"}`}>{title}</h2>
      {text && <p className={`mt-2 text-sm leading-6 sm:text-base ${light ? "text-white/80" : "text-body"}`}>{text}</p>}
    </Reveal>
  );
}
export const Wrap = ({ id, className = "", children }) => <section id={id} className={`scroll-mt-20 py-14 md:py-20 ${className}`}><div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div></section>;

// One tall card and rows beside it, so six points do not read as six equal boxes.
export function Benefits({ title, text, items }) {
  const [first, ...rest] = items;
  const Icon = ICONS[first[0]];
  return (
    <Wrap>
      <Heading title={title} text={text} />
      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-7 text-white">
          <span aria-hidden="true" className="absolute -bottom-10 -right-8 opacity-15"><Icon className="h-48 w-48" /></span>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20"><Icon className="h-6 w-6" /></span>
          <h3 className="mt-6 text-2xl font-extrabold !text-white">{first[1]}</h3>
          <p className="mt-2 leading-7 text-white/85">{first[2]}</p>
        </Reveal>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {rest.map(([k, t, d], i) => { const I = ICONS[k]; return (
            <Reveal as="li" key={t} delay={i * 60} className="flex gap-4 border-b border-slate-100 py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary"><I className="h-5 w-5" /></span>
              <span><span className="block font-bold text-heading">{t}</span><span className="mt-1 block text-sm leading-6 text-body">{d}</span></span>
            </Reveal>
          ); })}
        </ul>
      </div>
    </Wrap>
  );
}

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

const WHO = { owner: Home, agent: KeyRound, developer: Building2, partner: Handshake };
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

// A drawing of the real dashboard board, with made-up entries that say so.
const BOARD = [
  [UserPlus, "New", [["2 BHK, Baner", "Budget ₹85 lakh"], ["Shop, Wakad", "To rent"]]],
  [PhoneCall, "Contacted", [["3 BHK, Hinjewadi", "Call again on Friday"]]],
  [CalendarCheck, "Site visit", [["Plot, Talegaon", "Saturday, 11 am"]]],
];
export function CrmPreview() {
  return (
    <Wrap className="bg-[#120D45]">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div>
          <Heading light title="Every lead moves forward, or you know why" text="Package leads and enquiries from your own listings land on one board. Open a lead to call, add a note, set the next follow-up or book a visit." />
          <ul className="mt-6 space-y-3 text-sm text-white/85">
            {["Reminder on the day of a follow-up", "Notes and history on each client", "Download your leads as a spreadsheet"].map((x) => <li key={x} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-300" />{x}</li>)}
          </ul>
        </div>
        <Reveal>
          <figure className="rounded-3xl bg-white/[.07] p-4 ring-1 ring-white/15 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-3">
              {BOARD.map(([Icon, name, cards]) => (
                <div key={name} className="rounded-2xl bg-white/[.07] p-3">
                  <p className="flex items-center gap-2 text-sm font-bold text-white"><Icon className="h-4 w-4 text-fuchsia-300" /> {name}</p>
                  <div className="mt-3 space-y-2">{cards.map(([t, d]) => <div key={t} className="rounded-xl bg-white p-3 shadow"><p className="text-sm font-bold text-heading">{t}</p><p className="mt-0.5 text-xs text-muted">{d}</p></div>)}</div>
                </div>
              ))}
            </div>
            <figcaption className="mt-4 text-center text-xs text-white/60">Example entries, to show how the lead board works.</figcaption>
          </figure>
        </Reveal>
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
