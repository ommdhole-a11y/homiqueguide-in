"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { History, Heart, MessageSquareText, Bell, Building2, MapPin, Trash2, ArrowRight } from "lucide-react";
import { readRecent, clearRecent } from "@/lib/recent";
import { imageSmall } from "@/lib/api";
import { DASHBOARD_URL } from "@/lib/account";

const PURPOSE = { sale: "For sale", rent: "For rent", project: "New project" };
const ago = (t) => {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hr ago`;
  const d = Math.round(h / 24);
  return `${d} day${d > 1 ? "s" : ""} ago`;
};

export default function ActivityView() {
  const [recent, setRecent] = useState(null);
  useEffect(() => setRecent(readRecent()), []);

  const shortcuts = [
    { href: `${DASHBOARD_URL}/saved`, label: "Saved", Icon: Heart, tone: "bg-rose-50 text-rose-600" },
    { href: `${DASHBOARD_URL}/enquiries`, label: "Enquiries", Icon: MessageSquareText, tone: "bg-primary-light text-primary" },
    { href: `${DASHBOARD_URL}/notifications`, label: "Alerts", Icon: Bell, tone: "bg-amber-50 text-amber-600" },
  ];

  return (
    <section className="min-h-[70vh] bg-slate-50/70 pb-12 pt-6 sm:pt-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">My activity</h1>
        <p className="mt-1 text-sm text-muted">Pick up where you left off.</p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {shortcuts.map(({ href, label, Icon, tone }) => (
            <a key={label} href={href} className="animate-pop-in flex flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-white p-4 text-sm font-semibold text-heading shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <span className={`flex h-11 w-11 items-center justify-center rounded-full ${tone}`}><Icon className="h-5 w-5" /></span>
              {label}
            </a>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold text-heading"><History className="h-5 w-5 text-primary" /> Recently viewed</h2>
          {recent?.length > 0 && (
            <button type="button" onClick={() => { clearRecent(); setRecent([]); }} className="inline-flex items-center gap-1 text-xs font-semibold text-muted hover:text-red-600">
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
          )}
        </div>

        {recent === null ? (
          <div className="mt-4 space-y-3">{[0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-white" />)}</div>
        ) : recent.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center">
            <Building2 className="mx-auto h-10 w-10 text-primary/40" />
            <p className="mt-3 font-semibold text-heading">No properties viewed yet</p>
            <p className="mt-1 text-sm text-muted">Properties you open will show up here.</p>
            <Link href="/properties" className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white">Browse properties <ArrowRight className="h-4 w-4" /></Link>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {recent.map((p, i) => (
              <li key={p.slug} className="animate-pop-in" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                <Link href={`/properties/${p.slug}`} className="flex gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    {p.cover ? <img src={imageSmall(p.cover)} alt="" className="h-full w-full object-cover" loading="lazy" /> : <Building2 className="absolute inset-0 m-auto h-8 w-8 text-primary/30" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-primary">{PURPOSE[p.purpose] || "Property"}</p>
                    <p className="line-clamp-1 font-bold text-heading">{p.title}</p>
                    {p.place && <p className="mt-0.5 flex items-center gap-1 text-xs text-muted"><MapPin className="h-3 w-3" /> {p.place}</p>}
                    <div className="mt-1 flex items-center justify-between">
                      <p className="text-sm font-extrabold text-heading">{p.price}</p>
                      <p className="text-[11px] text-muted">{ago(p.at)}</p>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
