"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MessageCircleQuestion, Phone } from "lucide-react";
import Reveal from "@/components/home/Reveal";

// FAQ section with a friendly helper character on the left: she waves, blinks,
// and a "How can I help?" bubble types itself in. Answers stay in the HTML for
// search engines; only the open/close is done in the browser.
// faqs: [{ q, a }]. children: anything under the list (e.g. a disclaimer).
export default function FaqWithGuide({ faqs = [], eyebrow = "FAQ", title = "Frequently asked questions", intro, children, className = "" }) {
  const [open, setOpen] = useState(0);
  if (!faqs.length) return null;

  return (
    <section className={`relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 ${className}`}>
      <div className="absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[400px_minmax(0,1fr)] lg:items-start lg:gap-14">
        {/* Helper */}
        <Reveal className="lg:sticky lg:top-24">
          <div className="relative mx-auto max-w-sm overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-light via-white to-secondary-light p-6 ring-1 ring-primary/10">
            <div className="faq-bubble relative z-10 mx-auto w-fit rounded-2xl rounded-bl-md bg-white px-5 py-3 shadow-lg shadow-primary/10 ring-1 ring-primary/10">
              <span className="faq-dots flex gap-1.5 py-1.5" aria-hidden="true">
                <i className="h-2 w-2 rounded-full bg-primary/60" />
                <i className="h-2 w-2 rounded-full bg-primary/60" />
                <i className="h-2 w-2 rounded-full bg-primary/60" />
              </span>
              <span className="faq-hello block">
                <span className="block text-base font-extrabold text-heading">Hi there! 👋</span>
                <span className="block text-sm font-semibold text-primary">How can I help you?</span>
              </span>
            </div>
            <HelperGirl />
            <div className="relative z-10 -mt-4 rounded-2xl bg-white/90 p-4 text-center shadow-sm ring-1 ring-slate-100 backdrop-blur">
              <p className="text-sm font-bold text-heading">Still have a question?</p>
              <p className="mt-1 text-xs leading-5 text-muted">Our team is happy to help you buy, sell or rent.</p>
              <Link href="/contact-us" className="btn-shine relative mt-3 inline-flex items-center gap-2 overflow-hidden rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary-hover">
                <Phone className="h-4 w-4" /> Contact us
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Questions */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-light px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <MessageCircleQuestion className="h-4 w-4" /> {eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-heading text-balance sm:text-3xl lg:text-4xl">{title}</h2>
            {intro && <p className="mt-3 max-w-2xl text-sm leading-7 text-body sm:text-base">{intro}</p>}
          </Reveal>
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 60}>
                  <div className={`overflow-hidden rounded-2xl border bg-white transition duration-300 ${isOpen ? "border-primary/30 shadow-xl shadow-primary/10" : "border-slate-100 hover:border-primary/20 hover:shadow-md"}`}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition ${isOpen ? "bg-gradient-to-br from-primary to-secondary text-white shadow-md shadow-primary/30" : "bg-slate-100 text-muted"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className={`flex-1 text-sm font-bold leading-6 sm:text-base ${isOpen ? "text-primary" : "text-heading"}`}>{f.q}</h3>
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${isOpen ? "rotate-180 bg-primary text-white" : "bg-primary-light text-primary"}`}>
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                    <div id={`faq-a-${i}`} className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <p className="border-l-2 border-primary/30 mx-5 mb-5 pl-4 text-sm leading-7 text-body sm:mx-6 sm:ml-[4.25rem]">{f.a}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>

      <style>{`
        .faq-bubble { animation: faqPop .5s cubic-bezier(.2,1.4,.4,1) .2s both; }
        .faq-dots { overflow: hidden; max-height: 24px; animation: faqHide .25s ease 1.5s forwards; }
        .faq-dots i { animation: faqDot 1s ease-in-out infinite; }
        .faq-dots i:nth-child(2) { animation-delay: .15s; }
        .faq-dots i:nth-child(3) { animation-delay: .3s; }
        .faq-hello { overflow: hidden; max-height: 0; opacity: 0; animation: faqShow .45s ease-out 1.7s forwards; }
        .faq-wave { transform-origin: 152px 150px; animation: faqWave 2.4s ease-in-out 1s infinite; }
        .faq-blink { transform-origin: center 104px; animation: faqBlink 4s infinite; }
        .faq-float { animation: floaty 6s ease-in-out infinite; }
        @keyframes faqPop { from { opacity: 0; transform: translateY(10px) scale(.8); } to { opacity: 1; transform: none; } }
        @keyframes faqDot { 0%,100% { transform: translateY(0); opacity: .5; } 50% { transform: translateY(-4px); opacity: 1; } }
        @keyframes faqHide { to { max-height: 0; opacity: 0; padding: 0; } }
        @keyframes faqShow { to { max-height: 80px; opacity: 1; } }
        @keyframes faqWave { 0%,60%,100% { transform: rotate(0); } 10%,30%,50% { transform: rotate(-14deg); } 20%,40% { transform: rotate(8deg); } }
        @keyframes faqBlink { 0%,92%,100% { transform: scaleY(1); } 95% { transform: scaleY(.1); } }
        @media (prefers-reduced-motion: reduce) {
          .faq-bubble,.faq-dots i,.faq-wave,.faq-blink,.faq-float { animation: none; }
          .faq-dots { display: none; }
          .faq-hello { max-height: none; opacity: 1; animation: none; }
        }
      `}</style>
    </section>
  );
}

// Original flat illustration: a friendly support guide with a headset, waving.
function HelperGirl() {
  return (
    <svg viewBox="0 0 240 250" className="faq-float relative mx-auto -mt-2 h-60 w-auto" role="img" aria-label="Friendly HomiqueGuide helper waving">
      <ellipse cx="120" cy="238" rx="70" ry="8" fill="#6633EC" opacity=".12" />
      {/* hair back */}
      <path d="M72 92c0-34 22-56 50-56s50 22 50 56v58c0 10-8 16-16 16H88c-9 0-16-6-16-16Z" fill="#1B1466" />
      {/* body */}
      <path d="M58 240c0-42 26-70 62-70s62 28 62 70Z" fill="#6633EC" />
      <path d="M100 172h40l-6 22h-28Z" fill="#F1EBFE" />
      <path d="M120 186l-10 54h20Z" fill="#372BD8" />
      {/* left arm */}
      <path d="M70 196c-12 10-16 28-14 44h18c0-12 2-22 8-30Z" fill="#5524D9" />
      {/* waving right arm */}
      <g className="faq-wave">
        <path d="M168 196c10-12 12-30 6-46l-14 4c4 12 2 24-6 32Z" fill="#5524D9" />
        <circle cx="168" cy="146" r="11" fill="#F6C9A8" />
        <path d="M160 140v-12M166 137v-14M172 137v-13M177 141v-9" stroke="#F6C9A8" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* neck + face */}
      <rect x="110" y="140" width="20" height="24" rx="8" fill="#EDB592" />
      <ellipse cx="120" cy="108" rx="36" ry="40" fill="#F6C9A8" />
      {/* fringe */}
      <path d="M84 100c4-30 22-44 40-44 20 0 34 14 36 40-14-2-30-12-38-24-6 14-20 24-38 28Z" fill="#1B1466" />
      {/* eyes */}
      <g className="faq-blink">
        <ellipse cx="106" cy="104" rx="4" ry="5" fill="#0F172A" />
        <ellipse cx="134" cy="104" rx="4" ry="5" fill="#0F172A" />
        <circle cx="107.5" cy="102" r="1.3" fill="#fff" />
        <circle cx="135.5" cy="102" r="1.3" fill="#fff" />
      </g>
      <path d="M100 94q6-4 12 0M128 94q6-4 12 0" stroke="#1B1466" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* cheeks + smile */}
      <circle cx="98" cy="118" r="6" fill="#F59E8B" opacity=".45" />
      <circle cx="142" cy="118" r="6" fill="#F59E8B" opacity=".45" />
      <path d="M110 122q10 10 20 0" stroke="#B4533A" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* headset */}
      <path d="M82 108c0-26 17-44 38-44s38 18 38 44" stroke="#0F172A" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="76" y="100" width="12" height="20" rx="6" fill="#372BD8" />
      <rect x="152" y="100" width="12" height="20" rx="6" fill="#372BD8" />
      <path d="M82 120c2 14 12 20 24 20" stroke="#0F172A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="108" cy="140" r="4" fill="#0F172A" />
      {/* sparkles */}
      <path d="M200 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#F59E0B" />
      <path d="M36 120l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#6633EC" opacity=".6" />
    </svg>
  );
}
