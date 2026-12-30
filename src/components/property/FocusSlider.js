"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import ListingCard from "./ListingCard";

const GAP = 20;
const EVERY = 3500;
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Property slider: the card in the middle grows, the ones beside it step back.
// The row runs to both edges of the screen (the sections around it have px-4 sm:px-6).
// It is a normal scroller (swipe, trackpad, arrows) that moves on by itself and
// has no end: with five or more homes the row is repeated on both sides and the
// scroll position jumps back by one full row, which nobody can see.
// It waits while someone points at it, tabs into it, touched it a moment ago, or
// cannot see it, and never moves by itself for people who prefer less motion.
export default function FocusSlider({ items, label }) {
  const track = useRef(null);
  const frame = useRef(0);
  const hold = useRef({ over: false, until: 0, seen: false });
  const [endless, setEndless] = useState(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [calm, setCalm] = useState(false);
  const count = items.length;
  const row = endless ? [0, 1, 2].flatMap((n) => items.map((p) => ({ p, n }))) : items.map((p) => ({ p, n: 1 }));

  useEffect(() => {
    setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setEndless(count >= 5);
  }, [count]);

  const middle = (el, card) => card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2;
  const nearest = (el) => {
    let best = 0;
    let gap = Infinity;
    [...el.children].forEach((c, i) => {
      const d = Math.abs(middle(el, c) - el.scrollLeft);
      if (d < gap) { gap = d; best = i; }
    });
    return best;
  };

  // Size of every card from its distance to the middle, straight to the DOM: no
  // React render while scrolling.
  const paint = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const c of el.children) {
      const far = Math.min(1, Math.abs(middle(el, c) - el.scrollLeft) / (c.offsetWidth + GAP));
      const near = 1 - far;
      const box = c.firstElementChild;
      box.style.transform = reduce ? "" : `scale(${(0.92 + 0.14 * near).toFixed(3)})`;
      c.style.zIndex = near > 0.5 ? 2 : 1;
    }
    setActive(nearest(el) % count);
  }, [count]);

  useIsoLayout(() => {
    const el = track.current;
    if (!el) return undefined;
    if (endless) el.scrollTo({ left: middle(el, el.children[count]), behavior: "instant" });
    paint();
    const again = () => paint();
    window.addEventListener("resize", again);
    return () => window.removeEventListener("resize", again);
  }, [endless, count, paint]);

  const onScroll = () => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(paint);
  };

  // Back to the middle copy, only when the row stands still.
  const settle = useCallback(() => {
    const el = track.current;
    if (!el || !endless) return;
    const at = nearest(el);
    if (at >= count && at < 2 * count) return;
    const full = el.children[count].offsetLeft - el.children[0].offsetLeft;
    el.scrollTo({ left: el.scrollLeft + (at < count ? full : -full), behavior: "instant" });
    paint();
  }, [endless, count, paint]);

  const step = useCallback((dir) => {
    const el = track.current;
    if (!el) return;
    settle();
    let to = nearest(el) + dir;
    if (!endless) to = (to + count) % count;
    const card = el.children[to];
    if (card) el.scrollTo({ left: middle(el, card), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [settle, endless, count]);

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => { hold.current.seen = e.isIntersecting; }, { threshold: 0.35 });
    io.observe(el);
    let quiet;
    const wait = () => { clearTimeout(quiet); quiet = setTimeout(settle, 160); };
    el.addEventListener("scroll", wait, { passive: true });
    return () => { io.disconnect(); clearTimeout(quiet); el.removeEventListener("scroll", wait); };
  }, [settle]);

  useEffect(() => {
    if (!playing || calm || count < 2) return undefined;
    const id = setInterval(() => {
      const h = hold.current;
      if (!document.hidden && h.seen && !h.over && Date.now() > h.until) step(1);
    }, EVERY);
    return () => clearInterval(id);
  }, [playing, calm, count, step]);

  const rest = () => { hold.current.until = Date.now() + 6000; };
  const round = "flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary shadow-md ring-1 ring-slate-200 transition hover:bg-primary hover:text-white";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") hold.current.over = true; }}
      onPointerLeave={() => { hold.current.over = false; }}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) hold.current.over = true; }}
      onBlur={() => { hold.current.over = false; }}
      onTouchStart={rest}
      onTouchEnd={rest}
    >
      <div
        ref={track}
        onScroll={onScroll}
        style={{ gap: GAP }}
        className="relative -mx-4 flex sm:-mx-6 snap-x snap-mandatory overflow-x-auto px-[calc(50%-min(39vw,150px))] py-7 [scrollbar-width:none] sm:px-[calc(50%-150px)] [&::-webkit-scrollbar]:hidden"
      >
        {row.map(({ p, n }, i) => (
          <div key={`${n}-${p.slug}`} aria-hidden={n !== 1 || undefined} className="relative w-[min(78vw,300px)] shrink-0 snap-center">
            <div className={`h-full origin-center will-change-transform ${i % count === 0 && n === 1 ? "scale-[1.06]" : "scale-[0.92]"}`}>
              <ListingCard p={p} compact copy={n !== 1} />
            </div>
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="flex items-center justify-center gap-4">
          <button type="button" onClick={() => { rest(); step(-1); }} aria-label="Previous property" className={round}><ChevronLeft className="h-5 w-5" /></button>
          <div className="flex gap-1.5" aria-hidden="true">
            {items.map((p, i) => <span key={p.slug} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-primary" : "w-1.5 bg-slate-300"}`} />)}
          </div>
          <button type="button" onClick={() => { rest(); step(1); }} aria-label="Next property" className={round}><ChevronRight className="h-5 w-5" /></button>
          {!calm && <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Stop automatic sliding" : "Start automatic sliding"} className="flex h-11 w-11 items-center justify-center rounded-full text-muted transition hover:text-primary">{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>}
        </div>
      )}
    </div>
  );
}
