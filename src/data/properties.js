export const properties = [
  {
    slug: "3bhk-apartment-powai-mumbai",
    title: "3 BHK Apartment in Powai, Mumbai",
    city: "Mumbai",
    type: "Apartment",
    price: 24500000,
    area: 1250,
    bedrooms: 3,
    bathrooms: 2,
    metaTitle: "3 BHK Apartment Powai Mumbai | HomiqueGuide India",
    metaDescription:
      "Spacious 3 BHK apartment in Powai, Mumbai with lake views and premium amenities.",
    description:
      "This well-maintained 3 BHK in a RERA-approved society offers panoramic views of Powai Lake. Features include modular kitchen, covered parking, clubhouse, and 24/7 security. Close to IIT Bombay and major IT parks.",
    amenities: ["Swimming Pool", "Gym", "Covered Parking", "Power Backup", "Clubhouse"],
    status: "Ready to Move",
  },
  {
    slug: "2bhk-flat-whitefield-bangalore",
    title: "2 BHK Flat in Whitefield, Bangalore",
    city: "Bangalore",
    type: "Apartment",
    price: 9800000,
    area: 1100,
    bedrooms: 2,
    bathrooms: 2,
    metaTitle: "2 BHK Flat Whitefield Bangalore | HomiqueGuide India",
    metaDescription:
      "Modern 2 BHK apartment in Whitefield, Bangalore near ITPL and metro station.",
    description:
      "A contemporary 2 BHK in a gated community with excellent connectivity to ITPL, Hope Farm Junction, and the upcoming metro. Ideal for IT professionals and small families.",
    amenities: ["Children's Play Area", "Jogging Track", "CCTV", "Lift", "Visitor Parking"],
    status: "Ready to Move",
  },
  {
    slug: "4bhk-villa-gurgaon",
    title: "4 BHK Villa in Gurgaon, Delhi NCR",
    city: "Delhi NCR",
    type: "Villa",
    price: 42000000,
    area: 3200,
    bedrooms: 4,
    bathrooms: 4,
    metaTitle: "4 BHK Villa Gurgaon | HomiqueGuide India",
    metaDescription:
      "Luxury 4 BHK independent villa in Gurgaon with private garden and modern finishes.",
    description:
      "Premium villa in a secure gated community on Golf Course Extension Road. Features private garden, servant quarter, smart home automation, and proximity to top schools and malls.",
    amenities: ["Private Garden", "Smart Home", "Servant Quarter", "Modular Kitchen", "Security"],
    status: "Ready to Move",
  },
  {
    slug: "1bhk-studio-hinjewadi-pune",
    title: "1 BHK Studio in Hinjewadi, Pune",
    city: "Pune",
    type: "Apartment",
    price: 4500000,
    area: 580,
    bedrooms: 1,
    bathrooms: 1,
    metaTitle: "1 BHK Studio Hinjewadi Pune | HomiqueGuide India",
    metaDescription:
      "Compact 1 BHK studio apartment in Hinjewadi, Pune — ideal for young professionals.",
    description:
      "Affordable 1 BHK in a well-managed society near Hinjewadi Phase 3 IT park. Perfect starter home or rental investment with strong tenant demand from IT sector employees.",
    amenities: ["Gym", "Power Backup", "Lift", "Water Supply", "Intercom"],
    status: "Under Construction",
  },
  {
    slug: "3bhk-penthouse-gachibowli-hyderabad",
    title: "3 BHK Penthouse in Gachibowli, Hyderabad",
    city: "Hyderabad",
    type: "Penthouse",
    price: 18500000,
    area: 2100,
    bedrooms: 3,
    bathrooms: 3,
    metaTitle: "3 BHK Penthouse Gachibowli | HomiqueGuide India",
    metaDescription:
      "Luxury 3 BHK penthouse in Gachibowli, Hyderabad with terrace and city views.",
    description:
      "Top-floor penthouse with private terrace overlooking the Financial District skyline. Premium specifications, imported fittings, and access to world-class amenities in a landmark tower.",
    amenities: ["Private Terrace", "Infinity Pool", "Concierge", "EV Charging", "Sky Lounge"],
    status: "Ready to Move",
  },
  {
    slug: "2bhk-apartment-adyar-chennai",
    title: "2 BHK Apartment in Adyar, Chennai",
    city: "Chennai",
    type: "Apartment",
    price: 11200000,
    area: 1050,
    bedrooms: 2,
    bathrooms: 2,
    metaTitle: "2 BHK Apartment Adyar Chennai | HomiqueGuide India",
    metaDescription:
      "Well-located 2 BHK apartment in Adyar, Chennai near schools and beaches.",
    description:
      "Charming 2 BHK in a established Adyar neighbourhood. Walking distance to Elliot's Beach, reputed schools, and Chennai's cultural hubs. Ideal for families seeking central Chennai living.",
    amenities: ["Parking", "Security", "Rainwater Harvesting", "Lift", "Garden"],
    status: "Ready to Move",
  },
];

export function getPropertyBySlug(slug) {
  return properties.find((property) => property.slug === slug);
}
