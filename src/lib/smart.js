// Server-side reads for search, trust, localities and rates. Pages still render
// when the API is down: a failed read returns null.
import { API_BASE } from "@/lib/api";

export async function smartGet(path, revalidate = 60) {
  try {
    const r = await fetch(`${API_BASE}/public/india${path}`, revalidate ? { next: { revalidate } } : { cache: "no-store" });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}
export const trustTone = (s) => (s >= 70 ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : s >= 40 ? "bg-amber-50 text-amber-700 ring-amber-200" : "bg-slate-100 text-slate-600 ring-slate-200");
export const PRICE_LABEL = {
  low: { text: "Below area rate", tone: "text-emerald-700" },
  fair: { text: "Near area rate", tone: "text-emerald-700" },
  high: { text: "Above area rate", tone: "text-amber-700" },
};
