import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Mail, Mic, Phone, Plus, ShieldCheck, Sparkles, Wrench, BookOpen } from "lucide-react";
import RegionLinks from "./RegionLinks";
import SocialLinks from "./SocialLinks";
import { CookieSettingsButton } from "@/components/consent/CookieConsent";
import { footerLinks } from "@/data/navigation";

const COLUMNS = [
  { title: "Explore", icon: Compass, links: footerLinks.explore },
  { title: "Resources", icon: BookOpen, links: footerLinks.resources },
  { title: "Services", icon: Wrench, links: footerLinks.services },
];

const PHONE = "+91 8878025649";
const EMAIL = "contact@homiqueguide.com";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#0b0820] text-slate-300">
      {/* soft glows and a faint grid behind everything */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary/25 blur-[120px] animate-[floaty_9s_ease-in-out_infinite]" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-indigo-500/20 blur-[110px] animate-[floaty_11s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* call to action */}
        <div className="relative mt-14 overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-[#5b2ee0] to-[#3b1fa8] p-6 shadow-2xl shadow-primary/30 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:p-10">
          <div aria-hidden="true" className="absolute -right-10 -top-16 h-48 w-48 rounded-full border-[28px] border-white/10" />
          <div aria-hidden="true" className="absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white ring-1 ring-white/25">
              <Sparkles className="h-3.5 w-3.5" /> Free for owners
            </span>
            <p className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
              Have a property to sell or rent?
            </p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
              List it in minutes with photos, or just talk to our AI assistant in Hindi or English. Buyers reach you on call and WhatsApp.
            </p>
          </div>
          <div className="relative mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link href="/post-property" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-heading shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
              <Plus className="h-4 w-4 text-primary" /> Post property free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/list-property-with-ai" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/30 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20">
              <Mic className="h-4 w-4" /> List by talking
            </Link>
          </div>
        </div>

        {/* brand + link columns */}
        <div className="grid gap-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2" aria-label="HomiqueGuide India home">
              <img src="/logo-mark-white.svg" alt="" width="41" height="48" className="h-12 w-auto" loading="lazy" />
              <span className="text-2xl font-extrabold tracking-tight text-white">HomiqueGuide</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
              Your trusted guide to buying, selling, and investing in Indian real estate. Expert insights, tools, and city guides.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="group inline-flex items-center gap-3 text-slate-300 transition hover:text-white">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition group-hover:bg-primary group-hover:ring-primary"><Phone className="h-4 w-4" /></span>
                  {PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="group inline-flex items-center gap-3 text-slate-300 transition hover:text-white">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition group-hover:bg-primary group-hover:ring-primary"><Mail className="h-4 w-4" /></span>
                  {EMAIL}
                </a>
              </li>
            </ul>
            <SocialLinks />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            {COLUMNS.map(({ title, icon: Icon, links }) => (
              <div key={title}>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-indigo-600 text-white shadow-lg shadow-primary/30"><Icon className="h-3.5 w-3.5" /></span>
                  {title}
                </h3>
                <span aria-hidden="true" className="mt-3 block h-px w-12 bg-gradient-to-r from-primary to-transparent" />
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} {...(link.info ? { "data-info": "" } : {})} className="group inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white">
                        <span aria-hidden="true" className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <RegionLinks />

        {/* bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 sm:flex-row">
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            © {new Date().getFullYear()} HomiqueGuide India. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {footerLinks.legal.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                {link.label}
              </Link>
            ))}
            <CookieSettingsButton className="py-2 text-sm text-slate-400 transition-colors hover:text-white" />
            <a href="#" className="group inline-flex items-center gap-1 text-sm font-semibold text-violet-300 transition hover:text-white">
              Back to top <ArrowUpRight className="h-4 w-4 -rotate-45 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
