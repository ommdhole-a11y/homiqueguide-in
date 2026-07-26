export const cities = [
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    metaTitle: "Mumbai Real Estate Guide | HomiqueGuide India",
    metaDescription:
      "Explore Mumbai property trends, average prices, and neighbourhood insights for buyers and investors.",
    description:
      "Mumbai remains India's financial capital with strong demand across Andheri, Powai, and Navi Mumbai. Discover market trends, RERA-approved projects, and investment hotspots.",
    avgPrice: "₹18,500/sq.ft",
    highlights: ["Strong rental yields in suburbs", "Metro expansion driving growth", "Premium waterfront projects"],
  },
  {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    state: "Delhi & NCR",
    metaTitle: "Delhi NCR Real Estate Guide | HomiqueGuide India",
    metaDescription:
      "Complete guide to buying and investing in Delhi NCR including Gurgaon, Noida, and Ghaziabad.",
    description:
      "Delhi NCR offers diverse options from luxury Gurugram high-rises to affordable Noida Extension homes. Track infrastructure projects and emerging corridors.",
    avgPrice: "₹9,200/sq.ft",
    highlights: ["Expressway connectivity", "Corporate hub demand", "Affordable housing schemes"],
  },
  {
    slug: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    metaTitle: "Bangalore Real Estate Guide | HomiqueGuide India",
    metaDescription:
      "Bangalore property market insights for IT professionals, investors, and first-time home buyers.",
    description:
      "Bangalore's tech-driven economy fuels steady demand in Whitefield, Sarjapur, and North Bangalore. Compare prices, commute times, and upcoming metro lines.",
    avgPrice: "₹8,800/sq.ft",
    highlights: ["IT corridor growth", "Strong rental market", "Metro Phase 2 impact"],
  },
  {
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    metaTitle: "Pune Real Estate Guide | HomiqueGuide India",
    metaDescription:
      "Pune property guide covering Hinjewadi, Kharadi, and emerging suburbs for buyers and renters.",
    description:
      "Pune blends livability with affordability. From Hinjewadi IT parks to Baner's premium apartments, find the right neighbourhood for your lifestyle.",
    avgPrice: "₹7,500/sq.ft",
    highlights: ["IT hub expansion", "Quality of life", "Strong end-user demand"],
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    metaTitle: "Hyderabad Real Estate Guide | HomiqueGuide India",
    metaDescription:
      "Hyderabad real estate trends in Gachibowli, Financial District, and North Hyderabad corridors.",
    description:
      "Hyderabad's pharma and IT sectors drive property growth. Explore RERA projects in Gachibowli, Kondapur, and the emerging North Hyderabad belt.",
    avgPrice: "₹6,900/sq.ft",
    highlights: ["Pharma & IT growth", "Affordable compared to metros", "Infrastructure upgrades"],
  },
  {
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    metaTitle: "Chennai Real Estate Guide | HomiqueGuide India",
    metaDescription:
      "Chennai property market guide covering OMR, ECR, and central neighbourhoods.",
    description:
      "Chennai offers stable end-user demand along the OMR IT corridor and premium options in Adyar and Anna Nagar. Understand stamp duty and registration costs.",
    avgPrice: "₹7,200/sq.ft",
    highlights: ["Stable market", "OMR IT corridor", "Coastal premium locations"],
  },
  {
    slug: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    metaTitle: "Kolkata Real Estate Guide | HomiqueGuide India",
    metaDescription:
      "Kolkata property insights for New Town, Rajarhat, and South Kolkata buyers.",
    description:
      "Kolkata's New Town and Rajarhat corridors offer modern amenities at competitive prices. Explore heritage neighbourhoods and upcoming commercial hubs.",
    avgPrice: "₹5,800/sq.ft",
    highlights: ["Affordable metro living", "New Town development", "Heritage value areas"],
  },
  {
    slug: "nagpur",
    name: "Nagpur",
    state: "Maharashtra",
    metaTitle: "Nagpur Real Estate Guide | HomiqueGuide India",
    metaDescription:
      "Nagpur property market guide with insights on MIHAN, Wardha Road, and central locations.",
    description:
      "Nagpur is emerging as a logistics and manufacturing hub. MIHAN SEZ and improved connectivity make it attractive for long-term investors.",
    avgPrice: "₹4,500/sq.ft",
    highlights: ["MIHAN SEZ growth", "Affordable entry point", "Central India hub"],
  },
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    metaTitle: "Ahmedabad Real Estate Guide | HomiqueGuide India",
    metaDescription:
      "Ahmedabad real estate trends in SG Highway, Bopal, and GIFT City corridors.",
    description:
      "Ahmedabad combines Gujarat's business spirit with planned urban growth. SG Highway and GIFT City are key areas for residential and commercial investment.",
    avgPrice: "₹5,500/sq.ft",
    highlights: ["GIFT City proximity", "Business-friendly climate", "Planned infrastructure"],
  },
  {
    slug: "coimbatore",
    name: "Coimbatore",
    state: "Tamil Nadu",
    metaTitle: "Coimbatore Real Estate Guide | HomiqueGuide India",
    metaDescription:
      "Coimbatore property guide for textile hub professionals and investors seeking quality of life.",
    description:
      "Coimbatore offers a balanced lifestyle with growing demand in Saravanampatti, Peelamedu, and RS Puram. Ideal for end-users seeking cleaner, quieter living.",
    avgPrice: "₹4,800/sq.ft",
    highlights: ["Quality of life", "Industrial growth", "Lower cost of living"],
  },
];

export function getCityBySlug(slug) {
  return cities.find((city) => city.slug === slug);
}
