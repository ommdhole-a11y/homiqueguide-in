export const advisorTopics = [
  {
    slug: "buying",
    title: "Buying Guide",
    metaTitle: "Property Buying Guide India | HomiqueGuide India",
    metaDescription:
      "Expert guidance on buying property in India — from search to registration.",
    description:
      "Navigate India's property market with confidence. Our buying guide covers budgeting, legal checks, home loans, and possession.",
    steps: [
      { title: "Define Your Budget", text: "Use our budget calculator and factor in 10–15% for additional costs." },
      { title: "Shortlist Locations", text: "Compare cities and neighbourhoods based on commute, schools, and appreciation potential." },
      { title: "Verify Legally", text: "Check RERA registration, title deeds, encumbrance certificate, and approved plans." },
      { title: "Secure Financing", text: "Compare home loan offers and get pre-approval before finalising the property." },
      { title: "Close the Deal", text: "Execute sale agreement, pay stamp duty, register, and take possession." },
    ],
  },
  {
    slug: "selling",
    title: "Selling Guide",
    metaTitle: "Property Selling Guide India | HomiqueGuide India",
    metaDescription:
      "How to sell property in India — pricing, marketing, and legal process explained.",
    description:
      "Maximise your sale price and minimise delays with our step-by-step selling guide for Indian property owners.",
    steps: [
      { title: "Valuation", text: "Research comparable sales and set a competitive asking price." },
      { title: "Prepare Property", text: "Declutter, repair, and stage your home for better first impressions." },
      { title: "List & Market", text: "Use multiple channels — portals, brokers, and social media." },
      { title: "Negotiate", text: "Evaluate offers on price, payment timeline, and buyer credibility." },
      { title: "Complete Transfer", text: "Draft agreement, collect payments, and register the transfer." },
    ],
  },
  {
    slug: "renting",
    title: "Renting Guide",
    metaTitle: "Property Renting Guide India | HomiqueGuide India",
    metaDescription:
      "Complete guide to renting property in India for tenants and landlords.",
    description:
      "Whether you're a tenant or landlord, understand lease agreements, deposits, and tenant rights across Indian cities.",
    steps: [
      { title: "Search Smart", text: "Filter by budget, commute, and amenities. Visit properties in person." },
      { title: "Review Agreement", text: "Check lease duration, rent escalation clause, and maintenance terms." },
      { title: "Security Deposit", text: "Standard deposit is 2–3 months' rent. Get a receipt and inventory list." },
      { title: "Registration", text: "Register the lease if required by state law — typically for leases over 11 months." },
      { title: "Move In", text: "Document property condition with photos on day one." },
    ],
  },
  {
    slug: "investing",
    title: "Investing Guide",
    metaTitle: "Property Investment Guide India | HomiqueGuide India",
    metaDescription:
      "Real estate investment strategies for the Indian market — residential and commercial.",
    description:
      "Build wealth through real estate with data-driven investment strategies tailored for Indian markets.",
    steps: [
      { title: "Set Goals", text: "Define whether you seek rental income, capital appreciation, or both." },
      { title: "Choose Market", text: "Emerging corridors often offer better appreciation than saturated premium zones." },
      { title: "Analyse Returns", text: "Use our ROI and rental yield calculators before committing." },
      { title: "Due Diligence", text: "Verify builder track record, RERA status, and infrastructure plans." },
      { title: "Portfolio Balance", text: "Diversify across cities and asset types to manage risk." },
    ],
  },
];

export function getAdvisorBySlug(slug) {
  return advisorTopics.find((topic) => topic.slug === slug);
}
