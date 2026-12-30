import { cache } from "react";
import { assetUrl } from "@/lib/api";
import { brandVars } from "@/lib/brandColor";
import { smartGet } from "@/lib/smart";
import { pageMeta } from "@/lib/seo";
import { shortInr } from "@/lib/utils";

export const loadBuilder = cache(async (slug) => (/^[a-z0-9-]{2,60}$/.test(slug) ? (await smartGet(`/builders/${slug}`, 30))?.data : null) || null);
export const STATUS = { upcoming: "Upcoming", under_construction: "Under Construction", ready: "Ready to Move" };
export const placeOf = (p) => [p.locality, p.city].filter(Boolean).join(", ");
export const priceOf = (p) => (!p.price ? "Price on Request" : p.priceMax > p.price ? `${shortInr(p.price)} – ${shortInr(p.priceMax)}` : `From ${shortInr(p.price)}`);
export const showPhone = (p) => (/^\+91\d{10}$/.test(p) ? `+91 ${p.slice(3, 8)} ${p.slice(8)}` : p);
export const waLink = (b, project) => b.whatsapp && `https://wa.me/${b.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello ${b.name}, I would like details${project ? ` of ${project}` : " of your projects"}.`)}`;
// Possession is stored as "2027-06" or free text.
export function possessionOf(p) {
  const m = /^(\d{4})-(\d{2})/.exec(p.possessionDate || "");
  return m ? new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(+m[1], +m[2] - 1, 1))) : p.possessionDate || "";
}
// Phone browsers tint their bar with the builder's colour.
export const builderViewport = (b) => ({ width: "device-width", initialScale: 1, ...(b ? { themeColor: brandVars(b.color)["--b"] } : {}) });
// The tab, preview card and icon carry the builder's name.
export function builderMeta(b, path, meta) {
  const m = pageMeta(path, { absoluteTitle: true, ...meta });
  return { ...m, openGraph: { ...m.openGraph, siteName: b.name }, ...(b.logoUrl ? { icons: { icon: assetUrl(b.logoUrl) } } : {}) };
}
