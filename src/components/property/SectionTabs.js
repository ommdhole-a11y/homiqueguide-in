"use client";

import { useEffect, useRef, useState } from "react";

// Sticky tabs that jump to each part of the listing and follow the scroll.
export default function SectionTabs({ tabs }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const bar = useRef(null);

  useEffect(() => {
    const els = tabs.map((t) => document.getElementById(t.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: "-130px 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [tabs]);

  // Keep the active tab visible in the scrollable bar.
  useEffect(() => {
    const box = bar.current;
    const el = box?.querySelector(`[data-tab="${active}"]`);
    if (box && el) box.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  const jump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: "smooth" });
    setActive(id);
  };

  return (
    <nav className="sticky top-[60px] z-30 -mx-4 border-b border-slate-200 bg-white/95 backdrop-blur sm:mx-0 lg:top-[76px]" aria-label="Listing sections">
      <div ref={bar} className="no-scrollbar flex gap-1 overflow-x-auto px-4 sm:px-0">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            data-tab={t.id}
            onClick={() => jump(t.id)}
            className={`relative shrink-0 px-3 py-3.5 text-sm font-semibold transition-colors ${active === t.id ? "text-primary" : "text-muted hover:text-heading"}`}
            aria-current={active === t.id ? "true" : undefined}
          >
            {t.label}
            <span className={`absolute inset-x-2 bottom-0 h-[3px] rounded-full bg-primary transition-transform duration-300 ${active === t.id ? "scale-x-100" : "scale-x-0"}`} />
          </button>
        ))}
      </div>
    </nav>
  );
}
