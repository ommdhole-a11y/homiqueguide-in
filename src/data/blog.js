// Blog categories (the same list the API uses). Posts themselves are managed in
// the admin panel and read with lib/blog.js.
export const blogCategories = [
  { slug: "buying", name: "Buying" },
  { slug: "renting", name: "Renting" },
  { slug: "selling", name: "Selling" },
  { slug: "home-loans", name: "Home Loans" },
  { slug: "rera", name: "RERA" },
  { slug: "investment", name: "Investment" },
  { slug: "market-trends", name: "Market Trends" },
  { slug: "home-loan-finance", name: "Home Loan & Finance" },
];

export function getCategoryBySlug(slug) {
  return blogCategories.find((c) => c.slug === slug);
}
