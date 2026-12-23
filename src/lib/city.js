// The visitor's city. Kept in one cookie so server and browser agree:
//   hq_city = slug|Name|State|lat|lon|auto     (auto = 1 when we guessed it)
//   hq_city = all                              (the visitor chose "All India")
export const CITY_COOKIE = "hq_city";

export function parseCity(raw) {
  let v = String(raw || "");
  try { v = decodeURIComponent(v); } catch { return null; }
  const [slug, name, state, lat, lon, auto] = v.split("|");
  if (!/^[a-z0-9-]{2,60}$/.test(slug || "") || !name || !Number(lat) || !Number(lon)) return null;
  return { slug, name: name.slice(0, 60), state: (state || "").slice(0, 60), lat: Number(lat), lon: Number(lon), auto: auto === "1" };
}
export const packCity = (c, auto) => encodeURIComponent([c.slug, c.name, c.state || "", c.lat, c.lon, auto ? "1" : "0"].join("|"));

export function kmBetween(a, b) {
  if (!a || !b) return Infinity;
  const rad = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lon - a.lon) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
export const inCity = (p, city) => p.citySlug === city.slug || kmBetween(city, p.point) <= 25;

// Homes in the city first, then the rest from nearest to farthest.
export function nearFirst(list, city) {
  if (!city) return { here: list, away: [] };
  const far = list.filter((p) => !inCity(p, city)).map((p) => ({ ...p, distanceKm: p.point ? Math.round(kmBetween(city, p.point)) : null }));
  return { here: list.filter((p) => inCity(p, city)), away: far.sort((a, b) => (a.distanceKm ?? 1e9) - (b.distanceKm ?? 1e9)) };
}
