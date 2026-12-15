import Link from "next/link";
import RegionLinks from "./RegionLinks";
import { CookieSettingsButton } from "@/components/consent/CookieConsent";
import { footerLinks } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2" aria-label="Homique India home">
              <img src="/logo.svg" alt="Homique" width="172" height="56" className="h-12 w-auto" loading="lazy" />
              <span className="rounded-md bg-primary-light px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">India</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Your trusted guide to buying, selling, and investing in Indian real
              estate. Expert insights, tools, and city guides.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-heading">
              Explore
            </h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-heading">
              Resources
            </h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-heading">
              Services
            </h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <RegionLinks />

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} HomiqueGuide India. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
            <CookieSettingsButton className="text-sm text-muted transition-colors hover:text-primary" />
          </div>
        </div>
      </div>
    </footer>
  );
}
