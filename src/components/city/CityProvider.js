"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, Check, Globe2, Loader2, LocateFixed, MapPin, Search, X } from "lucide-react";
import { API_BASE } from "@/lib/api";
import { CITY_COOKIE, packCity, parseCity } from "@/lib/city";
import { CITY_PHOTOS } from "@/data/cityPhotos";

const Ctx = createContext({ city: null, ready: false, openPicker: () => {}, choose: () => {} });
export const useCity = () => useContext(Ctx);

const YEAR = 31536000;
const readCookie = () => document.cookie.split("; ").find((c) => c.startsWith(`${CITY_COOKIE}=`))?.slice(CITY_COOKIE.length + 1);
const writeCookie = (v, age = YEAR) => { document.cookie = `${CITY_COOKIE}=${v}; path=/; max-age=${age}; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`; };
const places = (path) => fetch(`${API_BASE}/public/india/places/${path}`).then((r) => (r.ok ? r.json() : null)).then((r) => r?.data ?? null).catch(() => null);

// Works out the visitor's city once (from the network address), remembers it,
// and lets them change it. Every listing block on the site follows it.
export default function CityProvider({ children }) {
  const router = useRouter();
  const [city, setCity] = useState(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const raw = readCookie();
    const saved = raw ? parseCity(raw) : null;
    if (raw) { setCity(saved); setReady(true); }
    // A guessed city is checked again on each visit: people travel, and the
    // guess gets better. A city chosen by hand is never touched.
    let asked = false;
    try { asked = Boolean(sessionStorage.getItem("hq_city_ok")); sessionStorage.setItem("hq_city_ok", "1"); } catch {}
    if (raw && (!saved?.auto || asked)) return;
    places("where").then((c) => {
      if ((readCookie() || "") !== (raw || "")) return; // chosen by hand while we were asking
      if (raw && (!c || c.slug === saved.slug)) return;
      if (c) { writeCookie(packCity(c, true)); setCity({ ...c, auto: true }); router.refresh(); }
      else writeCookie("all", 86400);
      setReady(true);
    });
  }, [router]);

  const choose = useCallback((c, auto = false) => {
    writeCookie(c ? packCity(c, auto) : "all");
    setCity(c ? { ...c, auto } : null);
    setReady(true);
    setOpen(false);
    router.refresh();
  }, [router]);

  const value = useMemo(() => ({ city, ready, choose, openPicker: () => setOpen(true) }), [city, ready, choose]);
  return <Ctx.Provider value={value}>{children}{open && <CityPicker city={city} choose={choose} close={() => setOpen(false)} />}</Ctx.Provider>;
}

