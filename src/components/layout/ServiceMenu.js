"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronDown, Mic, Phone, Search } from "lucide-react";
import { serviceMenu } from "@/data/navigation";
import { dealHref } from "@/lib/deals";
import { useCity } from "@/components/city/CityProvider";

export const linkHref = (l, city) => (l.deal ? dealHref(l.deal, city?.slug) : l.href);

function MenuSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`); }} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 focus-within:border-primary">
      <Search className="h-4 w-4 text-muted" />
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search homes" placeholder="2BHK rent under 20,000" className="w-full bg-transparent py-2.5 text-sm outline-none" />
      <button type="submit" aria-label="Search" className="text-primary"><ArrowRight className="h-4 w-4" /></button>
    </form>
  );
}

function Promo() {
  return (
    <div className="flex h-full flex-col gap-3 bg-gradient-to-br from-primary to-secondary p-5 text-white">
      <p className="text-lg font-extrabold leading-snug">Sell or rent faster</p>
      <p className="whitespace-normal text-sm leading-6 text-white/85">Post your property free. Our team checks it, then buyers and tenants contact you.</p>
      <Link href="/post-property" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-primary">Post property free <ArrowRight className="h-4 w-4" /></Link>
      <Link href="/list-property-with-ai" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-bold ring-1 ring-white/30 hover:bg-white/25"><Mic className="h-4 w-4" /> List by voice</Link>
      <a href="tel:+918878025649" className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-white/90 hover:text-white"><Phone className="h-4 w-4" /> +91 8878025649</a>
    </div>
  );
}

const Groups = ({ section, city }) => section.groups.map((g) => (
  <div key={g.title}>
    <p className="text-xs font-bold uppercase tracking-wider text-muted">{g.title}</p>
    <ul className="mt-2.5 space-y-0.5">{g.links.map((l) => <li key={l.label}><Link href={linkHref(l, city)} {...(l.info ? { "data-info": "" } : {})} className="-mx-2 block rounded-lg px-2 py-1.5 text-[15px] font-medium text-heading hover:bg-primary-light hover:text-primary">{l.label}</Link></li>)}</ul>
  </div>
));

const Tag = ({ children }) => <span className="rounded bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none text-white">{children}</span>;

// Desktop: list of sections on the left, links in the middle, post property on the right.
export function ServicePanel() {
  const { city } = useCity();
  const [on, setOn] = useState(serviceMenu[0].key);
  const section = serviceMenu.find((s) => s.key === on);
  return (
    <div className="grid w-[860px] max-w-[calc(100vw-2rem)] grid-cols-[210px_minmax(0,1fr)_230px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15">
      <ul className="border-r border-slate-100 bg-slate-50 py-2">
        {serviceMenu.map((s) => (
          <li key={s.key}><button type="button" onMouseEnter={() => setOn(s.key)} onFocus={() => setOn(s.key)} onClick={() => setOn(s.key)} aria-expanded={on === s.key} className={`flex w-full items-center gap-2 border-l-[3px] px-4 py-2.5 text-left text-sm font-semibold ${on === s.key ? "border-primary bg-white text-primary" : "border-transparent text-heading"}`}>{s.label}{s.tag && <Tag>{s.tag}</Tag>}</button></li>
        ))}
      </ul>
      <div className="flex min-h-[340px] flex-col p-6"><div className="grid grid-cols-2 gap-6"><Groups section={section} city={city} /></div><div className="mt-auto pt-6"><MenuSearch /></div></div>
      <Promo />
    </div>
  );
}

// Phones: the same sections as an accordion.
export function ServiceAccordion() {
  const { city } = useCity();
  const [on, setOn] = useState("");
  return (
    <div>
      <MenuSearch />
      <ul className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-100">
        {serviceMenu.map((s) => (
          <li key={s.key}>
            <button type="button" aria-expanded={on === s.key} onClick={() => setOn(on === s.key ? "" : s.key)} className={`flex w-full items-center gap-2 px-4 py-3 text-left text-sm font-semibold ${on === s.key ? "text-primary" : "text-heading"}`}>{s.label}{s.tag && <Tag>{s.tag}</Tag>}<ChevronDown className={`ml-auto h-4 w-4 transition ${on === s.key ? "rotate-180" : ""}`} /></button>
            {on === s.key && <div className="grid gap-4 px-4 pb-4 sm:grid-cols-2"><Groups section={s} city={city} /></div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
