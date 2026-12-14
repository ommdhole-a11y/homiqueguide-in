"use client";

import { useState } from "react";
import { JsonLd, faqLd } from "@/lib/seo";
import { Plus, Minus, HelpCircle, KeyRound, FileText, IndianRupee, Home, Users } from "lucide-react";
import { cn } from "@/lib/utils";

function Illustration() {
  return (
    <div className="relative mx-auto h-72 w-full max-w-md sm:h-96">
      <div className="absolute left-0 top-0 h-56 w-3/5 rounded-3xl bg-gradient-to-b from-white to-violet-100 shadow-sm ring-1 ring-violet-100 sm:h-72">
        <Home className="absolute bottom-8 left-1/2 h-24 w-24 -translate-x-1/2 text-primary/70 sm:h-32 sm:w-32" />
        <HelpCircle className="absolute left-6 top-6 h-8 w-8 text-secondary/60" />
        <IndianRupee className="absolute right-6 top-10 h-7 w-7 text-primary/50" />
      </div>
      <div className="absolute bottom-0 right-0 h-56 w-3/5 rounded-3xl bg-gradient-to-b from-white to-violet-200 shadow-lg ring-1 ring-violet-100 sm:h-72">
        <Users className="absolute bottom-8 left-1/2 h-24 w-24 -translate-x-1/2 text-secondary/70 sm:h-32 sm:w-32" />
        <KeyRound className="absolute left-6 top-8 h-7 w-7 text-primary/50" />
        <FileText className="absolute right-6 top-6 h-8 w-8 text-secondary/50" />
      </div>
    </div>
  );
}

export default function FaqAccordion({ faqs = [] }) {
  const [open, setOpen] = useState(0);
  if (!faqs.length) return null;

  return (
    <section className="bg-slate-50 py-14 md:py-20">
      <JsonLd data={faqLd(faqs.map((f) => ({ q: f.question, a: f.answer })))} />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="order-2 lg:order-1">
          <Illustration />
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Frequently asked questions</h2>
          <p className="mt-2 text-sm text-muted sm:text-base">
            Quick answers about buying, renting and listing with HomiqueGuide.
          </p>
          <div className="mt-6 space-y-3">
            {faqs.slice(0, 6).map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={f.id || f.question}
                  className={cn(
                    "rounded-2xl transition-all",
                    isOpen ? "bg-white shadow-[0_10px_30px_-10px_rgba(79,70,229,0.35)] ring-1 ring-primary/15" : "bg-transparent"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold text-heading sm:text-lg">{f.question}</span>
                    <span
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2",
                        isOpen ? "border-primary text-primary" : "border-heading text-heading"
                      )}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-body">{f.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