export function CityButton({ className = "", dark = false }) {
  const { city, openPicker } = useCity();
  return (
    <button type="button" onClick={openPicker} aria-label={`City: ${city?.name || "All India"}. Change city`} className={`inline-flex h-9 min-w-0 items-center gap-1 rounded-full px-2.5 text-sm font-semibold transition ${dark ? "bg-white/15 text-white ring-1 ring-white/25 hover:bg-white/25" : "bg-slate-100 text-heading hover:bg-primary-light hover:text-primary"} ${className}`}>
      <MapPin className={`h-4 w-4 shrink-0 ${dark ? "text-white" : "text-primary"}`} /> <span className="max-w-[92px] truncate sm:max-w-[120px]">{city?.name || "All India"}</span>
      <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
}

const POPULAR = ["mumbai", "delhi", "bangalore", "pune", "hyderabad", "chennai", "nagpur", "kolkata", "ahmedabad", "jaipur", "indore", "bhopal"];
function CityPicker({ city, choose, close }) {
  const [q, setQ] = useState("");
  const [list, setList] = useState([]);
  const [popular, setPopular] = useState([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const input = useRef(null);
  useEffect(() => {
    input.current?.focus();
    document.body.style.overflow = "hidden";
    const esc = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", esc);
    places("cities?limit=60").then((r) => setPopular(r || []));
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", esc); };
  }, [close]);
  useEffect(() => {
    if (!q.trim()) { setList([]); return undefined; }
    let alive = true;
    const t = setTimeout(() => places(`cities?limit=24&q=${encodeURIComponent(q.trim())}`).then((r) => alive && setList(r || [])), 160);
    return () => { alive = false; clearTimeout(t); };
  }, [q]);
  const locate = () => {
    if (!navigator.geolocation) { setErr("Your browser cannot share its location. Search your city instead."); return; }
    setBusy(true); setErr("");
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      const c = await places(`where?lat=${coords.latitude.toFixed(3)}&lon=${coords.longitude.toFixed(3)}`);
      setBusy(false);
      if (c) choose(c); else setErr("We could not match your location to a city in India. Search it instead.");
    }, () => { setBusy(false); setErr("Location is blocked in your browser. Search your city instead."); }, { timeout: 10000, maximumAge: 600000 });
  };
  const top = POPULAR.map((s) => popular.find((c) => c.slug === s)).filter(Boolean);
  const more = popular.filter((c) => !POPULAR.includes(c.slug)).slice(0, 36);
  const Row = ({ c }) => (
    <button type="button" onClick={() => choose(c)} className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-primary-light ${city?.slug === c.slug ? "bg-primary-light text-primary" : "text-heading"}`}>
      <MapPin className="h-4 w-4 shrink-0 text-primary" /> <span className="min-w-0 flex-1 truncate font-semibold">{c.name}</span>
      <span className="shrink-0 text-xs text-muted">{c.listings ? `${c.listings} ${c.listings === 1 ? "home" : "homes"}` : c.state}</span>{city?.slug === c.slug && <Check className="h-4 w-4" />}
    </button>
  );
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-slate-900/55 backdrop-blur-[2px] sm:items-start sm:p-6 sm:pt-[8vh]" role="dialog" aria-modal="true" aria-labelledby="city-title" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="animate-sheet-up flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:animate-pop-in sm:rounded-3xl">
        <div className="border-b border-slate-100 p-5">
          <div className="flex items-center justify-between"><h2 id="city-title" className="text-lg font-extrabold text-heading">Where are you looking?</h2><button type="button" onClick={close} aria-label="Close" className="rounded-lg p-1.5 text-muted hover:bg-slate-100"><X className="h-5 w-5" /></button></div>
          <label className="mt-3 flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20"><Search className="h-5 w-5 text-muted" /><input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search any city or town in India" aria-label="Search city" className="w-full bg-transparent py-3 text-[15px] text-heading outline-none" /></label>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={locate} disabled={busy} className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-bold text-white hover:bg-primary-hover">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />} Use my location</button>
            <button type="button" onClick={() => choose(null)} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ring-1 ${city ? "text-heading ring-slate-200 hover:ring-primary" : "bg-primary-light text-primary ring-primary"}`}><Globe2 className="h-4 w-4" /> All India</button>
          </div>
          {city?.auto && !q && <p className="mt-3 text-xs text-muted">We guessed {city.name} from your internet connection. If that is wrong, pick your city.</p>}
          {err && <p role="alert" className="mt-3 text-sm font-medium text-red-600">{err}</p>}
        </div>
        <div className="overflow-y-auto p-5">
          {q.trim() ? (list.length ? <div className="grid gap-1 sm:grid-cols-2">{list.map((c) => <Row key={c.slug} c={c} />)}</div> : <p className="py-6 text-center text-sm text-muted">No city found. Check the spelling or type the nearest bigger town.</p>) : (
            <>
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Popular cities</p>
              <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {top.map((c) => (
                  <button type="button" key={c.slug} onClick={() => choose(c)} className={`group overflow-hidden rounded-2xl text-center ring-1 transition hover:shadow-lg ${city?.slug === c.slug ? "ring-2 ring-primary" : "ring-slate-200"}`}>
                    {CITY_PHOTOS[c.slug] ? <img src={`/cities/${c.slug}-s.webp`} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" /> : <span className="flex aspect-[4/3] items-center justify-center bg-primary-light text-primary"><Building2 className="h-6 w-6" /></span>}
                    <span className="block truncate px-1 py-2 text-xs font-bold text-heading">{c.name}</span>
                  </button>
                ))}
              </div>
              {more.length > 0 && <><p className="mt-6 text-xs font-bold uppercase tracking-wider text-muted">More cities</p><div className="mt-2 grid gap-1 sm:grid-cols-2">{more.map((c) => <Row key={c.slug} c={c} />)}</div></>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
