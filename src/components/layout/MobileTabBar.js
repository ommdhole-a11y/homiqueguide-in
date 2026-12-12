"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Building2, Calculator, Heart, CircleUserRound } from "lucide-react";
import { DASHBOARD_URL } from "@/lib/account";

// App-style bottom bar on phones. Hidden on a property page, where the
// Call / WhatsApp / Enquire bar takes its place.
const TABS = [
  { href: "/", label: "Home", Icon: Home, match: (p) => p === "/" },
  { href: "/properties", label: "Properties", Icon: Building2, match: (p) => p.startsWith("/properties") },
  { href: "/calculators", label: "Calculator", Icon: Calculator, match: (p) => p.startsWith("/calculators") },
  { href: `${DASHBOARD_URL}/saved`, label: "Saved", Icon: Heart, external: true },
  { href: DASHBOARD_URL, label: "Account", Icon: CircleUserRound, external: true },
];

export default function MobileTabBar() {
  const pathname = usePathname() || "/";
  if (/^\/properties\/[^/]+$/.test(pathname)) return null;
  return (
    <>
      <div className="h-16 lg:hidden" aria-hidden="true" />
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(15,23,42,0.06)] backdrop-blur lg:hidden" aria-label="Quick links">
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {TABS.map(({ href, label, Icon, match, external }) => {
            const active = match?.(pathname);
            const cls = `relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold transition-colors ${active ? "text-primary" : "text-muted"}`;
            const inner = (
              <>
                {active && <span className="absolute top-0 h-[3px] w-8 rounded-b-full bg-primary" />}
                <Icon className={`h-[22px] w-[22px] transition-transform ${active ? "scale-110" : ""}`} strokeWidth={active ? 2.4 : 2} />
                {label}
              </>
            );
            return external ? (
              <a key={label} href={href} className={cls}>{inner}</a>
            ) : (
              <Link key={label} href={href} className={cls} aria-current={active ? "page" : undefined}>{inner}</Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
