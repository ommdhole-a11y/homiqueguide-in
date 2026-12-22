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
    slug: "total-cost",
    name: "Total Home Cost Calculator",
    description: "Add stamp duty, registration, GST, brokerage and interiors to the price, and see how much of your own money you need.",
    metaTitle: "Total Cost of Buying a Home: Stamp Duty, GST & Registration",
    metaDescription: "Find the full cost of buying a home in India: price, stamp duty by city, registration, GST on under-construction flats, brokerage and interiors.",
    type: "total-cost",
    blog: ["buying", "home-loans"],
  },
  {
    slug: "loan-eligibility",
    name: "Home Loan Eligibility Calculator",
    description: "Find how big a home loan your salary can support after the EMIs you already pay.",
    metaTitle: "Home Loan Eligibility Calculator by Salary",
    metaDescription: "Enter your monthly income, current EMIs, interest rate and years to see the EMI you can carry and the home loan amount a bank may offer.",
    type: "loan-eligibility",
    blog: ["home-loans", "home-loan-finance"],
  },
  {
    slug: "rent-vs-buy",
    name: "Rent vs Buy Calculator",
    description: "Compare buying a home with renting one and investing the difference, for the number of years you plan to stay.",
    metaTitle: "Rent vs Buy Calculator India: Which Is Better for You?",
    metaDescription: "Should you rent or buy? Compare EMI, rent, price growth and investment return over the years you plan to stay, using your own numbers.",
    type: "rent-vs-buy",
    blog: ["renting", "buying"],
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
