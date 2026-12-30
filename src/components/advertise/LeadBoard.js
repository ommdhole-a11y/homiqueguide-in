"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { CalendarCheck, PhoneCall, UserPlus } from "lucide-react";
import { useStage } from "./Stage";

const COLS = [[UserPlus, "New"], [PhoneCall, "Contacted"], [CalendarCheck, "Site visit"]];
const LEADS = [["2 BHK, Baner", ["Budget ₹85 lakh", "Call on Friday", "Saturday, 11 am"]], ["Shop, Wakad", ["To rent", "Call tomorrow", "Sunday, 4 pm"]], ["Plot, Talegaon", ["Wants details", "Call on Monday", "Saturday, 5 pm"]]];

// A small working copy of the dashboard's lead board: tap a card and it slides
// to its next stage. The first card moves by itself once, to show that it can.
export default function LeadBoard() {
  const [at, setAt] = useState([0, 0, 2]);
  const cards = useRef([]);
  const from = useRef(null);
  function move(i) {
    from.current = [i, cards.current[i]?.getBoundingClientRect(), document.activeElement === cards.current[i]];
    setAt((a) => a.map((v, k) => (k === i ? (v + 1) % 3 : v)));
  }
  const [ref] = useStage(() => setTimeout(() => { if (!from.current) move(0); }, 900));
  useLayoutEffect(() => {
    if (!from.current) return;
    const [i, was, focused] = from.current;
    const el = cards.current[i];
    if (!el || !was) return;
    if (focused) el.focus({ preventScroll: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const now = el.getBoundingClientRect();
    const x = was.left - now.left, y = was.top - now.top;
    el.animate([{ transform: `translate(${x}px,${y}px)`, zIndex: 5 }, { transform: `translate(${x / 2}px,${y / 2 - 14}px) rotate(3deg)`, zIndex: 5 }, { transform: "none", zIndex: 5 }], { duration: 620, easing: "cubic-bezier(.3,.7,.2,1)" });
  }, [at]);
  return (
    <figure ref={ref} className="mt-7">
      <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
        {COLS.map(([Icon, name], c) => (
          <div key={name} className="min-h-[15.5rem] rounded-2xl bg-white/70 p-1.5 sm:p-3">
            <p className="flex items-center gap-1.5 px-1 py-1.5 text-xs font-bold text-heading sm:text-sm"><Icon className="hidden h-4 w-4 text-primary sm:block" /> {name}</p>
            <div className="mt-1 space-y-1.5 sm:space-y-2">
              {LEADS.map(([title, notes], i) => at[i] === c && (
                <button key={title} ref={(el) => { cards.current[i] = el; }} type="button" onClick={() => move(i)} aria-label={`${title}, ${name}. Move to ${COLS[(c + 1) % 3][1]}`} className="relative block w-full rounded-xl bg-white p-2 text-left shadow-[0_2px_10px_rgba(27,20,102,.12)] transition-shadow hover:shadow-[0_8px_22px_rgba(27,20,102,.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:p-3">
                  <span className="block text-[13px] font-bold leading-snug text-heading sm:text-sm">{title}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-body">{notes[c]}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-body">Example leads. Tap a card to move it.</figcaption>
    </figure>
  );
}
