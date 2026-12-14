export const calculators = [
  {
    slug: "home-loan-emi",
    name: "Home Loan EMI Calculator",
    description:
      "Calculate your monthly EMI, total interest and the full cost of buying a home, including down payment and stamp duty.",
    metaTitle: "Home Loan EMI Calculator: EMI, Down Payment & Buying Cost",
    metaDescription:
      "Free home loan EMI calculator for India. Find your monthly EMI, total interest, down payment, stamp duty and the cash you need upfront to buy a house.",
    type: "emi",
  },
  {
    slug: "sip",
    name: "SIP Calculator",
    description:
      "Project returns on your Systematic Investment Plan over time.",
    metaTitle: "SIP Calculator",
    metaDescription:
      "Calculate SIP returns and maturity value for your mutual fund investments.",
    type: "sip",
  },
  {
    slug: "stamp-duty",
    name: "Stamp Duty Calculator",
    description:
      "Estimate stamp duty and registration charges for property purchase.",
    metaTitle: "Stamp Duty Calculator India",
    metaDescription:
      "Calculate stamp duty and registration fees for property transactions in India.",
    type: "stamp-duty",
  },
  {
    slug: "rental-yield",
    name: "Rental Yield Calculator",
    description:
      "Compute gross and net rental yield on your investment property.",
    metaTitle: "Rental Yield Calculator",
    metaDescription:
      "Calculate rental yield percentage for residential investment properties in India.",
    type: "rental-yield",
  },
  {
    slug: "rent-cost",
    name: "Rent Cost Calculator",
    description:
      "Find out how much you need to move in, your monthly cost and the total cost of renting a home.",
    metaTitle: "Rent Cost Calculator: Move-in Cost, Deposit & Monthly Rent",
    metaDescription:
      "Calculate move-in cost, security deposit, monthly rent with maintenance and total cost of stay for a rented home in India.",
    type: "rent-cost",
  },
  {
    slug: "home-buying-budget",
    name: "Home Buying Budget Calculator",
    description:
      "Determine how much home you can afford based on income and expenses.",
    metaTitle: "Home Buying Budget Calculator",
    metaDescription:
      "Find your ideal home budget based on monthly income, existing EMIs, and down payment.",
    type: "home-buying-budget",
  },
  {
    slug: "area-converter",
    name: "Area Converter",
    description:
      "Convert between sq.ft, sq.m, acres, bigha, and other area units.",
    metaTitle: "Area Converter",
    metaDescription:
      "Convert property area units between square feet, square meters, acres, and more.",
    type: "area-converter",
  },
  {
    slug: "roi",
    name: "ROI Calculator",
    description:
      "Calculate return on investment for your property purchase.",
    metaTitle: "Property ROI Calculator",
    metaDescription:
      "Estimate return on investment for real estate purchases in India.",
    type: "roi",
  },
];

export function getCalculatorBySlug(slug) {
  return calculators.find((calc) => calc.slug === slug);
}
