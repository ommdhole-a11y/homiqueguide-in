import { Bot, Clock, Languages, Mic, ShieldCheck, Sparkles, ArrowDown } from "lucide-react";

// Compact hero for /list-property-with-ai. CSS-only animations (see
// "Voice hero" in globals.css): drifting gradient, word reveal, a mic with
// pulse rings, and a looping example chat. Respects reduced motion.

const BARS = [0.4, 0.7, 1, 0.55, 0.85, 0.45, 0.95, 0.6, 0.35, 0.8, 0.5, 0.9];

const CHAT = [
  { who: "ai", text: "नमस्ते! प्रॉपर्टी बेचनी है या किराये पर देनी है?", anim: "vhChat1" },
  { who: "me", text: "पुणे में 2 BHK फ्लैट बेचना है", anim: "vhChat2" },
  { who: "ai", text: "बढ़िया! कौन सा एरिया है?", anim: "vhChat4" },
];

export default function VoiceHero() {
  return (
    <section className="p-2 sm:p-3.5">
      <div className="relative isolate overflow-hidden rounded-[1.6rem] bg-brand-deep text-white sm:rounded-[2.1rem]">
      <img src="/hero/cream.webp" srcSet="/hero/cream-s.webp 760w, /hero/cream.webp 1700w" sizes="100vw" alt="" width="1700" height="1062" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,8,34,.92),rgba(10,8,34,.74)_55%,rgba(10,8,34,.5))]" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 md:py-16 lg:grid-cols-[1fr_380px] lg:px-8">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3" style={{ animation: "fadeUp .5s ease-out both" }}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> New · 100% free
            </span>
            {/* small live mic, mobile only (the call card shows on large screens) */}
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 py-1 pl-1 pr-3 text-[11px] font-semibold ring-1 ring-white/15 lg:hidden">
              <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white text-primary">
                <span className="vh-ring absolute inset-0 rounded-full" />
                <Mic className="h-3 w-3" />
              </span>
              <span className="flex h-3 items-end gap-[2px]">
                {BARS.slice(0, 6).map((h, i) => (
                  <span key={i} className="vh-bar w-[2px] rounded-full bg-white" style={{ height: `${h * 12}px`, animationDelay: `${i * 0.09}s` }} />
                ))}
              </span>
              हिंदी / English
            </span>
          </div>

          <h1 className="mt-4 text-[2.15rem] font-bold leading-[1.06] tracking-[-0.035em] !text-white sm:text-5xl lg:text-[3.6rem] text-balance">
            <span className="inline-block" style={{ animation: "wordIn .6s .1s ease-out both" }}>List your property</span>{" "}
            <span className="inline-block">
              just by talking
            </span>
          </h1>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-white/80 md:text-lg" style={{ animation: "fadeUp .6s .45s ease-out both" }}>
            <span className="font-semibold text-white">बोलिए, और लिस्टिंग तैयार.</span> Answer a few simple questions in Hindi or English, add photos and submit. No long forms.
          </p>

          <ul className="mt-5 flex flex-wrap gap-2 text-[13px]" style={{ animation: "fadeUp .6s .6s ease-out both" }}>
            {[
              [Languages, "Hindi · English · Hinglish"],
              [Clock, "A few minutes"],
              [ShieldCheck, "Checked before going live"],
            ].map(([Icon, t]) => (
              <li key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 font-semibold ring-1 ring-white/15 backdrop-blur transition hover:bg-white/20">
                <Icon className="h-3.5 w-3.5 text-amber-200" /> {t}
              </li>
            ))}
          </ul>

          <a
            href="#voice-start"
            className="btn-shine group mt-6 inline-flex items-center gap-3 overflow-hidden rounded-full bg-white py-2.5 pl-2.5 pr-5 text-sm font-extrabold text-primary shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:shadow-2xl"
            style={{ animation: "fadeUp .6s .75s ease-out both" }}
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white">
              <span className="vh-ring absolute inset-0 rounded-full" />
              <Mic className="h-4 w-4" />
            </span>
            Start talking
            <ArrowDown className="h-4 w-4 transition group-hover:translate-y-0.5" />
          </a>
        </div>

        {/* call card: large screens */}
        <div className="relative hidden lg:block" aria-hidden="true" style={{ animation: "fadeUp .7s .3s ease-out both" }}>
          <div className="vh-float rounded-[1.75rem] border border-white/15 bg-white/15 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-lg">
                <span className="vh-ring absolute inset-0 rounded-full" />
                <span className="vh-ring vh-ring-2 absolute inset-0 rounded-full" />
                <Bot className="h-6 w-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold">Voice assistant</p>
                <p className="flex items-center gap-1.5 text-[11px] text-white/70"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> Automated · on call</p>
              </div>
              <div className="flex h-8 items-center gap-[3px]">
                {BARS.map((h, i) => (
                  <span key={i} className="vh-bar w-[3px] rounded-full bg-white/90" style={{ height: `${h * 28}px`, animationDelay: `${i * 0.08}s` }} />
                ))}
              </div>
            </div>

            <div className="mt-4 h-[168px] space-y-2 text-[13px]">
              {CHAT.map((m, i) => {
                const bubble = (
                  <p
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 font-medium shadow ${m.who === "ai" ? "rounded-tl-md bg-white text-heading" : "ml-auto w-fit rounded-tr-md bg-emerald-400 text-right text-emerald-950"}`}
                    style={{ animation: `${m.anim} 9s ease-in-out infinite` }}
                  >
                    {m.text}
                  </p>
                );
                if (i < 2) return <div key={m.text}>{bubble}</div>;
                // the reply: "typing…" dots first, then the message in the same spot
                return (
                  <div key={m.text} className="relative">
                    <p className="absolute left-0 top-0 inline-flex gap-1 rounded-2xl rounded-tl-md bg-white/90 px-3 py-2.5" style={{ animation: "vhChat3 9s ease-in-out infinite" }}>
                      {[0, 1, 2].map((d) => <span key={d} className="vh-dot h-1.5 w-1.5 rounded-full bg-primary" style={{ animationDelay: `${d * 0.15}s` }} />)}
                    </p>
                    {bubble}
                  </div>
                );
              })}
            </div>
            <p className="mt-1 text-center text-[10px] uppercase tracking-wider text-white/50">Example conversation</p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
