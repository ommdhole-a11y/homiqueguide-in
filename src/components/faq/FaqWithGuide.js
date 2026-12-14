"use client";

import { useState } from "react";
import { JsonLd, faqLd } from "@/lib/seo";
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
      {/* FAQPage schema from the same list shown below */}
      <JsonLd data={faqLd(faqs)} />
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
        .faq-sway { transform-origin: 120px 290px; animation: faqSway 5s ease-in-out infinite; }
        .faq-tilt { transform-origin: 120px 130px; animation: faqTilt 6s ease-in-out infinite; }
        .faq-blink { transform-origin: 120px 99px; animation: faqBlink 4.5s infinite; }
        .faq-lock { transform-origin: 120px 88px; animation: faqTilt 4s ease-in-out infinite reverse; }
        .faq-twinkle { transform-box: fill-box; transform-origin: center; animation: faqTwinkle 2.2s ease-in-out infinite; }
        .faq-float { animation: floaty 6s ease-in-out infinite; }
        @keyframes faqPop { from { opacity: 0; transform: translateY(10px) scale(.8); } to { opacity: 1; transform: none; } }
        @keyframes faqDot { 0%,100% { transform: translateY(0); opacity: .5; } 50% { transform: translateY(-4px); opacity: 1; } }
        @keyframes faqHide { to { max-height: 0; opacity: 0; padding: 0; } }
        @keyframes faqShow { to { max-height: 80px; opacity: 1; } }
        @keyframes faqSway { 0%,100% { transform: rotate(0); } 50% { transform: rotate(1.2deg); } }
        @keyframes faqTilt { 0%,100% { transform: rotate(0); } 30% { transform: rotate(-3deg); } 60% { transform: rotate(2deg); } }
        @keyframes faqTwinkle { 0%,100% { transform: scale(1); opacity: 1; } 50% { transform: scale(.6); opacity: .5; } }
        @keyframes faqBlink { 0%,92%,100% { transform: scaleY(1); } 95% { transform: scaleY(.1); } }
        @media (prefers-reduced-motion: reduce) {
          .faq-bubble,.faq-dots i,.faq-sway,.faq-tilt,.faq-lock,.faq-twinkle,.faq-blink,.faq-float { animation: none; }
          .faq-dots { display: none; }
          .faq-hello { max-height: none; opacity: 1; animation: none; }
        }
      `}</style>
    </section>
  );
}

// Original illustration in a soft anime style: a friendly guide in a blue shirt
// and black skirt, hands clasped. She sways gently, blinks and tilts her head.
function HelperGirl() {
  return (
    <svg viewBox="0 0 240 300" className="faq-float relative mx-auto -mt-1 h-72 w-auto" role="img" aria-label="Friendly HomiqueGuide helper">
      <defs>
        <linearGradient id="hg-hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A5232" /><stop offset="1" stopColor="#5E3420" /></linearGradient>
        <linearGradient id="hg-shirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C7D8F5" /><stop offset="1" stopColor="#9FB9E6" /></linearGradient>
        <radialGradient id="hg-iris" cx=".5" cy=".6" r=".6"><stop offset="0" stopColor="#6FA0E8" /><stop offset="1" stopColor="#2C5AB0" /></radialGradient>
      </defs>
      <ellipse cx="120" cy="292" rx="62" ry="6" fill="#6633EC" opacity=".12" />
      <g className="faq-sway">
        {/* hair behind */}
        <path d="M66 92c0-40 24-64 54-64s54 24 54 64c0 30 4 52 10 66-14 6-30 4-40-2H96c-10 6-26 8-40 2 6-14 10-36 10-66Z" fill="url(#hg-hair)" />
        {/* skirt */}
        <path d="M84 206h72l12 88H72Z" fill="#1F2433" />
        <path d="M84 206h72v10H84Z" fill="#2B3245" />
        {/* shirt body */}
        <path d="M76 156c8-8 24-12 44-12s36 4 44 12l2 58H74Z" fill="url(#hg-shirt)" />
        <path d="M108 146l12 26 12-26" fill="#F8D9C4" />
        <path d="M104 146l16 30-10 4-12-28Z M136 146l-16 30 10 4 12-28Z" fill="#DDE8FA" />
        <path d="M120 176v34" stroke="#8EA8D8" strokeWidth="1.5" />
        <circle cx="120" cy="186" r="1.6" fill="#8EA8D8" /><circle cx="120" cy="199" r="1.6" fill="#8EA8D8" />
        {/* sleeves and forearms to clasped hands */}
        <path d="M76 156c-8 6-12 22-12 44l14 6c0-14 2-26 8-34Z" fill="url(#hg-shirt)" />
        <path d="M164 156c8 6 12 22 12 44l-14 6c0-14-2-26-8-34Z" fill="url(#hg-shirt)" />
        <path d="M63 198l16 7-2 8-16-6Z M177 198l-16 7 2 8 16-6Z" fill="#DDE8FA" />
        <path d="M66 210c6 14 20 24 40 28l2-10c-14-4-26-12-30-22Z" fill="#F8D9C4" />
        <path d="M174 210c-6 14-20 24-40 28l-2-10c14-4 26-12 30-22Z" fill="#F8D9C4" />
        <ellipse cx="120" cy="234" rx="16" ry="10" fill="#F3CBB2" />
        <path d="M110 230q10 6 20 0" stroke="#E0A98B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* neck */}
        <path d="M110 128h20v20c-6 4-14 4-20 0Z" fill="#EFC3A6" />
        {/* head */}
        <g className="faq-tilt">
          <path d="M84 92c0-26 16-44 36-44s36 18 36 44c0 24-14 42-36 42S84 116 84 92Z" fill="#F8D9C4" />
          {/* eyes */}
          <g className="faq-blink">
            <ellipse cx="104" cy="98" rx="9" ry="10.5" fill="#fff" />
            <ellipse cx="136" cy="98" rx="9" ry="10.5" fill="#fff" />
            <ellipse cx="105" cy="100" rx="7" ry="8.5" fill="url(#hg-iris)" />
            <ellipse cx="135" cy="100" rx="7" ry="8.5" fill="url(#hg-iris)" />
            <ellipse cx="105" cy="101" rx="3.4" ry="4.2" fill="#13213F" />
            <ellipse cx="135" cy="101" rx="3.4" ry="4.2" fill="#13213F" />
            <circle cx="107.5" cy="96.5" r="2.4" fill="#fff" /><circle cx="137.5" cy="96.5" r="2.4" fill="#fff" />
            <circle cx="103" cy="104" r="1.1" fill="#fff" /><circle cx="133" cy="104" r="1.1" fill="#fff" />
          </g>
          <path d="M94 90q10-8 20-2M126 88q10-6 20 2" stroke="#2A1A14" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M96 79q8-4 15-1M129 78q7-3 15 1" stroke="#6B3F26" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M120 106l-1.5 6h3" stroke="#E2A98C" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <ellipse cx="96" cy="112" rx="6" ry="3.5" fill="#F7A6A0" opacity=".55" />
          <ellipse cx="144" cy="112" rx="6" ry="3.5" fill="#F7A6A0" opacity=".55" />
          <path d="M113 119q7 6 14 0" stroke="#C9614F" strokeWidth="2.2" fill="#E98C7F" strokeLinecap="round" />
          {/* fringe and side hair */}
          <path d="M82 94c-2-34 18-52 40-52 24 0 40 18 38 48-6-10-12-18-20-22-2 8-8 14-16 16 2-6 2-12 0-16-8 10-22 18-42 26Z" fill="url(#hg-hair)" />
          <path d="M84 88c-6 18-6 40 2 58 4-14 6-30 4-46Z" fill="url(#hg-hair)" className="faq-lock" />
          <path d="M156 88c6 18 6 40-2 58-4-14-6-30-4-46Z" fill="url(#hg-hair)" className="faq-lock" />
          <path d="M100 52q16-8 36 0" stroke="#A86A45" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />
        </g>
      </g>
      {/* sparkles */}
      <path d="M206 64l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#F59E0B" className="faq-twinkle" />
      <path d="M30 128l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#6633EC" opacity=".6" className="faq-twinkle" />
    </svg>
  );
}
