"use client";

import {
  BadgeIndianRupee, Building2, Calculator, FileText, Handshake, History, Home, Info, KeyRound, Landmark, LayoutGrid, LandPlot, Map, MapPinned, Megaphone, Newspaper, Phone, Ruler, Scale, ShieldCheck, Store, Wallet,
} from "lucide-react";

const ICONS = {
  home: Home, project: Building2, plot: LandPlot, shop: Store, all: LayoutGrid, map: Map, key: KeyRound, area: MapPinned, safe: ShieldCheck, talk: Handshake,
  emi: Landmark, budget: Wallet, loan: BadgeIndianRupee, duty: FileText, scale: Scale, ruler: Ruler, tools: Calculator,
  news: Newspaper, about: Info, advertise: Megaphone, activity: History, phone: Phone,
};
export const NavIcon = ({ name, className }) => { const I = ICONS[name] || Home; return <I className={className} aria-hidden="true" />; };

export const navItem = (active) =>
  `relative inline-flex h-10 items-center gap-1.5 px-2.5 text-[15px] font-semibold transition-colors after:absolute after:inset-x-2.5 after:bottom-0 after:h-[3px] after:origin-left after:rounded-full after:bg-gradient-to-r after:from-primary after:to-secondary after:transition-transform after:duration-300 ${active ? "text-primary after:scale-x-100" : "text-heading after:scale-x-0 hover:text-primary hover:after:scale-x-100"}`;

// "Advertise with us": navy and white, so it stands apart from the links and from the purple Post Property button.
export const advertiseBtn = "group inline-flex items-center gap-2 rounded-full border border-brand-deep/25 bg-white font-bold text-brand-deep transition hover:border-brand-deep hover:bg-slate-50";
export const AdvertiseIcon = ({ className = "h-7 w-7" }) => <span className={`flex shrink-0 items-center justify-center rounded-full bg-brand-deep text-white transition-transform duration-300 group-hover:-rotate-12 motion-reduce:transform-none ${className}`}><Megaphone className="h-4 w-4" aria-hidden="true" /></span>;
