export const calculators = [
  {
    slug: "home-loan-emi",
    name: "Home Loan EMI Calculator",
    description:
      "Calculate your monthly EMI based on loan amount, interest rate, and tenure.",
    metaTitle: "Home Loan EMI Calculator | HomiqueGuide India",
    metaDescription:
      "Free home loan EMI calculator for India. Estimate monthly payments instantly.",
    type: "emi",
  },
  {
    slug: "sip",
    name: "SIP Calculator",
    description:
      "Project returns on your Systematic Investment Plan over time.",
    metaTitle: "SIP Calculator | HomiqueGuide India",
    metaDescription:
      "Calculate SIP returns and maturity value for your mutual fund investments.",
    type: "sip",
  },
  {
    slug: "stamp-duty",
    name: "Stamp Duty Calculator",
    description:
      "Estimate stamp duty and registration charges for property purchase.",
    metaTitle: "Stamp Duty Calculator India | HomiqueGuide India",
    metaDescription:
      "Calculate stamp duty and registration fees for property transactions in India.",
    type: "stamp-duty",
  },
  {
    slug: "rental-yield",
    name: "Rental Yield Calculator",
    description:
      "Compute gross and net rental yield on your investment property.",
    metaTitle: "Rental Yield Calculator | HomiqueGuide India",
    metaDescription:
      "Calculate rental yield percentage for residential investment properties in India.",
    type: "rental-yield",
  },
  {
    slug: "home-buying-budget",
    name: "Home Buying Budget Calculator",
    description:
      "Determine how much home you can afford based on income and expenses.",
    metaTitle: "Home Buying Budget Calculator | HomiqueGuide India",
    metaDescription:
      "Find your ideal home budget based on monthly income, existing EMIs, and down payment.",
    type: "home-buying-budget",
  },
  {
    slug: "area-converter",
    name: "Area Converter",
    description:
      "Convert between sq.ft, sq.m, acres, bigha, and other area units.",
    metaTitle: "Area Converter | HomiqueGuide India",
    metaDescription:
      "Convert property area units between square feet, square meters, acres, and more.",
    type: "area-converter",
  },
  {
    slug: "roi",
    name: "ROI Calculator",
    description:
      "Calculate return on investment for your property purchase.",
    metaTitle: "Property ROI Calculator | HomiqueGuide India",
    metaDescription:
      "Estimate return on investment for real estate purchases in India.",
    type: "roi",
  },
];

export function getCalculatorBySlug(slug) {
  return calculators.find((calc) => calc.slug === slug);
}
