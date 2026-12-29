// Search text for one listing, built only from its own details. The H1 starts
// with the building or project name when the listing has one; `name` is what the
// lister called it (shown on the card).
import { shortInr } from "@/lib/utils";

const TYPE = { Apartment: "Flat", Studio: "Studio Flat", "Independent House": "Independent House", Warehouse: "Godown" };
const WHO = { family: "families", boys: "boys only", girls: "girls only", couples: "couples", students: "students", bachelors: "bachelors", professionals: "working people", company: "company lease" };
const caps = (s) => String(s || "").replace(/\s+/g, " ").trim().replace(/(^|[\s-])([a-z])/g, (_, a, b) => a + b.toUpperCase());
const cut = (s, n) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/[\s,]+\S*$/, "")}…`);

export function listingSeo(p) {
  const rent = p.purpose === "rent"; const project = p.purpose === "project";
  const type = TYPE[p.type] || p.type || "Property";
  const home = p.category === "residential" && p.type !== "Studio";
  const units = project ? (p.configurations || []).filter((c) => /BHK/.test(c)).map((c) => c.replace(/\s*BHK/, "")).join(", ") : home && p.bhk > 0 ? String(p.bhk) : "";
  const what = `${units ? `${units} BHK ` : ""}${type}`;
  const area = p.carpetArea || p.superArea || p.plotArea || p.area;
  const size = area ? `${Number(area).toLocaleString("en-IN")} ${!p.areaUnit || p.areaUnit === "sqft" ? "sq.ft" : p.areaUnit}` : "";
  const place = [...new Set([p.locality, p.city].filter(Boolean).map(caps))].join(", ");
  const price = p.price ? `${shortInr(p.price)}${rent ? " per Month" : project ? " Onwards" : ""}` : "";
  const deal = rent ? "for Rent" : project ? "in a New Project" : "for Sale";
  const head = `${what} ${deal}${place ? ` in ${place}` : ""}`;
  // "Residential plot for sale in Ayodhya Extension, Bhopal": size and price are on the card.
  const lead = `${units ? `${units} BHK ` : ""}${type.toLowerCase()} ${deal.toLowerCase()}`.replace(/^./, (c) => c.toUpperCase());
  const auto = `${lead}${place ? ` in ${place}` : ""}`;
  // A listing without its own name was named from its details, the same words
  // as `auto`. The card then drops the place, which it shows on its own line.
  const plain = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const name = plain(p.title) === plain(auto) ? lead : p.title;
  // "Sagar Apartment: 2 BHK flat for rent in Swavalambi Nagar" only needs the
  // city; a bare name ("Kalpataru Ardene") gets the details after it.
  const called = name === p.title ? String(p.title || "").trim() : "";
  const described = /\b(for (rent|sale)|bhk|plots?|flats?|villas?|shops?|houses?)\b/i.test(called);
  const inCity = plain(called).includes(plain(p.city));
  const h1 = !called ? auto : described ? `${called}${p.city && !inCity ? `, ${caps(p.city)}` : ""}` : `${called}: ${lead}${place ? ` in ${place}` : ""}`;
  const badges = (p.approvals || []).filter((a) => !["bank"].includes(a.id)).map((a) => (a.id === "na" ? "NA order" : `${a.short} approved`));
  const facts = [
    size && `Size ${size}`, p.furnishing && `${p.furnishing.replace(/_/g, " ")}`, p.floorNo != null && `floor ${p.floorNo}${p.totalFloors ? ` of ${p.totalFloors}` : ""}`,
    p.facing && `${p.facing.replace(/_/g, " ")} facing`, badges.join(", "), rent && WHO[p.preferredTenants] && `for ${WHO[p.preferredTenants]}`,
  ].filter(Boolean);
  const own = String(p.description || "").replace(/\s+/g, " ").trim();
  return {
    h1,
    name,
    title: cut([head, size, price && price.replace(" per Month", "/month")].filter(Boolean).join(", "), 70),
    description: cut([`${head}${price ? ` at ${price.replace(/ (Per|Onwards)/, (w) => w.toLowerCase())}` : ""}.`, facts.length ? `${facts.join(", ")}.` : "", own].filter(Boolean).join(" "), 158),
  };
}
