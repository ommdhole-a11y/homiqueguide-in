// Obvious mistakes in a listing: a home "for sale" at a rent-like price, or a
// title that names a different BHK from the details. The homepage skips these.
export const MIN_SALE_PRICE = 50000;

export function looksRight(p) {
  if (p.purpose === "sale" && p.price > 0 && p.price < MIN_SALE_PRICE) return false;
  const named = /(\d+(?:\.\d+)?)\s*-?\s*bhk/i.exec(p.title || "");
  if (named && p.bedrooms != null && Math.floor(Number(named[1])) !== Math.floor(Number(p.bedrooms))) return false;
  return true;
}
