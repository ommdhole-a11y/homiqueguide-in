import { smartGet } from "@/lib/smart";
import { cities as GUIDES } from "@/data/cities";
import { CITY_PHOTOS } from "@/data/cityPhotos";

// Cities with a photo, with position and number of live homes. A city with a
// guide opens the guide; the others open their homes page.
const POS = { mumbai: [19.076, 72.8777], delhi: [28.6139, 77.209], bangalore: [12.9716, 77.5946], pune: [18.5204, 73.8567], hyderabad: [17.385, 78.4867], chennai: [13.0827, 80.2707], kolkata: [22.5726, 88.3639], nagpur: [21.1458, 79.0882], ahmedabad: [23.0225, 72.5714], jaipur: [26.9124, 75.7873], lucknow: [26.8467, 80.9462], indore: [22.7196, 75.8577], bhopal: [23.2599, 77.4126], surat: [21.1702, 72.8311], noida: [28.5355, 77.391], gurugram: [28.4595, 77.0266], thane: [19.2183, 72.9781], nashik: [19.9975, 73.7898], coimbatore: [11.0168, 76.9558], kochi: [9.9312, 76.2673], chandigarh: [30.7333, 76.7794], visakhapatnam: [17.6868, 83.2185], vadodara: [22.3072, 73.1812], varanasi: [25.3176, 82.9739], panaji: [15.4909, 73.8278] };
const STATE = { mumbai: "Maharashtra", delhi: "Delhi", bangalore: "Karnataka", pune: "Maharashtra", hyderabad: "Telangana", chennai: "Tamil Nadu", kolkata: "West Bengal", nagpur: "Maharashtra", ahmedabad: "Gujarat", jaipur: "Rajasthan", lucknow: "Uttar Pradesh", indore: "Madhya Pradesh", bhopal: "Madhya Pradesh", surat: "Gujarat", noida: "Uttar Pradesh", gurugram: "Haryana", thane: "Maharashtra", nashik: "Maharashtra", coimbatore: "Tamil Nadu", kochi: "Kerala", chandigarh: "Chandigarh", visakhapatnam: "Andhra Pradesh", vadodara: "Gujarat", varanasi: "Uttar Pradesh", panaji: "Goa" };
const cap = (s) => s[0].toUpperCase() + s.slice(1);

export async function photoCities() {
  const live = (await smartGet("/places/live", 300))?.data || [];
  return Object.keys(POS).filter((s) => CITY_PHOTOS[s]).map((slug) => {
    const guide = GUIDES.find((g) => g.slug === slug || (slug === "delhi" && g.slug === "delhi-ncr"));
    const l = live.find((x) => x.slug === slug || (slug === "bangalore" && x.slug === "bengaluru"));
    return { slug, name: guide && slug !== "delhi" ? guide.name : cap(slug), state: STATE[slug], lat: POS[slug][0], lon: POS[slug][1], count: l?.listings || 0, href: guide ? `/cities/${guide.slug}` : `/property-for-sale/${slug}` };
  });
}
