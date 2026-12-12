"use client";

import { useEffect, useState } from "react";
import { Building2, ChevronLeft, ChevronRight, X, Images } from "lucide-react";
import { assetUrl, imageSrcSet, imageSmall } from "@/lib/api";

export default function Gallery({ images = [], title }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const count = images.length;
  const go = (d) => setIndex((i) => (i + d + count) % count);

  useEffect(() => {
    if (!open) return;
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

  if (!count) {
    return (
      <div className="flex h-72 items-center justify-center rounded-xl bg-gradient-to-br from-primary-light to-secondary-light md:h-96">
        <Building2 className="h-20 w-20 text-primary/30" />
      </div>
    );
  }

  const img = images[index];
  return (
    <div>
      <div className="relative overflow-hidden rounded-xl bg-slate-900">
        {/* The whole photo is shown (never cropped); a blurred copy fills the sides. */}
        <img src={imageSmall(img.url)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
        <button type="button" onClick={() => setOpen(true)} className="relative block w-full" aria-label="Open photo viewer">
          <img
            src={assetUrl(img.url)}
            srcSet={imageSrcSet(img.url)}
            sizes="(min-width: 1024px) 66vw, 100vw"
            alt={img.alt || img.caption || `${title} photo ${index + 1}`}
            className="aspect-[16/10] w-full object-contain"
            fetchPriority={index === 0 ? "high" : undefined}
          />
        </button>
        {count > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white" aria-label="Previous photo"><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" onClick={() => go(1)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow hover:bg-white" aria-label="Next photo"><ChevronRight className="h-5 w-5" /></button>
          </>
        )}
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white"><Images className="h-3.5 w-3.5" /> {index + 1} / {count}</span>
      </div>
      {count > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((m, i) => (
            <button key={m.url} type="button" onClick={() => setIndex(i)} className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg ring-2 ${i === index ? "ring-primary" : "ring-transparent opacity-80 hover:opacity-100"}`} aria-label={`Show photo ${i + 1}`}>
              <img src={imageSmall(m.url)} alt={m.alt || ""} loading="lazy" className="h-full w-full bg-slate-100 object-contain" />
            </button>
          ))}
        </div>
      )}
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label="Photo viewer">
          <button type="button" onClick={() => setOpen(false)} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Close"><X className="h-6 w-6" /></button>
          {count > 1 && <button type="button" onClick={() => go(-1)} className="absolute left-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" aria-label="Previous photo"><ChevronLeft className="h-6 w-6" /></button>}
          <img src={assetUrl(img.url)} alt={img.alt || img.caption || `${title} photo ${index + 1}`} className="max-h-[85vh] max-w-full rounded-lg object-contain" />
          {count > 1 && <button type="button" onClick={() => go(1)} className="absolute right-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" aria-label="Next photo"><ChevronRight className="h-6 w-6" /></button>}
          {img.caption && <p className="absolute bottom-6 text-sm text-white/80">{img.caption}</p>}
        </div>
      )}
    </div>
  );
}
