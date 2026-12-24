"use client";

import Link from "next/link";
import {
  BadgeIndianRupee, Building2, Calculator, ChevronDown, FileText, Handshake, Home, KeyRound, Landmark, LayoutGrid, LandPlot, Map, MapPinned, Ruler, Scale, ShieldCheck, Store, Wallet,
} from "lucide-react";
import { useCity } from "@/components/city/CityProvider";
import { linkHref } from "./ServiceMenu";

const ICONS = {
  home: Home, project: Building2, plot: LandPlot, shop: Store, all: LayoutGrid, map: Map, key: KeyRound, area: MapPinned, safe: ShieldCheck, talk: Handshake,
  emi: Landmark, budget: Wallet, loan: BadgeIndianRupee, duty: FileText, scale: Scale, ruler: Ruler, tools: Calculator,
};
export const NavIcon = ({ name, className }) => { const I = ICONS[name] || Home; return <I className={className} aria-hidden="true" />; };

export const navItem = (active) =>
  `relative inline-flex h-10 items-center gap-1 px-2.5 text-[15px] font-semibold transition-colors after:absolute after:inset-x-2.5 after:bottom-0 after:h-[3px] after:origin-left after:rounded-full after:bg-gradient-to-r after:from-primary after:to-secondary after:transition-transform after:duration-300 xl:px-4 xl:after:inset-x-4 ${active ? "text-primary after:scale-x-100" : "text-heading after:scale-x-0 hover:text-primary hover:after:scale-x-100"}`;

// One menu of the top bar. The links stay in the page's HTML while closed.
export default function NavMenu({ item, active, open, setOpen }) {
  const { city } = useCity();
  const id = `menu-${item.key}`;
  return (
    <li className="relative" onMouseEnter={() => setOpen(item.key)} onMouseLeave={() => setOpen("")}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(item.key)} className={navItem(active || open)}>
        {item.label} <ChevronDown aria-hidden="true" className={`h-4 w-4 opacity-60 transition ${open ? "rotate-180" : ""}`} />
      </button>
      <div id={id} className={`absolute left-0 top-full z-50 pt-3 ${open ? "block animate-[fadeUp_.18s_ease-out_both]" : "hidden"}`}>
        <div className="w-[560px] rounded-3xl border border-slate-100 bg-white p-3 shadow-[0_30px_60px_-20px_rgba(27,20,102,.35)]">
          <ul className="grid grid-cols-2 gap-1">
            {item.menu.map((l) => (
              <li key={l.label}>
                <Link href={linkHref(l, city)} onClick={() => setOpen("")} className="group flex items-start gap-3 rounded-2xl p-3 transition hover:bg-primary-light/70">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white"><NavIcon name={l.icon} className="h-5 w-5" /></span>
                  <span className="min-w-0"><span className="block text-sm font-bold text-heading group-hover:text-primary">{l.label}</span><span className="mt-0.5 block whitespace-normal text-xs leading-5 text-muted">{l.text}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}
