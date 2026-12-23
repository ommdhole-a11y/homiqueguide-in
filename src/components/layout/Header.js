"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { assetUrl } from "@/lib/api";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, LayoutDashboard, Heart, MessageSquareText, Building, Bell, UserRound, LogOut, LogIn, Plus, Mic } from "lucide-react";
import { mainNav } from "@/data/navigation";
import Button from "@/components/ui/Button";
import { CityButton } from "@/components/city/CityProvider";
import { ServiceAccordion, ServicePanel } from "@/components/layout/ServiceMenu";
import { siteFetch, DASHBOARD_URL, loginUrl } from "@/lib/account";

const LISTING_ROLES = ["owner", "agent", "broker", "agency", "developer"];
const initials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("") || "U";

function Avatar({ account, size = "h-9 w-9" }) {
  const src = assetUrl(account.profile?.avatarUrl || "");
  return src ? (
    <img src={src} alt="" className={`${size} rounded-full object-cover`} />
  ) : (
    <span className={`flex ${size} items-center justify-center rounded-full bg-gradient-to-br from-primary to-indigo-500 text-sm font-bold text-white`}>
      {initials(account.name)}
    </span>
  );
}

// Dashboard shortcuts that fit the person's current role.
function menuLinks(account) {
  const lister = LISTING_ROLES.includes(account.activeRole);
  return [
    { href: "/", label: "My dashboard", Icon: LayoutDashboard },
    ...(lister
      ? [
          { href: "/properties", label: "My properties", Icon: Building },
          { href: "/leads", label: "Leads", Icon: MessageSquareText },
        ]
      : [
          { href: "/saved", label: "Saved properties", Icon: Heart },
          { href: "/enquiries", label: "My enquiries", Icon: MessageSquareText },
        ]),
    { href: "/notifications", label: "Notifications", Icon: Bell },
    { href: "/settings/profile", label: "Profile", Icon: UserRound },
  ];
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [services, setServices] = useState(false);
  const servicesRef = useRef(null);
  const [account, setAccount] = useState(undefined); // undefined = checking, null = signed out
  const menuRef = useRef(null);
  const pathname = usePathname();

  // The sign-in cookie is shared with my.homiqueguide.com.
  useEffect(() => {
    siteFetch("/account/me")
      .then((r) => setAccount(r.data))
      .catch(() => setAccount(null));
  }, []);
  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
    setServices(false);
  }, [pathname]);
  useEffect(() => {
    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
      if (servicesRef.current && !servicesRef.current.contains(e.target)) setServices(false);
    };
    const esc = (e) => e.key === "Escape" && (setMenuOpen(false), setServices(false));
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  const logout = async () => {
    await siteFetch("/account/logout", { method: "POST" }).catch(() => {});
    setAccount(null);
    setMenuOpen(false);
    setMobileOpen(false);
  };
  const login = () => {
    window.location.href = loginUrl(typeof window !== "undefined" ? window.location.href : "");
  };
  const postHref = "/post-property"; // PostPropertyLinks opens the form, login or sign-up

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Homique India home">
          <img src="/logo.svg" alt="Homique" width="148" height="48" className="h-8 w-auto sm:h-11" />
          <span className="hidden rounded-md sm:inline bg-primary-light px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">India</span>
        </Link>
        <CityButton />
        </div>

        <nav className="hidden items-center gap-5 whitespace-nowrap xl:flex" aria-label="Main">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${(item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href)) ? "text-primary" : "text-body"}`}
            >
              {item.label}
            </Link>
          ))}
          <div className="relative" ref={servicesRef} onMouseLeave={() => setServices(false)}>
            <button type="button" aria-expanded={services} aria-haspopup="true" onMouseEnter={() => setServices(true)} onClick={() => setServices(true)} className={`inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary ${services ? "text-primary" : "text-body"}`}>
              Services <ChevronDown className={`h-4 w-4 transition ${services ? "rotate-180" : ""}`} />
            </button>
            {services && <div className="fixed inset-x-0 top-[60px] z-50 mx-auto w-fit pt-3 lg:top-[56px]"><ServicePanel /></div>}
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap lg:gap-3">
          <Button href={postHref} variant="outline" size="sm" className="hidden sm:inline-flex">
            Post Property
            <span className="rounded bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none text-white">Free</span>
          </Button>

          {account === undefined ? (
            <span className="h-9 w-9 animate-pulse rounded-full bg-slate-100 lg:w-24" aria-hidden="true" />
          ) : account ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 rounded-full border border-slate-200 py-1 pl-1 pr-2 transition hover:border-primary/40 hover:bg-primary-light/40"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label="Account menu"
              >
                <Avatar account={account} size="h-8 w-8" />
                <span className="hidden max-w-[110px] truncate text-sm font-semibold text-heading sm:block">{account.name.split(/\s+/)[0]}</span>
                <ChevronDown className={`h-4 w-4 text-muted transition ${menuOpen ? "rotate-180" : ""}`} />
              </button>
              {menuOpen && (
                <div role="menu" className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl">
                  <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3">
                    <Avatar account={account} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-heading">{account.name}</p>
                      <p className="truncate text-xs text-muted">{account.email || account.phone}</p>
                    </div>
                  </div>
                  {menuLinks(account).map(({ href, label, Icon }) => (
                    <a key={href} role="menuitem" href={`${DASHBOARD_URL}${href}`} className="flex items-center gap-3 px-4 py-2.5 text-sm text-body hover:bg-primary-light hover:text-primary">
                      <Icon className="h-4 w-4" /> {label}
                    </a>
                  ))}
                  <button type="button" role="menuitem" onClick={logout} className="flex w-full items-center gap-3 border-t border-slate-100 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                    <LogOut className="h-4 w-4" /> Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={login}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-white shadow-sm shadow-primary/20 transition hover:bg-primary-hover lg:px-4"
            >
              <LogIn className="hidden h-4 w-4 sm:block" /> Login
            </button>
          )}

          <button
            type="button"
            className="rounded-lg p-2 text-body xl:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100vh-64px)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-4 xl:hidden">
          {account && (
            <a href={DASHBOARD_URL} className="mb-3 flex items-center gap-3 rounded-2xl bg-primary-light/60 p-3">
              <Avatar account={account} size="h-10 w-10" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-heading">{account.name}</p>
                <p className="text-xs font-medium text-primary">Open my dashboard →</p>
              </div>
            </a>
          )}
          <nav className="flex flex-col gap-1" aria-label="Main">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-primary-light hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3"><ServiceAccordion /></div>
          {account && (
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
              {menuLinks(account).slice(1).map(({ href, label, Icon }) => (
                <a key={href} href={`${DASHBOARD_URL}${href}`} className="flex items-center gap-2 rounded-xl border border-slate-100 px-3 py-2.5 text-sm text-body">
                  <Icon className="h-4 w-4 text-primary" /> {label}
                </a>
              ))}
            </div>
          )}
          <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
            <Button href={postHref} size="sm">
              <Plus className="h-4 w-4" /> Post property free
            </Button>
            <Link href="/list-property-with-ai" className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-3 py-2.5 text-sm font-bold text-white">
              <Mic className="h-4 w-4" /> List by voice
            </Link>
            {account ? (
              <button type="button" onClick={logout} className="rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50">
                Log out
              </button>
            ) : (
              <Button onClick={login} variant="outline" size="sm">
                <LogIn className="h-4 w-4" /> Login / Sign up
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
