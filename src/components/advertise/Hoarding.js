"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, UserPlus } from "lucide-react";

// A tri-vision hoarding, the kind seen over Indian roads: the board turns in
// strips from one advert to the next. At rest it is one plain picture; the
// strips exist only while it turns, so nothing is lost without JavaScript.
const FACES = [
  { key: "owner", label: "Owner", words: ["Your", "home", "here"], img: "/advertise/couple-900.webp", small: "/advertise/couple-520.webp", ask: "Shop, Wakad", more: "Wants to rent" },
  { key: "agent", label: "Broker", words: ["Your", "name", "here"], img: "/advertise/agent-460.webp", ask: "2 BHK, Baner", more: "Budget ₹85 lakh" },
  { key: "developer", label: "Builder", words: ["Your", "project", "here"], img: "/advertise/homes-900.webp", ask: "3 BHK, Hinjewadi", more: "Wants a site visit" },
];
const STRIPS = 10;
const TURN = 1250; // the last strip has stopped by then

const Face = ({ f, first }) => (
  <div className={`adv-face adv-face-${f.key}`}>
    <img src={f.img} srcSet={f.small ? `${f.small} 520w, ${f.img} 900w` : undefined} sizes={f.small ? "(max-width: 767px) 60vw, 380px" : undefined} alt="" fetchPriority={first ? "high" : undefined} />
    <p>{f.words.map((w) => <span key={w}>{w}</span>)}</p>
  </div>
);

export default function Hoarding() {
  const [at, setAt] = useState(0);
  const [next, setNext] = useState(null); // face the board is turning to
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(true);
  const box = useRef(null);

  function show(i) {
    if (next !== null || i === at) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAt(i); else setNext(i);
  }
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
    const load = setTimeout(() => FACES.slice(1).forEach((f) => { new Image().src = f.img; }), 1200);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(box.current);
    return () => { clearTimeout(load); io.disconnect(); };
  }, []);
  useEffect(() => {
    if (next === null) return undefined;
    const t = setTimeout(() => { setAt(next); setNext(null); }, TURN);
    return () => clearTimeout(t);
  }, [next]);
  useEffect(() => {
    if (!auto || !seen || next !== null) return undefined;
    const t = setTimeout(() => setNext((at + 1) % FACES.length), 4200);
    return () => clearTimeout(t);
  }, [auto, seen, at, next]);

  const on = next ?? at;
  return (
    <div ref={box} className="adv-hoarding">
      <span aria-hidden="true" className="adv-post adv-post-1" /><span aria-hidden="true" className="adv-post adv-post-2" />
      <div aria-hidden="true" className="adv-lamps"><i /><i /><i /></div>
      <div className="adv-board" aria-hidden="true">
        <div className="adv-screen">
          <Face key={at} f={FACES[at]} first={at === 0} />
          {next !== null && <div className="adv-strips">{Array.from({ length: STRIPS }, (_, i) => (
            <div key={i} className="adv-strip" style={{ "--i": i }}>
              {[at, next].map((k, side) => <div key={side} className={side ? "adv-side adv-side-2" : "adv-side"}><div className="adv-slice"><Face f={FACES[k]} /></div></div>)}
            </div>
          ))}</div>}
        </div>
      </div>
      <div className="adv-plates" role="group" aria-label="See the board for">
        {FACES.map((f, i) => <button key={f.key} type="button" aria-pressed={on === i} onClick={() => { setAuto(false); show(i); }}>{f.label}</button>)}
        <button type="button" className="adv-pause" onClick={() => setAuto(!auto)} aria-label={auto ? "Stop the board" : "Play the board"}>{auto ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
      </div>
      <img src="/advertise/phone-460.webp" srcSet="/advertise/phone-260.webp 260w, /advertise/phone-460.webp 460w" sizes="(max-width: 767px) 90px, 180px" width="460" height="1277" alt="A property seller smiling at an enquiry on his phone" className="adv-man" />
      <div key={at} aria-hidden="true" className={`adv-ping ${next !== null ? "adv-ping-out" : ""}`}>
        <span><UserPlus className="h-4 w-4" /></span>
        <p><small>Example enquiry</small><b>{FACES[at].ask}</b><em>{FACES[at].more}</em></p>
      </div>
    </div>
  );
}
