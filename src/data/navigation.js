import { dealHref } from "@/lib/deals";

// The top bar. `menu` items open a small panel; `match` lights the item up.
// `deal` links open in the visitor's own city. Icons are in layout/NavMenu.js.
export const mainNav = [
  { key: "buy", label: "Buy", match: /^\/(property-for-sale|new-projects|plots-for-sale|commercial-property|properties|property-map)/, menu: [
    { label: "Homes for sale", text: "Flats, houses and villas", deal: "buy", icon: "home" },
    { label: "New projects", text: "Direct from builders", deal: "projects", icon: "project" },
    { label: "Plots and land", text: "For a home, farm or business", deal: "plots", icon: "plot" },
    { label: "Commercial property", text: "Shops, offices and godowns", deal: "commercial", icon: "shop" },
    { label: "All properties", text: "See every live listing", href: "/properties", icon: "all" },
    { label: "Search on map", text: "Find homes near a place", href: "/property-map", icon: "map" },
  ] },
  { key: "rent", label: "Rent", match: /^\/property-for-rent/, menu: [
    { label: "Homes for rent", text: "Flats, houses and rooms", deal: "rent", icon: "key" },
    { label: "Move-in cost", text: "Deposit, rent and brokerage", href: "/calculators/rent-cost", icon: "budget" },
    { label: "Know the area", text: "Locality reports", href: "/localities", icon: "area" },
    { label: "Rent or buy?", text: "Compare with your numbers", href: "/calculators/rent-vs-buy", icon: "scale" },
    { label: "Safety guide", text: "Avoid rent fraud", href: "/safety-guide", icon: "safe" },
    { label: "Renting advice", text: "Agreement and deposit help", href: "/advisor/renting", icon: "talk" },
  ] },
  { key: "tools", label: "Calculators", match: /^\/calculators/, menu: [
    { label: "Home loan EMI", text: "Monthly payment and interest", href: "/calculators/home-loan-emi", icon: "emi" },
    { label: "Home budget", text: "What price can you afford?", href: "/calculators/home-buying-budget", icon: "budget" },
    { label: "Loan eligibility", text: "Loan amount by salary", href: "/calculators/loan-eligibility", icon: "loan" },
    { label: "Stamp duty", text: "Charges in every state", href: "/calculators/stamp-duty", icon: "duty" },
    { label: "Area converter", text: "Sq.ft, guntha, bigha, acre", href: "/calculators/area-converter", icon: "ruler" },
    { label: "All calculators", text: "See all 11 free tools", href: "/calculators", icon: "tools" },
  ] },
  { label: "Advisor", href: "/advisor" },
  { label: "For Builders", long: "For Dealers / Builders", href: "/for-dealers-builders" },
];

// Big buttons at the top of the phone menu.
export const quickNav = [
  { label: "Buy", deal: "buy", icon: "home" },
  { label: "Rent", deal: "rent", icon: "key" },
  { label: "New projects", deal: "projects", icon: "project" },
  { label: "Plots", deal: "plots", icon: "plot" },
  { label: "Commercial", deal: "commercial", icon: "shop" },
  { label: "Map", href: "/property-map", icon: "map" },
];

