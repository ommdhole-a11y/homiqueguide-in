"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import Button from "@/components/ui/Button";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Homique India home">
          <img src="/logo.svg" alt="Homique" width="148" height="48" className="h-10 w-auto sm:h-11" />
          <span className="rounded-md bg-primary-light px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">India</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-body transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 whitespace-nowrap lg:flex">
          <Button href="/post-property" variant="outline" size="sm">
            Post Property
          </Button>
          <Button href="/contact-us" size="sm">
            Contact
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-body lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-primary-light hover:text-primary"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <Button href="/post-property" variant="outline" size="sm">
                Post Property
              </Button>
              <Button href="/contact-us" size="sm">
                Contact
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
