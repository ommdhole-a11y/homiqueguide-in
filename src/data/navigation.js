import { dealHref } from "@/lib/deals";

// The top bar. `match` lights the item up on more pages than its own address.
export const mainNav = [
  { label: "Home", href: "/", icon: "home", match: /^\/$/ },
  { label: "Properties", href: "/properties", icon: "project", match: /^\/(property-for-sale|property-for-rent|new-projects|plots-for-sale|commercial-property|properties|property-map)/ },
  { label: "Services", key: "services", icon: "all" }, // opens the ServicePanel
  { label: "Insights", href: "/news-insights", icon: "news" },
  { label: "About", href: "/about-us", icon: "about" },
  { label: "Advertise with us", short: "Advertise", href: "/advertise-with-us", icon: "advertise", cta: true }, // drawn as its own button
];

// Links of the phone menu, under the big buttons.
export const phoneNav = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Properties", href: "/properties", icon: "project" },
  { label: "Insights", href: "/news-insights", icon: "news" },
  { label: "About", href: "/about-us", icon: "about" },
  { label: "Calculators", href: "/calculators", icon: "tools" },
  { label: "Property advisor", href: "/advisor", icon: "talk" },
  { label: "My activity", href: "/activity", icon: "activity" },
  { label: "Contact us", href: "/contact-us", icon: "phone" },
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
    { title: "Decide with facts", links: [{ label: "Property advisor", href: "/advisor" }, { label: "Locality reports", href: "/localities" }, { label: "Check property papers", href: "/document-check" }, { label: "Buying guide", href: "/advisor/buying" }, { label: "Safety guide", href: "/safety-guide" }, { label: "City guides", href: "/cities" }] },
  ] },
  { key: "tenants", label: "For Tenants", groups: [
    { title: "Rent a home", links: [{ label: "Property for rent", deal: "rent" }, { label: "Homes on the map", href: "/property-map" }, { label: "Search by voice", href: "/search" }] },
    { title: "Before you move in", links: [{ label: "Rent cost calculator", href: "/calculators/rent-cost" }, { label: "Rent vs buy", href: "/calculators/rent-vs-buy" }, { label: "Renting guide", href: "/advisor/renting" }] },
  ] },
  { key: "owners", label: "For Owners", groups: [
    { title: "Sell or rent out", links: [{ label: "Post property free", href: "/post-property" }, { label: "List by voice", href: "/list-property-with-ai" }, { label: "How posting works", href: "/post-property", info: true }, { label: "Promote a property", href: "/packages/property-owners" }, { label: "Advertise with us", href: "/advertise-with-us" }] },
    { title: "Know the worth", links: [{ label: "Rental yield calculator", href: "/calculators/rental-yield" }, { label: "Property ROI calculator", href: "/calculators/roi" }, { label: "Selling guide", href: "/advisor/selling" }] },
  ] },
  { key: "dealers", label: "For Developers / Builders", groups: [
    { title: "Grow your business", links: [{ label: "Post a property or project", href: "/post-property" }, { label: "Advertise with us", href: "/advertise-with-us" }] },
    { title: "Packages", links: [{ label: "Brokers and agents", href: "/packages/brokers-agents" }, { label: "Builders and developers", href: "/packages/builders-developers" }, { label: "Channel partners", href: "/packages/channel-partners" }, { label: "Compare packages", href: "/packages/compare" }] },
    { title: "Services", links: [{ label: "Jai Construction", href: "/jai-construction-service" }, { label: "Talk to our team", href: "/contact-us" }] },
  ] },
  { key: "loans", label: "Loans & Calculators", groups: [
    { title: "Loan tools", links: [{ label: "Home loan EMI", href: "/calculators/home-loan-emi" }, { label: "Loan eligibility", href: "/calculators/loan-eligibility" }, { label: "Home buying budget", href: "/calculators/home-buying-budget" }] },
    { title: "Costs", links: [{ label: "Stamp duty", href: "/calculators/stamp-duty" }, { label: "Total cost of a home", href: "/calculators/total-cost" }, { label: "Area converter", href: "/calculators/area-converter" }, { label: "All calculators", href: "/calculators" }] },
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
    { label: "Advertise with us", href: "/advertise-with-us" },
    { label: "Packages", href: "/packages" },
    { label: "Partner with us", href: "/packages/channel-partners" },
    { label: "Property advisor", href: "/advisor" },
    { label: "Jai Construction", href: "/jai-construction-service" },
    { label: "Write for us", href: "/write-for-us" },
    { label: "About us", href: "/about-us" },
    { label: "Contact us", href: "/contact-us" },
  ],
  legal: [
    { label: "Sitemap", href: "/sitemap" },
    { label: "How it works", href: "/how-it-works" },
    { label: "FAQs", href: "/faqs" },
    { label: "Refund policy", href: "/refund-policy" },
    { label: "Terms of service", href: "/terms-of-service" },
    { label: "Privacy policy", href: "/privacy-policy" },
  ],
};
