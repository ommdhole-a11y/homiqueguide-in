"use client";

import {
  BadgeIndianRupee, Building2, Calculator, FileText, Handshake, Home, KeyRound, Landmark, LayoutGrid, LandPlot, Map, MapPinned, Ruler, Scale, ShieldCheck, Store, Wallet,
} from "lucide-react";

const ICONS = {
  home: Home, project: Building2, plot: LandPlot, shop: Store, all: LayoutGrid, map: Map, key: KeyRound, area: MapPinned, safe: ShieldCheck, talk: Handshake,
  emi: Landmark, budget: Wallet, loan: BadgeIndianRupee, duty: FileText, scale: Scale, ruler: Ruler, tools: Calculator,
};
export const NavIcon = ({ name, className }) => { const I = ICONS[name] || Home; return <I className={className} aria-hidden="true" />; };

export const navItem = (active) =>
  `relative inline-flex h-10 items-center gap-1 px-2.5 text-[15px] font-semibold transition-colors after:absolute after:inset-x-2.5 after:bottom-0 after:h-[3px] after:origin-left after:rounded-full after:bg-gradient-to-r after:from-primary after:to-secondary after:transition-transform after:duration-300 ${active ? "text-primary after:scale-x-100" : "text-heading after:scale-x-0 hover:text-primary hover:after:scale-x-100"}`;
