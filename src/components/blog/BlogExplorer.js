"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { PostCard } from "./PostCard";

// Search box and topic filter for the blog list. Every post is in the page HTML
// (good for search engines); filtering only hides cards in the browser.
export default function BlogExplorer({ posts, categories }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");

  // The header search box sends readers here as /blog?q=...
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("q");
    if (fromUrl) {
      setQ(fromUrl.slice(0, 100));
      document.getElementById("guides")?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return posts.filter((p) => {
      if (cat && p.category !== cat) return false;
      const text = `${p.title} ${p.excerpt} ${p.category}`.toLowerCase();
      return words.every((w) => text.includes(w));
    });
  }, [posts, q, cat]);

  const used = categories.filter((c) => posts.some((p) => p.category === c.slug));
  const tab = (active) =>
    `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active ? "bg-primary text-white shadow-md shadow-primary/25" : "bg-white text-body ring-1 ring-slate-200 hover:text-primary hover:ring-primary/40"}`;

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Filter by topic">
          <button type="button" role="tab" aria-selected={!cat} onClick={() => setCat("")} className={tab(!cat)}>
            All guides
          </button>
          {used.map((c) => (
            <button key={c.slug} type="button" role="tab" aria-selected={cat === c.slug} onClick={() => setCat(c.slug)} className={tab(cat === c.slug)}>
              {c.name}
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:w-80">
          <span className="sr-only">Search guides</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search guides, e.g. stamp duty"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-heading outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:bg-slate-100">
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      <p className="mt-5 text-sm text-muted" aria-live="polite">
        {shown.length} {shown.length === 1 ? "guide" : "guides"}
        {q && <> for “{q}”</>}
      </p>

      {shown.length ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((post) => (
            <PostCard key={post.slug} post={post} as="h2" />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
          <p className="font-semibold text-heading">No guides match your search.</p>
          <button type="button" onClick={() => { setQ(""); setCat(""); }} className="mt-3 text-sm font-bold text-primary hover:underline">
            Show all guides
          </button>
        </div>
      )}
    </div>
  );
}