// The "Services" menu. `deal` links open in the visitor's own city.
export const serviceMenu = [
  { key: "buyers", label: "For Buyers", groups: [
    { title: "Buy a home", links: [{ label: "Property for sale", deal: "buy" }, { label: "New projects", deal: "projects" }, { label: "Plots and land", deal: "plots" }, { label: "Commercial property", deal: "commercial" }, { label: "Property map", href: "/property-map" }] },
    { title: "Decide with facts", links: [{ label: "Locality reports", href: "/localities" }, { label: "Check property papers", href: "/document-check" }, { label: "Buying guide", href: "/advisor/buying" }, { label: "Safety guide", href: "/safety-guide" }, { label: "City guides", href: "/cities" }] },
  ] },
  { key: "tenants", label: "For Tenants", groups: [
    { title: "Rent a home", links: [{ label: "Property for rent", deal: "rent" }, { label: "Homes on the map", href: "/property-map" }, { label: "Search by voice", href: "/search" }] },
    { title: "Before you move in", links: [{ label: "Rent cost calculator", href: "/calculators/rent-cost" }, { label: "Rent vs buy", href: "/calculators/rent-vs-buy" }, { label: "Renting guide", href: "/advisor/renting" }] },
  ] },
  { key: "owners", label: "For Owners", groups: [
    { title: "Sell or rent out", links: [{ label: "Post property free", href: "/post-property" }, { label: "List by voice", href: "/list-property-with-ai" }, { label: "How posting works", href: "/post-property", info: true }, { label: "Seller packages", href: "/seller-packages" }] },
    { title: "Know the worth", links: [{ label: "Rental yield calculator", href: "/calculators/rental-yield" }, { label: "Property ROI calculator", href: "/calculators/roi" }, { label: "Selling guide", href: "/advisor/selling" }] },
  ] },
  { key: "dealers", label: "For Dealers / Builders", groups: [
    { title: "Grow your business", links: [{ label: "How it works", href: "/for-dealers-builders" }, { label: "Post a property or project", href: "/post-property" }, { label: "Seller packages", href: "/seller-packages" }] },
    { title: "Services", links: [{ label: "Jai Construction", href: "/jai-construction-service" }, { label: "Talk to our team", href: "/contact-us" }] },
  ] },
  { key: "loans", label: "Home Loans", groups: [
    { title: "Loan tools", links: [{ label: "Home loan EMI", href: "/calculators/home-loan-emi" }, { label: "Loan eligibility", href: "/calculators/loan-eligibility" }, { label: "Home buying budget", href: "/calculators/home-buying-budget" }] },
    { title: "Costs", links: [{ label: "Stamp duty", href: "/calculators/stamp-duty" }, { label: "Total cost of a home", href: "/calculators/total-cost" }, { label: "All calculators", href: "/calculators" }] },
  ] },
  { key: "insights", label: "Insights", tag: "New", groups: [
    { title: "Area insights", links: [{ label: "Locality reports", href: "/localities" }, { label: "City guides", href: "/cities" }, { label: "Property map", href: "/property-map" }] },
    { title: "Land records", links: [{ label: "7/12 extract guide", href: "/7-12" }, { label: "Check property papers", href: "/document-check" }] },
  ] },
  { key: "articles", label: "Articles & News", groups: [
    { title: "Read", links: [{ label: "News & insights", href: "/news-insights" }, { label: "Blog and guides", href: "/blog" }, { label: "Write for us", href: "/write-for-us" }] },
    { title: "Popular topics", links: [{ label: "Buying", href: "/blog/buying" }, { label: "Renting", href: "/blog/renting" }, { label: "Home loans", href: "/blog/home-loans" }] },
  ] },
  { key: "about", label: "About Us", groups: [
    { title: "HomiqueGuide", links: [{ label: "About us", href: "/about-us" }, { label: "Contact us", href: "/contact-us" }, { label: "Sitemap", href: "/sitemap" }] },
  ] },
];

export const footerLinks = {
  explore: [
    { label: "Property for sale", href: dealHref("buy") },
    { label: "Property for rent", href: dealHref("rent") },
    { label: "New projects", href: dealHref("projects") },
    { label: "Plots and land", href: dealHref("plots") },
    { label: "Commercial property", href: dealHref("commercial") },
    { label: "Property map", href: "/property-map" },
    { label: "Smart search", href: "/search" },
    { label: "Cities", href: "/cities" },
  ],
  resources: [
    { label: "Calculators", href: "/calculators" },
    { label: "Locality reports", href: "/localities" },
    { label: "Document check", href: "/document-check" },
    { label: "7/12 extract guide", href: "/7-12" },
    { label: "Safety guide", href: "/safety-guide" },
    { label: "Blog", href: "/blog" },
    { label: "News & insights", href: "/news-insights" },
  ],
  services: [
    { label: "Post property", href: "/post-property", info: true },
    { label: "For dealers / builders", href: "/for-dealers-builders" },
    { label: "Seller packages", href: "/seller-packages" },
    { label: "Property advisor", href: "/advisor" },
    { label: "Jai Construction", href: "/jai-construction-service" },
    { label: "Write for us", href: "/write-for-us" },
    { label: "About us", href: "/about-us" },
    { label: "Contact us", href: "/contact-us" },
  ],
  legal: [
    { label: "Sitemap", href: "/sitemap" },
    { label: "Terms of service", href: "/terms-of-service" },
    { label: "Privacy policy", href: "/privacy-policy" },
  ],
};
