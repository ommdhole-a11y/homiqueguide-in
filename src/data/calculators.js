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
      "See what a monthly investment may grow to, and what it will be worth in today's money.",
    metaTitle: "SIP Calculator with Yearly Increase and Inflation",
    metaDescription:
      "Free SIP calculator for India. See what a monthly investment may grow to, with a yearly step-up and its value in today's money, to plan a home down payment.",
    type: "sip",
  },
  {
    slug: "stamp-duty",
    name: "Stamp Duty Calculator",
    description:
      "Estimate stamp duty and registration charges for property purchase.",
    metaTitle: "Stamp Duty Calculator: All States of India",
    metaDescription:
      "Work out stamp duty and registration charges for a home in any Indian state or union territory, for a man, woman or joint buyer.",
    type: "stamp-duty",
  },
  {
    slug: "rental-yield",
    name: "Rental Yield Calculator",
    description:
      "See what the rent really earns on the price, after empty months, upkeep and buying charges.",
    metaTitle: "Rental Yield Calculator: Gross and Net Yield",
    metaDescription:
      "Find the gross and net rental yield of a flat, house or shop in India after empty months, yearly costs, stamp duty and registration.",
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
      "Find the home price that fits your income, your EMIs and the money you have saved.",
    metaTitle: "Home Buying Budget Calculator: What Can I Afford?",
    metaDescription:
      "Enter your salary, current EMIs and savings to see the home price you can afford in India, with the loan, down payment and stamp duty split.",
    type: "home-buying-budget",
  },
  {
    slug: "area-converter",
    name: "Area Converter",
    description:
      "Change sq.ft, sq.m, gaj, guntha, acre and the bigha of your own state, all at once.",
    metaTitle: "Land Area Converter: Sq.ft, Guntha, Bigha, Acre",
    metaDescription:
      "Convert land area between square feet, gaj, square metres, guntha, bigha by state, acre, hectare, cent, kanal and marla in one step.",
    type: "area-converter",
  },
  {
    slug: "roi",
    name: "ROI Calculator",
    description:
      "Find the total profit and the return per year, with rent, buying and selling costs counted.",
    metaTitle: "Property ROI Calculator: Return Per Year",
    metaDescription:
      "See what a property in India really earned: total and yearly return after stamp duty, selling costs and the rent you kept.",
    type: "roi",
  },
];

export function getCalculatorBySlug(slug) {
  return calculators.find((calc) => calc.slug === slug);
}
