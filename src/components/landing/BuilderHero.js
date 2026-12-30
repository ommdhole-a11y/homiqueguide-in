"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

// Two towers at night. Every lit window is a buyer who asked; tapping one shows
// who it is. Windows are numbered row by row from the top.
const TOWERS = [[4, 8], [5, 10]];
const BUYERS = { "0-6": ["Anita", "2 BHK", "Wants the floor plan"], "1-8": ["Rahul", "3 BHK", "Site visit on Saturday"], "0-17": ["Meera", "2 BHK", "Asked about possession"], "1-21": ["Imran", "3 BHK", "Comparing two floors"], "0-27": ["Joseph", "Shop", "Wants a call today"], "1-34": ["Kavita", "2 BHK", "Asked for the RERA number"], "1-42": ["Sanjay", "3 BHK", "Second visit planned"] };
const KEYS = Object.keys(BUYERS);

export default function BuilderTowers() {
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(false);
  useEffect(() => { setAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (!auto) return undefined;
    const t = setTimeout(() => setAt((at + 1) % KEYS.length), 2600);
    return () => clearTimeout(t);
  }, [auto, at]);
  const [name, type, ask] = BUYERS[KEYS[at]];
  return (
    <div className="lh-builder">
      <div className="lh-towers">
        {TOWERS.map(([cols, rows], t) => (
          <div key={t} className="lh-tower" style={{ "--cols": cols }}>
            {Array.from({ length: cols * rows }, (_, i) => {
              const k = KEYS.indexOf(`${t}-${i}`);
              return k < 0 ? <i key={i} /> : <button key={i} type="button" style={{ "--k": k }} aria-pressed={at === k} aria-label={`${BUYERS[KEYS[k]][0]}, ${BUYERS[KEYS[k]][1]}`} onClick={() => { setAuto(false); setAt(k); }} />;
            })}
          </div>
        ))}
      </div>
      <div className="lh-buyer">
        <span aria-hidden="true" className="lh-face">{name[0]}</span>
        <p key={at} className="lh-who"><b>{name}, {type}</b><span>{ask}</span></p>
        <button type="button" onClick={() => setAuto(!auto)} aria-label={auto ? "Stop" : "Play"}>{auto ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
      </div>
      <p className="lh-note">Example buyers. Tap a lit window.</p>
    </div>
  );
}
