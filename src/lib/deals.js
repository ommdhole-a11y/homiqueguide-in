// The listing pages and their clean addresses:
//   /property-for-rent, /property-for-rent/nagpur, /property-for-rent/nagpur/2-bhk
// One place for the paths, names, filters and the text that is unique to each.
export const DEALS = {
  buy: {
    path: "/property-for-sale", label: "Buy", noun: "Property for sale", bhk: "flats and houses for sale", show: "buy", blog: ["buying", "home-loans"], purpose: "buy",
    match: (p) => p.purpose === "sale" || p.purpose === "project",
    lead: "Flats, independent houses and villas you can buy from owners, agents and builders.",
    about: "Before you pay a token, see the home in daylight, ask for the sale deed and the latest tax receipt, and match the name on the papers with the seller's ID. Keep money aside for stamp duty and registration, which come on top of the price.",
    faqs: (where) => [
      { q: `How do I buy a property ${where}?`, a: "Shortlist homes here, contact the lister and visit. Then have a property lawyer check the title and dues, sign the agreement, pay stamp duty and register the sale deed at the sub-registrar office." },
      { q: "How much extra do I pay on top of the price?", a: "Stamp duty and registration depend on the state. Under-construction homes also carry GST. Use our stamp duty and total cost calculators for your state." },
      { q: "Can I buy directly from the owner?", a: "Yes. Every listing shows who posted it: owner, agent or builder." },
    ],
  },
  rent: {
    path: "/property-for-rent", label: "Rent", noun: "Property for rent", bhk: "flats and houses for rent", show: "rent", blog: ["renting"], purpose: "rent",
    match: (p) => p.purpose === "rent",
    lead: "Flats, rooms and houses for families, students and working people, with the rent and deposit shown.",
    about: "Each rental says who it is meant for: family, only boys, only girls, students or anyone. Ask about maintenance, water timing, parking and the notice period, and get the deposit terms written in the rent agreement.",
    faqs: (where) => [
      { q: `How do I rent a home ${where}?`, a: "Pick a home, call or message the lister, visit it, and sign a rent agreement before you pay the deposit." },
      { q: "Can bachelors or students rent these homes?", a: "It depends on the owner. The listing shows who can rent it, such as family, only boys, only girls, students or anyone." },
      { q: "How much deposit should I expect?", a: "Owners set it, and it differs a lot between cities. The listing shows the amount when the owner has shared it. Use our rent cost calculator to see the full move-in amount." },
    ],
  },
  projects: {
    path: "/new-projects", label: "New projects", noun: "New projects", bhk: "homes in new projects", show: "projects", blog: ["rera", "buying"], purpose: "buy",
    match: (p) => p.purpose === "project",
    lead: "New launch and under-construction projects with unit types, price range and possession date.",
    about: "Look up the project's RERA number on the state RERA site before booking. Compare the promised possession date with the date on that site, and pay only into the project's own bank account against a receipt.",
    faqs: (where) => [
      { q: `How do I check a new project ${where}?`, a: "Open the state RERA website, search the project's RERA number and compare the builder name, approved plan and completion date with what you were told." },
      { q: "Do I pay GST on a new project?", a: "Yes, when the home is sold before it gets its completion certificate. A ready home with that certificate has no GST." },
      { q: "What is a possession date?", a: "The date by which the builder has promised to hand over the home. The date that counts is the one in your agreement and on the RERA site." },
    ],
  },
  commercial: {
    path: "/commercial-property", label: "Commercial", noun: "Commercial property", bhk: "commercial spaces", show: "commercial", blog: ["buying"], purpose: "all",
    match: (p) => p.category === "commercial" || p.type === "Commercial",
    lead: "Shops, offices, showrooms and godowns to buy or take on rent.",
    about: "Check that the building is approved for commercial use, ask about the power load, parking and working hours, and confirm who pays the maintenance and property tax before you sign the lease.",
    faqs: (where) => [
      { q: `How do I find a shop or office ${where}?`, a: "Open the listings on this page, compare size, floor and rent, and visit at the hours when your customers would come." },
      { q: "What should I check before leasing?", a: "Permitted use of the building, fire safety, power load, lock-in period, yearly rent increase and who pays for repairs." },
      { q: "Is GST charged on commercial rent?", a: "Often, yes. It depends on the registration of the owner and tenant, so ask your accountant for your case." },
    ],
  },
  plots: {
    path: "/plots-for-sale", label: "Plots & land", noun: "Plots and land", bhk: "plots", show: "plots", blog: ["buying"], purpose: "buy",
    match: (p) => p.category === "land" || p.type === "Land",
    lead: "Residential plots, farm land and commercial land, with local approvals such as NMRDA, NIT or BDA where the lister has shared them.",
    about: "For a plot, the approval matters as much as the price. Ask for the sanctioned layout, the NA order where it applies and the latest land record, then measure the plot on the ground and check the approach road.",
    faqs: (where) => [
      { q: `What should I check before buying a plot ${where}?`, a: "The land record, the sanctioned layout, permitted use, road access and any loan or case on the land. Ask a property lawyer to check the title." },
      { q: "What does an approval badge mean?", a: "The lister says the layout or building has that approval, for example NMRDA in the Nagpur area. Ask for the approval letter and check it with that office." },
      { q: "Can I build a house on farm land?", a: "Usually not until its use is changed. The rules are set by each state, so ask the local revenue office." },
    ],
  },
};
export const DEAL_KEYS = Object.keys(DEALS);
export const dealHref = (key, citySlug = "", bhk = "") => [DEALS[key]?.path || "/properties", DEALS[key] && citySlug, DEALS[key] && bhk && `${bhk}-bhk`].filter(Boolean).join("/");
export const dealOf = (p) => (p.category === "land" ? "plots" : p.category === "commercial" ? "commercial" : p.purpose === "rent" ? "rent" : p.purpose === "project" ? "projects" : "buy");
