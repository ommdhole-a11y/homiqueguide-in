import Link from "next/link";
import { ArrowRight, Building2, Calculator, Home, NotebookPen, Search } from "lucide-react";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/properties", label: "Browse properties", icon: Search },
  { href: "/post-property", label: "Post property free", icon: Building2 },
  { href: "/calculators", label: "Property calculators", icon: Calculator },
  { href: "/blog", label: "Guides and tips", icon: NotebookPen },
];

// Shown with a real 404 status for any address that does not exist.
export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden px-4 py-20 sm:px-6 sm:py-28">
      <div className="gradient-hero absolute inset-0 -z-10" />
      <div className="mx-auto max-w-2xl text-center">
        <p className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-7xl font-extrabold text-transparent sm:text-8xl">404</p>
        <h1 className="mt-4 text-2xl font-extrabold text-heading sm:text-3xl">This page could not be found</h1>
        <p className="mt-3 text-body">The page may have moved, or the listing may have been removed by its owner. Try one of these instead.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {LINKS.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="group flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary"><Icon className="h-5 w-5" /></span>
              <span className="flex-1 font-semibold text-heading group-hover:text-primary">{label}</span>
              <ArrowRight className="h-4 w-4 text-muted transition group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </div>
        <Link href="/" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
          <Home className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </section>
  );
}
