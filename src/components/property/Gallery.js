"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, ChevronLeft, ChevronRight, X, Images, ArrowLeft } from "lucide-react";
import { assetUrl, imageSrcSet, imageSmall } from "@/lib/api";

// Big photo on top (full width on phones, swipe to change), labelled thumbnails
// below, and a full-screen viewer. Photos are always shown whole, never cropped:
// a blurred copy of the same photo fills the empty sides.
export default function Gallery({ images = [], title, overlay = null }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const strip = useRef(null);
  const touch = useRef(null);
  const count = images.length;
  const go = (d) => setIndex((i) => (i + d + count) % count);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  });

  // Keep the active thumbnail in view (scrolls the strip only, not the page).
  useEffect(() => {
    const box = strip.current;
    const el = box?.children[index];
    if (box && el) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [index]);

  const back = () => (window.history.length > 1 ? router.back() : router.push("/properties"));
  const onTouchStart = (e) => (touch.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touch.current == null || count < 2) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touch.current = null;
  };

  const roundBtn = "flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-heading shadow-md backdrop-blur transition hover:scale-105 active:scale-95";
  const label = (m, i) => m.caption || (i === 0 ? "Cover" : `Photo ${i + 1}`);
  const topBar = (
    <div className="absolute inset-x-3 top-3 flex items-center justify-between sm:inset-x-4 sm:top-4">
      <button type="button" onClick={back} className={roundBtn} aria-label="Back"><ArrowLeft className="h-5 w-5" /></button>
      <div className="flex gap-2">{overlay}</div>
    </div>
  );

  if (!count) {
    return (
      <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-primary-light to-secondary-light sm:rounded-3xl lg:aspect-[16/10]">
        <Building2 className="h-20 w-20 text-primary/30" />
        {topBar}
      </div>
    );
  }

  const img = images[index];
  return (
    <div>
      <div className="group relative overflow-hidden bg-slate-900 sm:rounded-3xl" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <img key={`bg-${img.url}`} src={imageSmall(img.url)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
        <button type="button" onClick={() => setOpen(true)} className="relative block w-full" aria-label="Open photo viewer">
          <img
            key={img.url}
            src={assetUrl(img.url)}
            srcSet={imageSrcSet(img.url)}
            sizes="(min-width: 1024px) 760px, 100vw"
            alt={img.alt || img.caption || `${title} photo ${index + 1}`}
            className="animate-photo-in aspect-[4/3] w-full object-contain lg:aspect-[16/10]"
            fetchPriority={index === 0 ? "high" : undefined}
          />
        </button>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/30 to-transparent" />
        {topBar}

        {count > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} className={`${roundBtn} absolute left-3 top-1/2 hidden -translate-y-1/2 opacity-0 group-hover:opacity-100 sm:flex`} aria-label="Previous photo"><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" onClick={() => go(1)} className={`${roundBtn} absolute right-3 top-1/2 hidden -translate-y-1/2 opacity-0 group-hover:opacity-100 sm:flex`} aria-label="Next photo"><ChevronRight className="h-5 w-5" /></button>
          </>
        )}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <span className="max-w-[70%] truncate rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur">{label(img, index)}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            <Images className="h-3.5 w-3.5" /> {index + 1}/{count}
          </span>
        </div>
        {count > 1 && (
          <div className="pointer-events-none absolute bottom-12 left-1/2 flex -translate-x-1/2 gap-1.5 sm:hidden" aria-hidden="true">
            {images.slice(0, 8).map((m, i) => (
              <span key={m.url} className={`h-1.5 rounded-full bg-white transition-all ${i === index ? "w-5" : "w-1.5 opacity-60"}`} />
            ))}
          </div>
        )}
      </div>

      {count > 1 && (
        <div ref={strip} className="no-scrollbar mt-3 flex snap-x gap-2.5 overflow-x-auto scroll-smooth scroll-px-4 px-4 py-1.5 sm:px-1">
          {images.map((m, i) => (
            <button
              key={m.url}
              type="button"
              onClick={() => setIndex(i)}
              className={`relative h-20 w-28 shrink-0 snap-start overflow-hidden rounded-2xl bg-slate-100 ring-2 ring-offset-2 transition duration-300 sm:h-24 sm:w-36 ${
                i === index ? "ring-primary" : "ring-transparent opacity-75 hover:opacity-100"
              }`}
              aria-label={`Show ${label(m, i)}`}
              aria-current={i === index}
            >
              <img src={imageSmall(m.url)} alt={m.alt || ""} loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/75 to-transparent px-2 pb-1.5 pt-4 text-center text-[11px] font-semibold text-white">
                {label(m, i)}
              </span>
            </button>
          ))}
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label="Photo viewer" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <button type="button" onClick={() => setOpen(false)} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Close"><X className="h-6 w-6" /></button>
          {count > 1 && <button type="button" onClick={() => go(-1)} className="absolute left-4 hidden rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:block" aria-label="Previous photo"><ChevronLeft className="h-6 w-6" /></button>}
          <img key={`full-${img.url}`} src={assetUrl(img.url)} alt={img.alt || img.caption || `${title} photo ${index + 1}`} className="animate-photo-in max-h-[85vh] max-w-full rounded-lg object-contain" />
          {count > 1 && <button type="button" onClick={() => go(1)} className="absolute right-4 hidden rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:block" aria-label="Next photo"><ChevronRight className="h-6 w-6" /></button>}
          <p className="absolute bottom-6 text-sm text-white/80">{label(img, index)} · {index + 1} / {count}</p>
        </div>
      )}
    </div>
  );
}
