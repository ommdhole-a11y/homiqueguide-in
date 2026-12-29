"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { assetUrl } from "@/lib/api";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, LayoutDashboard, Heart, MessageSquareText, Building, Bell, UserRound, LogOut, LogIn, Plus, Mic, Search } from "lucide-react";
import { mainNav, phoneNav, quickNav } from "@/data/navigation";
import Button from "@/components/ui/Button";
import { AdvertiseIcon, NavIcon, advertiseBtn, navItem } from "@/components/layout/NavMenu";
import { CityButton, useCity } from "@/components/city/CityProvider";
import { ServiceAccordion, ServicePanel, linkHref } from "@/components/layout/ServiceMenu";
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
  const [nav, setNav] = useState(""); // "services" while that menu is open
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const { city } = useCity();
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
    setNav("");
  }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // The page behind the phone menu stays still.
  useEffect(() => {
    if (!mobileOpen) return undefined;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);
  useEffect(() => {
    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
      if (navRef.current && !navRef.current.contains(e.target)) setNav("");
    };
    const esc = (e) => e.key === "Escape" && (setMenuOpen(false), setNav(""), setMobileOpen(false));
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
    <header className={`sticky top-0 z-50 border-b bg-white transition-shadow duration-300 ${scrolled ? "border-transparent shadow-[0_8px_30px_-12px_rgba(27,20,102,.25)]" : "border-slate-100"}`}>
      <div className="mx-auto flex h-[60px] max-w-[1400px] items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:h-[72px] lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3 2xl:flex-1 2xl:gap-4">
        <Link href="/" className="shrink-0" aria-label="HomiqueGuide India home">
          <img src="/logo.svg" alt="" width="148" height="48" className="h-10 w-auto sm:h-11 lg:h-12 2xl:h-[52px]" />
        </Link>
        <CityButton />
        </div>

        <nav ref={navRef} className="hidden whitespace-nowrap xl:block" aria-label="Main" onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setNav(""); }}>
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) => {
              if (item.key === "services") {
                const open = nav === "services";
                return (
                  <li key={item.key} onMouseEnter={() => setNav("services")} onMouseLeave={() => setNav("")}>
                    <button type="button" aria-expanded={open} onClick={() => setNav("services")} className={navItem(open)}>
                      <NavIcon name={item.icon} className="h-[18px] w-[18px]" /> {item.label} <ChevronDown aria-hidden="true" className={`-ml-0.5 h-4 w-4 opacity-60 transition ${open ? "rotate-180" : ""}`} />
                    </button>
                    {open && <div className="absolute inset-x-0 top-[56px] z-50 mx-auto w-fit pt-4"><ServicePanel /></div>}
                  </li>
                );
              }
              const active = item.match ? item.match.test(pathname || "") : pathname?.startsWith(item.href);
              if (item.cta) return (
                <li key={item.href} className="ml-2"><Link href={item.href} aria-current={active ? "page" : undefined} className={`${advertiseBtn} h-10 pl-1.5 pr-4 text-sm`}><AdvertiseIcon /><span className="2xl:hidden">{item.short}</span><span className="hidden 2xl:inline">{item.label}</span></Link></li>
              );
              return (
                <li key={item.href}><Link href={item.href} aria-current={active ? "page" : undefined} className={navItem(active)}><NavIcon name={item.icon} className="h-[18px] w-[18px]" /> {item.label}</Link></li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1 whitespace-nowrap sm:gap-2 2xl:flex-1 2xl:justify-end">
          <Link href="/search" aria-label="Search homes" title="Search homes" className="hidden h-10 w-9 items-center justify-center rounded-full text-heading transition hover:bg-slate-100 hover:text-primary sm:inline-flex xl:hidden 2xl:inline-flex"><Search className="h-5 w-5" /></Link>
          <Link href={postHref} className="btn-shine relative hidden h-10 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-primary to-secondary pl-4 pr-2 xl:pr-4 2xl:pr-2 text-sm font-bold text-white shadow-md shadow-primary/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 sm:inline-flex">
            Post Property
            <span className="rounded-full bg-white px-2 py-1 xl:hidden 2xl:inline text-[11px] font-extrabold leading-none text-emerald-700">FREE</span>
          </Link>

          {account === undefined ? (
            <span className="h-9 w-9 animate-pulse rounded-full bg-slate-100" aria-hidden="true" />
          ) : account ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="flex h-10 items-center gap-2 rounded-full border border-slate-200 pl-1 pr-2.5 transition hover:border-primary/40 hover:bg-primary-light/40"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label={`Account menu for ${account.name}`}
              >
                <Avatar account={account} size="h-8 w-8" />
                <span className="hidden max-w-[110px] truncate text-sm font-semibold text-heading sm:block xl:hidden">{account.name.split(/\s+/)[0]}</span>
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
              className="hidden h-10 items-center gap-1.5 rounded-full border border-primary/30 sm:inline-flex px-3.5 text-sm sm:px-4 font-bold text-primary transition hover:border-primary hover:bg-primary-light"
            >
              Login
            </button>
          )}

          <button
            type="button"
            className="-mr-2 flex h-10 w-10 items-center justify-center rounded-full text-heading transition hover:bg-slate-100 xl:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="absolute inset-x-0 top-full h-[calc(100dvh-60px)] overflow-y-auto border-t border-slate-100 bg-white px-4 pb-10 pt-4 sm:px-6 lg:h-[calc(100dvh-72px)] xl:hidden">
          {account && (
            <a href={DASHBOARD_URL} className="mb-3 flex items-center gap-3 rounded-2xl bg-primary-light/60 p-3">
              <Avatar account={account} size="h-10 w-10" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-heading">{account.name}</p>
                <p className="text-xs font-medium text-primary">Open my dashboard →</p>
              </div>
            </a>
          )}
          <nav aria-label="Main">
            <ul className="grid grid-cols-3 gap-2.5">
              {quickNav.map((q) => (
                <li key={q.label}><Link href={linkHref(q, city)} onClick={() => setMobileOpen(false)} className="flex flex-col items-center gap-2 rounded-2xl bg-slate-50 px-2 py-3.5 text-center text-[13px] font-bold text-heading ring-1 ring-slate-100 active:bg-primary-light"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary shadow-sm"><NavIcon name={q.icon} className="h-5 w-5" /></span>{q.label}</Link></li>
              ))}
            </ul>
            <Link href="/advertise-with-us" onClick={() => setMobileOpen(false)} className={`${advertiseBtn} mt-3 w-full gap-3 !rounded-2xl p-3`}>
              <AdvertiseIcon className="h-11 w-11" />
              <span className="min-w-0 flex-1"><span className="block text-[15px] font-extrabold">Advertise with us</span><span className="block text-xs font-medium">For owners, brokers and builders</span></span>
              <ChevronDown aria-hidden="true" className="h-4 w-4 -rotate-90" />
            </Link>
            <ul className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-100">
              {phoneNav.map((i) => (
                <li key={i.href}><Link href={i.href} onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 px-4 py-3 text-[15px] font-semibold ${(i.href === "/" ? pathname === "/" : pathname?.startsWith(i.href)) ? "text-primary" : "text-heading"}`}><NavIcon name={i.icon} className="h-5 w-5 text-muted" />{i.label}<ChevronDown aria-hidden="true" className="ml-auto h-4 w-4 -rotate-90 text-muted" /></Link></li>
              ))}
            </ul>
          </nav>
          <p className="mb-2 mt-5 text-sm font-extrabold text-heading">More services</p>
          <div><ServiceAccordion /></div>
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
