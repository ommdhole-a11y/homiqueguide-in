// Server-side reads for search, places, localities and rates. Pages still render
// when the API is down: a failed read returns null.
import { API_BASE, READ_MS } from "@/lib/api";

export async function smartGet(path, revalidate = 60) {
  try {
    const r = await fetch(`${API_BASE}/public/india${path}`, { signal: AbortSignal.timeout(READ_MS), ...(revalidate ? { next: { revalidate } } : { cache: "no-store" }) });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}
export const PRICE_LABEL = {
  low: { text: "Below area rate", tone: "text-emerald-700" },
  fair: { text: "Near area rate", tone: "text-emerald-700" },
  high: { text: "Above area rate", tone: "text-amber-700" },
};
