"use client";

import "leaflet/dist/leaflet.css";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, List, Loader2, LocateFixed, Map as MapIcon, MapPin, Minus, Plus, X } from "lucide-react";
import { API_BASE, imageSmall } from "@/lib/api";
import { shortInr } from "@/lib/utils";
import { useCity } from "@/components/city/CityProvider";
import { dealOf } from "@/lib/deals";

const SHOW = [["", "All"], ["buy", "Buy"], ["rent", "Rent"], ["projects", "New projects"], ["commercial", "Commercial"], ["plots", "Plots & land"]];
const TONE = { buy: "#6633EC", rent: "#0E8F6E", projects: "#C2410C", commercial: "#1D4ED8", plots: "#A16207" };
const RADII = [5, 10, 20, 40, 50, 100];
const INDIA = { lat: 22.6, lon: 79.6 };
const esc = (s) => String(s ?? "").replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#39;" })[c]);
const priceOf = (p) => (p.price ? `${shortInr(p.price)}${p.purpose === "rent" ? "/mo" : ""}` : "Ask price");

// Live listings around a point: price pins, a radius circle and a list that
// match each other. The centre is the visitor's city, their own location, or
// any place they drag the map to and search.
export default function PropertyMap() {
  const { city, ready, openPicker } = useCity();
  const [at, setAt] = useState(null); // { lat, lon, name, own }
  const [km, setKm] = useState(40);
  const [show, setShow] = useState("");
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(true);
  const [note, setNote] = useState("");
  const [active, setActive] = useState("");
  const [moved, setMoved] = useState(false);
  const [view, setView] = useState("map"); // phones: map or list
  const [mapOk, setMapOk] = useState(false);
  const box = useRef(null); const map = useRef(null); const L = useRef(null);
  const pins = useRef({}); const layer = useRef(null); const ring = useRef(null); const quiet = useRef(false);

  // Follow the chosen city.
  useEffect(() => {
    if (!ready) return;
    setAt(city ? { lat: city.lat, lon: city.lon, name: city.name } : null);
    setActive("");
  }, [city, ready]);

  // Create the map once.
  useEffect(() => {
    let dead = false;
    import("leaflet").then((mod) => {
      if (dead || map.current || !box.current) return;
      const lf = mod.default || mod;
      L.current = lf;
      const m = lf.map(box.current, { zoomControl: false, scrollWheelZoom: true, minZoom: 4, maxZoom: 18 }).setView([INDIA.lat, INDIA.lon], 5);
      // OpenStreetMap needs to see which site is asking; the page's own policy hides it.
      lf.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, referrerPolicy: "strict-origin-when-cross-origin", attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(m);
      layer.current = lf.layerGroup().addTo(m);
      m.on("dragend", () => setMoved(true));
      map.current = m;
      setMapOk(true);
    });
    return () => { dead = true; map.current?.remove(); map.current = null; };
  }, []);

  // Load homes for the centre, radius and kind.
  useEffect(() => {
    if (!ready) return undefined;
    let alive = true;
    setBusy(true);
    const c = at || INDIA;
    const t = setTimeout(() => {
      fetch(`${API_BASE}/public/india/nearby?${new URLSearchParams({ lat: c.lat, lon: c.lon, km: at ? km : 0, show, limit: 200 })}`)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error()))).then((r) => { if (alive) { setData(r.data); setBusy(false); } })
        .catch(() => { if (alive) { setData({ total: 0, items: [], error: true }); setBusy(false); } });
    }, 220);
    return () => { alive = false; clearTimeout(t); };
  }, [at, km, show, ready]);

  const items = useMemo(() => (data?.items || []).filter((p) => p.point), [data]);

  // Circle, "you are here" dot and the zoom that fits the radius.
  useEffect(() => {
    const m = map.current; const lf = L.current;
    if (!m || !lf) return;
    ring.current?.remove(); ring.current = null;
    if (!at) { m.setView([INDIA.lat, INDIA.lon], 5); return; }
    const circle = lf.circle([at.lat, at.lon], { radius: km * 1000, color: "#6633EC", weight: 2, dashArray: "6 6", fillColor: "#6633EC", fillOpacity: 0.06, interactive: false });
    const dot = lf.marker([at.lat, at.lon], { interactive: false, icon: lf.divIcon({ className: "", iconSize: [18, 18], html: '<span class="hq-here"></span>' }) });
    ring.current = lf.layerGroup([circle, dot]).addTo(m);
    m.fitBounds(lf.latLng(at.lat, at.lon).toBounds(km * 2000), { padding: [10, 10] });
    setMoved(false);
  }, [at, km, mapOk]);

  // Price pins. Homes at the same spot are spread a little so each can be tapped.
  useEffect(() => {
    const lf = L.current;
    if (!lf || !layer.current) return;
    layer.current.clearLayers(); pins.current = {};
    const seen = {};
    for (const p of items) {
      const k = `${p.point.lat.toFixed(4)},${p.point.lon.toFixed(4)}`;
      const n = (seen[k] = (seen[k] || 0) + 1) - 1;
      const a = n * 2.4; const r = n ? 0.0016 * Math.sqrt(n) : 0;
      const mk = lf.marker([p.point.lat + r * Math.sin(a), p.point.lon + r * Math.cos(a)], { title: p.title, alt: `${p.title}, ${priceOf(p)}`, icon: lf.divIcon({ className: "hq-pin-wrap", iconSize: [0, 0], html: `<span class="hq-pin" style="--c:${TONE[dealOf(p)] || TONE.buy}">${esc(priceOf(p))}</span>` }) });
      mk.on("click", () => setActive(p.slug));
      mk.addTo(layer.current);
      pins.current[p.slug] = mk;
    }
  }, [items, mapOk]);

  useEffect(() => {
    Object.entries(pins.current).forEach(([slug, mk]) => { mk.getElement()?.querySelector(".hq-pin")?.classList.toggle("on", slug === active); mk.setZIndexOffset(slug === active ? 1000 : 0); });
    if (active && !quiet.current) document.getElementById(`mp-${active}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    quiet.current = false;
  }, [active, items]);
  useEffect(() => { if (view === "map") setTimeout(() => map.current?.invalidateSize(), 60); }, [view]);

  const locate = useCallback(() => {
    if (!navigator.geolocation) { setNote("Your browser cannot share its location. Choose a city instead."); return; }
    setNote("Finding you…");
    navigator.geolocation.getCurrentPosition(({ coords }) => { setNote(""); setAt({ lat: coords.latitude, lon: coords.longitude, name: "you", own: true }); }, () => setNote("Location is blocked in your browser. Choose a city instead."), { timeout: 10000, enableHighAccuracy: true });
  }, []);
  const searchHere = () => { const c = map.current.getCenter(); setAt({ lat: c.lat, lon: c.lng, name: "this area" }); };
  const focus = (p) => { quiet.current = true; setActive(p.slug); map.current?.flyTo([p.point.lat, p.point.lon], Math.max(map.current.getZoom(), 13), { duration: 0.6 }); };
  const sel = items.find((p) => p.slug === active);
  const place = at ? (at.own ? "near you" : at.name === "this area" ? "in this area" : at.name) : "All India";
  const next = RADII.find((r) => r > km);
  const ctl = "flex h-10 w-10 items-center justify-center rounded-xl bg-white text-heading shadow-lg ring-1 ring-slate-200 transition hover:text-primary";

  return (
    <div className="mx-auto max-w-[1500px] px-3 sm:px-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/5 sm:p-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Kind of property">
            {SHOW.map(([k, l]) => <button key={k} type="button" aria-pressed={show === k} onClick={() => { setShow(k); setActive(""); }} className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${show === k ? "bg-primary text-white" : "bg-slate-100 text-body hover:bg-primary-light hover:text-primary"}`}>{k && <span className="h-2.5 w-2.5 rounded-full ring-2 ring-white" style={{ background: TONE[k] }} />}{l}</button>)}
          </div>
          <div className="flex flex-wrap items-center gap-3 xl:ml-auto">
            <button type="button" onClick={openPicker} className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-2 text-sm font-semibold text-heading hover:bg-primary-light hover:text-primary"><MapPin className="h-4 w-4 text-primary" /> {at?.own ? "Near you" : city?.name || "Choose city"}</button>
            <label className={`flex min-w-[230px] flex-1 items-center gap-3 text-sm font-semibold text-heading xl:w-72 xl:flex-none ${at ? "" : "opacity-40"}`}>
              Within
              <input type="range" min="0" max={RADII.length - 1} step="1" disabled={!at} value={Math.max(0, RADII.indexOf(km))} onChange={(e) => setKm(RADII[Number(e.target.value)])} aria-label="Distance" aria-valuetext={`${km} km`} className="h-2 w-full cursor-pointer accent-primary" />
              <span className="w-[4.5rem] shrink-0 whitespace-nowrap rounded-lg bg-primary-light px-2 py-1 text-center text-primary">{km} km</span>
            </label>
          </div>
        </div>
        {note && <p role="status" className="mt-2 text-sm font-medium text-amber-700">{note}</p>}

        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className={`${view === "list" ? "" : "hidden lg:block"} max-h-[72vh] min-h-[420px] space-y-2.5 overflow-y-auto pr-1 lg:h-[640px]`}>
            <h2 className="px-1 text-sm font-bold text-heading" aria-live="polite">{busy ? "Loading homes…" : `${data?.total || 0} on map · ${place}`}</h2>
            {!busy && !items.length && (
              <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center">
                <Building2 className="mx-auto h-9 w-9 text-primary/40" />
                <p className="mt-2 font-bold text-heading">{data?.error ? "Homes could not be loaded" : `No live home within ${km} km`}</p>
                <p className="mt-1 text-sm text-body">{data?.error ? "Check your connection and try again." : "Widen the distance, pick another kind, or see all of India."}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {next && at && <button type="button" onClick={() => setKm(next)} className="rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white">Search {next} km</button>}
                  <button type="button" onClick={() => setAt(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-heading">All India</button>
                </div>
              </div>
            )}
            {items.map((p) => (
              <div key={p.slug} id={`mp-${p.slug}`} className={`flex gap-3 rounded-2xl border p-2.5 transition ${active === p.slug ? "border-primary bg-primary-light/50 shadow-md" : "border-slate-200 hover:border-primary/40"}`}>
                <button type="button" onClick={() => { focus(p); setView("map"); }} aria-label={`Show ${p.title} on the map`} className="h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">{p.coverUrl ? <img src={imageSmall(p.coverUrl)} alt="" loading="lazy" className="h-full w-full object-cover" /> : <Building2 className="m-auto h-8 w-8 text-primary/30" />}</button>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-base font-extrabold text-heading">{priceOf(p)}</p>
                  <Link href={`/properties/${p.slug}`} className="line-clamp-2 text-sm font-semibold leading-snug text-heading hover:text-primary">{p.title}</Link>
                  <p className="mt-0.5 truncate text-xs text-muted">{[p.locality, p.city].filter(Boolean).join(", ")}</p>
                  <p className="mt-auto flex items-center justify-between pt-1 text-xs font-semibold">{at ? <span className="text-primary">{p.distanceKm < 1 ? (p.point?.approx ? `In ${p.city}` : "Under 1 km away") : `${p.distanceKm} km away`}</span> : <span />}<Link href={`/properties/${p.slug}`} className="inline-flex items-center gap-1 text-primary">Details <ArrowRight className="h-3 w-3" /></Link></p>
                </div>
              </div>
            ))}
          </div>

          <div className={`${view === "map" ? "" : "hidden lg:block"} relative isolate h-[72vh] min-h-[420px] overflow-hidden rounded-2xl bg-slate-100 lg:h-[640px]`}>
            <div ref={box} className="absolute inset-0 z-0" role="region" aria-label="Map of live properties" />
            {(busy || !mapOk) && <span className="absolute left-1/2 top-4 z-10 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-lg"><Loader2 className="h-4 w-4 animate-spin text-primary" /> Loading</span>}
            {moved && !busy && <button type="button" onClick={searchHere} className="absolute left-1/2 top-4 z-10 -translate-x-1/2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-xl">Search this area</button>}
            {!busy && !moved && <span className="absolute left-3 top-3 z-10 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-heading shadow-lg">{items.length} on map · {place}</span>}
            <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
              <button type="button" onClick={() => map.current?.zoomIn()} aria-label="Zoom in" className={ctl}><Plus className="h-5 w-5" /></button>
              <button type="button" onClick={() => map.current?.zoomOut()} aria-label="Zoom out" className={ctl}><Minus className="h-5 w-5" /></button>
              <button type="button" onClick={locate} aria-label="Use my location" title="Use my location" className={ctl}><LocateFixed className="h-5 w-5" /></button>
            </div>
            {sel && (
              <div className="absolute inset-x-3 bottom-7 z-10 mx-auto flex max-w-md animate-pop-in gap-3 rounded-2xl bg-white p-3 shadow-2xl">
                {sel.coverUrl && <img src={imageSmall(sel.coverUrl)} alt="" className="h-24 w-28 shrink-0 rounded-xl object-cover" />}
                <div className="min-w-0 flex-1 pr-6"><p className="font-extrabold text-heading">{priceOf(sel)}</p><p className="line-clamp-2 text-sm font-semibold text-heading">{sel.title}</p><p className="truncate text-xs text-muted">{[sel.locality, sel.city].filter(Boolean).join(", ")}{sel.point.approx ? " · area shown, not the exact spot" : ""}</p><Link href={`/properties/${sel.slug}`} className="mt-1.5 inline-flex items-center gap-1 text-sm font-bold text-primary">See details <ArrowRight className="h-4 w-4" /></Link></div>
                <button type="button" onClick={() => setActive("")} aria-label="Close" className="absolute right-2 top-2 rounded-lg p-1 text-muted hover:bg-slate-100"><X className="h-4 w-4" /></button>
              </div>
            )}
          </div>
        </div>
      </div>
      <button type="button" onClick={() => setView(view === "map" ? "list" : "map")} className="fixed bottom-20 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-heading px-5 py-3 text-sm font-bold text-white shadow-2xl lg:hidden">{view === "map" ? <><List className="h-4 w-4" /> List</> : <><MapIcon className="h-4 w-4" /> Map</>}</button>
      <style>{`
        .hq-pin{position:absolute;transform:translate(-50%,-100%);background:var(--c);color:#fff;font:800 12px/1 var(--font-dm-sans),system-ui,sans-serif;padding:7px 10px;border-radius:999px;border:2px solid #fff;box-shadow:0 4px 12px rgba(15,23,42,.35);white-space:nowrap;cursor:pointer;transition:transform .15s}
        .hq-pin:after{content:"";position:absolute;left:50%;bottom:-7px;width:9px;height:9px;background:var(--c);border-right:2px solid #fff;border-bottom:2px solid #fff;transform:translateX(-50%) rotate(45deg)}
        .hq-pin:hover,.hq-pin.on{transform:translate(-50%,-100%) scale(1.18)}.hq-pin.on{background:#0F172A}.hq-pin.on:after{background:#0F172A}
        .hq-here{display:block;width:18px;height:18px;border-radius:50%;background:#2563EB;border:3px solid #fff;box-shadow:0 0 0 6px rgba(37,99,235,.25)}
        .leaflet-container{font-family:inherit}
      `}</style>
    </div>
  );
}
