"use client";

import { useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { imageSmall } from "@/lib/api";
import { shortInr } from "@/lib/utils";

// Endless strip of a lister's homes. Stops on hover and focus, with a button
// to stop it for good. The second copy only fills the loop.
export default function PhotoMarquee({ listings }) {
  const [paused, setPaused] = useState(false);
  const all = listings.filter((p) => p.coverUrl).slice(0, 12);
  if (all.length < 3) return null;
  const row = Array.from({ length: Math.ceil(8 / all.length) }, () => all).flat();
  return (
    <div className={`lp-marquee relative overflow-hidden border-b border-slate-100 bg-white py-5 ${paused ? "lp-paused" : ""}`}>
      <div className="lp-track flex w-max" style={{ animationDuration: `${row.length * 5}s` }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy ? "true" : undefined} className="flex shrink-0">
            {row.map((p, i) => {
              const extra = copy || i >= all.length;
              return (
                <li key={i} aria-hidden={extra ? "true" : undefined} className="mr-4">
                  <Link href={`/properties/${p.slug}`} tabIndex={extra ? -1 : undefined} className="relative block h-32 w-52 overflow-hidden rounded-2xl bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:h-36 sm:w-60">
                    <img src={imageSmall(p.coverUrl)} alt="" width="240" height="144" className="h-full w-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-2 pt-8 text-white">
                      <span className="block truncate text-xs font-semibold">{p.title}</span>
                      <span className="block truncate text-[11px] text-white/85">{[p.price ? shortInr(p.price) : "", p.locality || p.city].filter(Boolean).join(" · ")}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play the moving photos" : "Pause the moving photos"} className="absolute bottom-7 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-heading shadow-lg hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary motion-reduce:hidden">
        {paused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
      </button>
    </div>
  );
}
