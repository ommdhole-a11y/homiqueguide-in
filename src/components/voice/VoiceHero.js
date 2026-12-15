import { Bot, Clock, Languages, Mic, ShieldCheck, Sparkles, ArrowDown } from "lucide-react";

// Hero for /list-property-with-ai: bold headline, word-by-word reveal, and a
// call card that shows how the conversation feels (clearly marked as an example).

const WORDS = ["List", "your", "property"];
const BARS = [0.35, 0.6, 0.9, 0.5, 1, 0.7, 0.4, 0.85, 0.55, 0.95, 0.45, 0.75, 0.3, 0.65, 0.9, 0.5];

export default function VoiceHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-deep via-[#2a1b8f] to-primary text-white">
      {/* glow */}
      <span aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-fuchsia-500/30 blur-3xl" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-sky-400/25 blur-3xl" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider backdrop-blur" style={{ animation: "fadeUp .5s ease-out both" }}>
            <Sparkles className="h-3.5 w-3.5 text-amber-300" /> New · 100% free · हिंदी / English
          </p>

          <p className="mt-6 text-lg font-semibold text-white/80 md:text-xl" style={{ animation: "fadeUp .5s .1s ease-out both" }}>
            बोलिए, और आपकी लिस्टिंग तैयार.
          </p>
          <h1 className="mt-2 font-display text-[2.6rem] !text-white font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl text-balance">
            {WORDS.map((w, i) => (
              <span key={w} className="inline-block" style={{ animation: `wordIn .6s ${0.15 + i * 0.12}s ease-out both` }}>
                {w}&nbsp;
              </span>
            ))}
            <span className="inline bg-gradient-to-r from-amber-200 via-pink-200 to-sky-200 bg-clip-text text-transparent" style={{ animation: "wordIn .7s .55s ease-out both" }}>
              just by talking
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80" style={{ animation: "fadeUp .6s .7s ease-out both" }}>
            No long forms. Our voice assistant asks simple questions, you answer the way you talk, and your listing is ready to review in a few minutes.
          </p>

          <ul className="mt-7 flex flex-wrap gap-2.5 text-sm" style={{ animation: "fadeUp .6s .85s ease-out both" }}>
            {[
              [Languages, "Hindi, English, Hinglish"],
              [Clock, "Takes a few minutes"],
              [ShieldCheck, "Checked before it goes live"],
            ].map(([Icon, t]) => (
              <li key={t} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 font-semibold ring-1 ring-white/15 backdrop-blur">
                <Icon className="h-4 w-4 text-amber-200" /> {t}
              </li>
            ))}
          </ul>

          <a href="#voice-start" className="btn-shine group mt-8 inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-white px-6 py-4 text-base font-extrabold text-primary shadow-xl shadow-black/20 transition hover:-translate-y-0.5" style={{ animation: "fadeUp .6s 1s ease-out both" }}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white"><Mic className="h-4 w-4" /></span>
            Start talking
            <ArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" />
          </a>
        </div>

        {/* call card */}
        <div className="relative mx-auto w-full max-w-sm" style={{ animation: "floaty 6s ease-in-out infinite" }} aria-hidden="true">
          <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="flex items-center justify-between text-xs font-semibold text-white/80">
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" /> On call</span>
              <span className="font-mono">01:24</span>
            </div>
            <div className="mt-6 flex flex-col items-center">
              <div className="relative">
                <span className="absolute inset-0 animate-ping rounded-full bg-white/20" />
                <span className="absolute -inset-3 rounded-full bg-gradient-to-tr from-fuchsia-400/40 to-sky-300/40 blur-md" />
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-primary shadow-lg"><Bot className="h-9 w-9" /></span>
              </div>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">Voice assistant · automated</p>
              <div className="mt-4 flex h-12 items-center gap-1">
                {BARS.map((h, i) => (
                  <span key={i} className="w-1.5 origin-center rounded-full bg-white/90" style={{ height: `${h * 44}px`, animation: `voiceBar 1.1s ${i * 0.07}s ease-in-out infinite` }} />
                ))}
              </div>
            </div>
            <div className="mt-5 space-y-2.5 text-sm">
              <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-4 py-2.5 font-medium text-heading shadow">बढ़िया! और कीमत कितनी रखनी है?</p>
              <p className="ml-auto max-w-[80%] rounded-2xl rounded-tr-md bg-emerald-400/90 px-4 py-2.5 text-right font-semibold text-emerald-950 shadow">85 लाख</p>
              <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-4 py-2.5 font-medium text-heading shadow">समझ गई, 85 लाख रुपये.</p>
            </div>
            <p className="mt-4 text-center text-[11px] text-white/60">Example conversation</p>
          </div>
        </div>
      </div>
    </section>
  );
}
