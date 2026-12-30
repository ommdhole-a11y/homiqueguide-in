import Link from "next/link";
import { MessageCircle, Phone, Send } from "lucide-react";
import { assetUrl } from "@/lib/api";
import { brandVars } from "@/lib/brandColor";
import { showPhone, waLink } from "@/lib/builders";

const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--b-strong)]";
export const solid = `inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--b)] px-5 text-[15px] font-bold text-[var(--b-ink)] transition-opacity hover:opacity-90 ${ring}`;
export const outline = `inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-[15px] font-bold text-slate-900 transition-colors hover:border-slate-900 ${ring}`;
export const link = `rounded font-semibold text-[var(--b-strong)] underline-offset-4 hover:underline ${ring}`;
export const Box = ({ id, className = "", children }) => <section id={id} className={`scroll-mt-[68px] py-14 md:py-20 ${className}`}><div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div></section>;
export const H2 = ({ children }) => <h2 className="text-balance text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">{children}</h2>;

// Logo, or the first letters of the name on the brand colour.
export function Logo({ b, className = "h-12" }) {
  return b.logoUrl
    ? <img src={assetUrl(b.logoUrl)} alt="" width="160" height="48" className={`${className} w-auto max-w-[150px] object-contain`} />
    : <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--b)] text-lg font-extrabold text-[var(--b-ink)]">{b.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase()}</span>;
}

// Header, footer and phone bar of a builder's page: only their name and number.
export default function BuilderFrame({ b, project, children }) {
  const home = `/builders/${b.slug}`;
  const wa = waLink(b, project);
  return (
    <div style={brandVars(b.color)} className="bg-white pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-slate-700 [touch-action:manipulation] md:pb-0">
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-slate-900 focus:shadow-lg">Skip to Content</a>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center gap-4 px-4 sm:px-6">
          <Link href={home} aria-label={`${b.name}, home`} className={`flex min-w-0 items-center gap-3 rounded-lg ${ring}`}><Logo b={b} /><span translate="no" className={`${b.logoUrl ? "hidden sm:inline" : ""} truncate text-lg font-extrabold tracking-tight text-slate-900`}>{b.name}</span></Link>
          <nav aria-label="Main" className="ml-auto hidden items-center gap-7 text-[15px] font-semibold text-slate-700 md:flex">
            {[["projects", "Projects"], ...(b.about ? [["about", "About"]] : []), ["contact", "Contact"]].map(([id, t]) => <Link key={id} href={`${home}#${id}`} className={`rounded hover:text-slate-900 hover:underline hover:underline-offset-8 ${ring}`}>{t}</Link>)}
          </nav>
          <a href={`tel:${b.phone}`} className={`${solid} ml-auto !min-h-11 shrink-0 tabular-nums md:ml-0`}><Phone aria-hidden="true" className="h-4 w-4" /><span className="hidden sm:inline">{showPhone(b.phone)}</span><span className="sm:hidden">Call</span></a>
        </div>
      </header>
      <div id="content">{children}</div>
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm leading-6 sm:px-6">
          <p translate="no" className="font-bold text-slate-900">{b.name}</p>
          {b.address && <p className="mt-1 max-w-xl">{b.address}</p>}
          <p className="mt-4 max-w-3xl text-slate-600">Photos, prices and dates are given by the builder and can change. Check the project on your state’s RERA website before you book.</p>
          <p className="mt-2 text-slate-600">Page hosted by <a href="/" className="underline underline-offset-4 hover:text-slate-900">HomiqueGuide</a>. <a href="/privacy-policy" className="underline underline-offset-4 hover:text-slate-900">Privacy Policy</a></p>
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-200 bg-white px-3 pb-[calc(.625rem+env(safe-area-inset-bottom))] pt-2.5 md:hidden">
        <a href={`tel:${b.phone}`} className={`${outline} flex-1 !px-2`}><Phone aria-hidden="true" className="h-4 w-4" /> Call</a>
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={`${outline} flex-1 !px-2`}><MessageCircle aria-hidden="true" className="h-4 w-4" /> WhatsApp</a>}
        <a href="#contact" className={`${solid} flex-1 !px-2`}><Send aria-hidden="true" className="h-4 w-4" /> Enquire</a>
      </div>
    </div>
  );
}
