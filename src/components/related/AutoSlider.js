"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Horizontal card slider: swipe or scroll by hand, arrows on desktop, and it
// moves on by itself every few seconds. It pauses while the pointer or keyboard
// focus is on it, while the tab is hidden, and for people who prefer less motion.
export default function AutoSlider({ children, label, interval = 4000 }) {
  const track = useRef(null);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  const step = useCallback((dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild;
    const width = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: dir * width, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce || count < 2) return undefined;
    const id = setInterval(() => !document.hidden && step(1), interval);
    return () => clearInterval(id);
  }, [paused, count, interval, step]);

  const onScroll = () => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!card) return;
    setActive(Math.round(el.scrollLeft / (card.getBoundingClientRect().width + 16)));
  };

  if (!count) return null;

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div
        ref={track}
        onScroll={onScroll}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth scroll-px-4 px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <div className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/4)]">{child}</div>
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous"
            className="absolute -left-4 top-[38%] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-heading shadow-lg ring-1 ring-slate-100 transition hover:bg-primary hover:text-white lg:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next"
            className="absolute -right-4 top-[38%] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-heading shadow-lg ring-1 ring-slate-100 transition hover:bg-primary hover:text-white lg:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="mt-2 flex justify-center gap-1.5" aria-hidden="true">
            {Array.from({ length: count }, (_, i) => (
              <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-primary" : "w-1.5 bg-slate-300"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
