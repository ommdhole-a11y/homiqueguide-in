// Homepage promo for /list-property-with-ai. CSS-only animation (vh-* in globals.css).
import Link from "next/link";
import { Mic, ArrowRight, Languages, Clock, ShieldCheck } from "lucide-react";

const BARS = [0.5, 0.9, 0.6, 1, 0.7, 0.4, 0.85, 0.55, 0.95, 0.65, 0.45, 0.8];

export default function VoiceListingBanner() {
  return (
    <section className="py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/list-property-with-ai"
          className="vh-bg group relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[2rem] p-6 text-white shadow-2xl shadow-primary/25 transition hover:-translate-y-1 sm:p-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-8"
        >
          <span className="vh-orb absolute -right-10 -top-16 h-56 w-56 rounded-full bg-fuchsia-400/30 blur-3xl" aria-hidden="true" />
          <span className="vh-orb absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-sky-400/25 blur-3xl" aria-hidden="true" />

          <span className="relative mx-auto flex h-20 w-20 items-center justify-center md:mx-0">
            <span className="vh-ring absolute inset-0 rounded-full bg-white/25" aria-hidden="true" />
            <span className="vh-ring vh-ring-2 absolute inset-0 rounded-full bg-white/20" aria-hidden="true" />
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-primary shadow-xl">
              <Mic className="h-9 w-9" />
            </span>
          </span>

          <div className="relative min-w-0 text-center md:text-left">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider ring-1 ring-white/25">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> New · AI voice assistant
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight !text-white sm:text-3xl">
              No forms. Just <span className="vh-shine inline-block bg-clip-text pb-[0.1em] text-transparent">talk</span> and list your property.
            </h2>
            <p className="mt-2 text-sm text-white/85 sm:text-base">Boliye, aur listing taiyaar. Answer a few questions in Hindi or English, add photos and submit.</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-semibold md:justify-start">
              {[[Languages, "Hindi · English · Hinglish"], [Clock, "About 3 minutes"], [ShieldCheck, "Free · reviewed before going live"]].map(([Icon, t]) => (
                <li key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/20">
                  <Icon className="h-3.5 w-3.5" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex flex-col items-center gap-4">
            <span className="hidden h-10 items-end gap-1 md:flex" aria-hidden="true">
              {BARS.map((h, i) => (
                <span key={i} className="vh-bar w-1.5 rounded-full bg-white/80" style={{ height: `${h * 100}%`, animationDelay: `${i * 0.08}s` }} />
              ))}
            </span>
            <span className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold text-primary shadow-lg transition group-hover:gap-3">
              Start talking <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
