"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Plus, Building2, Calculator, CircleUserRound } from "lucide-react";
import { DASHBOARD_URL } from "@/lib/account";

// App-style bottom bar on phones, on every page.
const TABS = [
  { href: "/", label: "Home", Icon: Home, match: (p) => p === "/", fill: true },
  { href: "/properties", label: "Properties", Icon: Building2, match: (p) => /^\/(propert|new-projects|commercial-property|plots-for-sale)/.test(p), fill: true },
  { href: "/post-property", label: "Post Free", Icon: Plus, match: (p) => p.startsWith("/post-property"), post: true },
  { href: "/calculators", label: "Calculator", Icon: Calculator, match: (p) => p.startsWith("/calculators"), fill: true },
  { href: DASHBOARD_URL, label: "Profile", Icon: CircleUserRound, external: true },
];

export default function MobileTabBar() {
  const pathname = usePathname() || "/";
  return (
    <>
      <div className="h-[68px] bg-[#0b0820] lg:hidden" aria-hidden="true" />
      <nav
        className="fixed inset-x-0 bottom-0 z-40 rounded-t-2xl border-t border-slate-100 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(15,23,42,0.08)] lg:hidden"
        aria-label="Quick links"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {TABS.map(({ href, label, Icon, match, external, fill, post }) => {
            const active = match?.(pathname);
            const cls = `group relative flex flex-col items-center gap-1 pb-2.5 pt-3 text-[11px] font-medium transition-colors ${active ? "text-primary" : "text-slate-500 hover:text-heading"}`;
            const inner = (
              <>
                <span className={`absolute top-0 h-[3px] w-10 rounded-b-full bg-primary transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"}`} />
                {post ? <span className="-mt-1 flex h-7 w-10 items-center justify-center rounded-full bg-primary text-white transition-transform group-active:scale-90"><Icon className="h-5 w-5" strokeWidth={2.6} /></span> : <Icon
                  className={`h-6 w-6 transition-transform duration-200 group-active:scale-90 ${active ? "-translate-y-0.5" : ""}`}
                  strokeWidth={2.1}
                  fill={fill ? "currentColor" : "none"}
                  fillOpacity={fill ? (active ? 0.2 : 0.12) : 0}
                />}
                <span className={post ? "font-bold text-primary" : active ? "font-semibold" : ""}>{label}</span>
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
