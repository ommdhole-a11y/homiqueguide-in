// Words for the four package pages. Prices, days, features and lead numbers
// come from the API (admin panel), never from here.
export const AUDIENCE = {
  owner: {
    slug: "property-owners", label: "Property owners", short: "Owner", one: "a property owner", noun: "owners",
    tagline: "Sell or rent out your home, shop or plot.",
    goals: ["Sell my property", "Rent out my property"], types: ["Residential", "Commercial", "Plot / land"],
    hero: ["List your property free.", "Add reach when you need it.", "Post with photos and price, get enquiries in one place, and promote the listing only if you want to."],
    meta: ["Property Promotion for Owners: Sell or Rent Out", "List your property free on HomiqueGuide and get enquiries in one dashboard. See the packages open to property owners who want to sell or rent out."],
    benefits: [["photo", "A complete listing", "Photos, price, map place, approvals and details that buyers ask for."], ["shield", "Reviewed before it goes live", "Our team checks every listing before buyers can see it."], ["chat", "Enquiries in one place", "Calls, messages and visit requests stay in your dashboard."], ["edit", "Change it any time", "Edit the price, add photos, pause or remove the listing yourself."], ["star", "A featured place", "A promoted listing is shown before others and carries a Featured label."], ["free", "Free to start", "Listing costs nothing. Promotion is always your choice."]],
    steps: [["Post your property", "Add photos, price and location. It takes a few minutes."], ["We review it", "The listing goes live after our team checks it."], ["Promote it if you like", "Pick a package for that one property. Its days start when the listing is live."]],
    finder: { key: "urgency", label: "How soon do you want to close?", options: [["normal", "No hurry"], ["more", "I want more views"], ["urgent", "As soon as possible"]] },
    faqs: [
      { q: "Is it free to list my property?", a: "Yes. Listing, enquiries, chat and visit booking are free for owners." },
      { q: "What does a promotion change?", a: "Your listing gets a Featured label and is shown before normal listings in search. It does not guarantee a buyer, a tenant or a price." },
      { q: "When do the package days start?", a: "When your listing is live. If you pay while it is still in review, the days wait until it is approved." },
      { q: "Can I promote more than one property?", a: "Yes. Each promotion belongs to one property, so choose the property when you pay." },
    ],
  },
  agent: {
    slug: "brokers-agents", label: "Brokers and agents", short: "Broker", one: "a broker or agent", noun: "brokers",
    tagline: "Get enquiries and manage every client in one place.",
    goals: ["Generate more leads", "Promote my properties", "Grow my real estate business"], types: [],
    hero: ["More enquiries.", "Every client followed up.", "Lead packages with a CRM, follow-up reminders and your own page on HomiqueGuide."],
    meta: ["Broker Packages: Property Leads and CRM for Agents", "Lead packages for property brokers and agents in India: CRM, follow-up tracker, unlimited listings and a personal page. See prices, days and lead numbers."],
    benefits: [["inbox", "A steady list of enquiries", "Each package states how many leads it covers and what counts as one."], ["board", "A CRM made for property", "See every lead by stage: new, contacted, visit, deal."], ["bell", "Follow-up reminders", "Set a date and we remind you, so no client is forgotten."], ["home", "Unlimited listings", "Post every flat, shop and plot you handle."], ["page", "Your own page", "One link with your name and live listings to share with clients."], ["team", "Room for your team", "Invite your staff and give leads to the right person."]],
    steps: [["Choose a package", "Compare leads, days and features."], ["Pay and start", "Your package starts as soon as the payment is confirmed."], ["Get leads in your CRM", "New package leads appear in your dashboard with an alert."], ["Follow up and close", "Call, plan the visit and move the lead to the next stage."]],
    finder: { key: "need", label: "How many leads can you handle?", options: [["low", "Up to 25"], ["medium", "Around 40"], ["high", "Around 90"], ["elite", "180 or more"]] },
    faqs: [
      { q: "What counts as a lead?", a: "The rule is written on this page before you can buy, and it is saved with your order so it cannot change later." },
      { q: "What if a lead is wrong or repeated?", a: "Open the lead and report it within the time shown there. If our team agrees, it does not count and is replaced." },
      { q: "Do you promise sales?", a: "No. A package covers enquiries and tools. Whether a client buys depends on the property, price and your follow-up." },
      { q: "Will anything be added to the price later?", a: "No. The price you see on the package is the final price you pay. You get a payment receipt for it." },
      { q: "Does the package renew by itself?", a: "No. Every package is a one-time payment. We remind you before it ends and you decide." },
    ],
  },
  developer: {
    slug: "builders-developers", label: "Builders and developers", short: "Builder", one: "a builder or developer", noun: "builders",
    tagline: "Present a project and manage buyer enquiries.",
    goals: ["Promote new projects", "Generate buyer enquiries", "Promote multiple projects"], types: [],
    hero: ["Launch your project.", "Know every buyer by name.", "A full project page with floor plans and RERA details, and one place for your sales team to handle enquiries."],
    meta: ["Project Marketing for Builders and Developers", "Show your project with floor plans, unit types, approvals and RERA on HomiqueGuide, and manage buyer enquiries with your sales team. Three packages with clear prices."],
    benefits: [["project", "A full project page", "Unit types, price range, floor plans, gallery and possession date."], ["shield", "Approvals and RERA shown", "Buyers see your approvals and RERA number on the page."], ["inbox", "Enquiries by project", "Every enquiry, call and visit request in one dashboard."], ["team", "Your sales team inside", "Invite staff and assign each buyer to a person."], ["chart", "Views and enquiries", "See how each project is doing."], ["page", "Many projects, one account", "Run all your projects under your company name and logo."]],
    steps: [["Pick a package", "By number of projects and days."], ["Send your project details", "Floor plans, photos, prices, approvals and RERA number."], ["We set it up with you", "Project page, posts and campaign plan."], ["Handle buyers", "Your team answers enquiries from the dashboard."]],
    finder: null,
    faqs: [
      { q: "How many enquiries will I get?", a: "We do not promise a number. A package gives your project a featured place, posts and tools. Enquiries depend on the city, price and project." },
      { q: "What is a promotional campaign?", a: "A planned set of posts and placements for one project on HomiqueGuide and our social pages. Money for Google or Meta ads is not included." },
      { q: "What do you need for a project video?", a: "Your photos, site clips and floor plans. We edit them into one short video. A film shoot at the site is not included." },
      { q: "What if I have more than 10 projects?", a: "Use the form on this page. We reply with the scope and price in writing." },
      { q: "Can I post a project before buying anything?", a: "Yes. Posting a project is free and it goes live after our review." },
      { q: "Do I need a RERA number?", a: "If your project must be registered under RERA, add the number. We show it on the project page." },
      { q: "Do you guarantee bookings?", a: "No. We show your project and pass on enquiries. Bookings depend on the project, price and your sales team." },
    ],
  },
  partner: {
    slug: "channel-partners", label: "Channel partners", short: "Partner", one: "a channel partner", noun: "partners",
    tagline: "Refer property businesses and track every referral.",
    goals: ["Become a referral partner", "Join the partner network", "Explore business opportunities"], types: [],
    hero: ["Know people in property?", "Refer them and keep track.", "Join the HomiqueGuide partner network, share your own link and see what happens with each referral."],
    meta: ["Channel Partner Programme for Real Estate", "Apply to the HomiqueGuide partner network. Get your own referral link after approval and follow each referral in your dashboard. Registration is free."],
    benefits: [["link", "Your own referral link", "Share it by message, on your page or on a card."], ["chart", "Referral tracking", "See which of your referrals asked for a call and which bought."], ["money", "Commission in the open", "If a commission is agreed with you, each entry shows its rate, amount and status."], ["shield", "Checked partners", "Every application is reviewed by our team."], ["chat", "A person to talk to", "Our team helps with questions from your clients."], ["free", "Free to join", "Registration costs nothing."]],
    steps: [["Send your application", "Name, city and a little about your work."], ["We review it", "Our team may call you to confirm the details."], ["Share your link", "Approved partners get a personal link in the dashboard."], ["Follow each referral", "See its progress and any commission agreed with you."]],
    finder: null,
    faqs: [
      { q: "How much can I earn?", a: "We do not promise any earnings. A commission applies only when a rate is agreed with you in writing, and only on paid orders that came through your link." },
      { q: "Does it cost anything to join?", a: "No. Registration is free." },
      { q: "How long does approval take?", a: "Our team reviews each application and may call you first. You can see the status in your dashboard." },
      { q: "Can I use my own link to buy?", a: "You can buy, but your own purchases do not count as referrals." },
    ],
  },
};
export const AUDIENCES = Object.keys(AUDIENCE);
export const bySlug = (slug) => AUDIENCES.find((k) => AUDIENCE[k].slug === slug);
export const packagePath = (k) => `/packages/${AUDIENCE[k].slug}`;

export const GENERAL_FAQS = [
  { q: "Do I have to buy a package to list?", a: "No. Posting a property or project is free for owners, brokers and builders." },
  { q: "Do buyers or tenants pay anything?", a: "No. Search, enquiries, chat and visit booking are free for buyers and tenants." },
  { q: "How do I pay?", a: "You see the full price, tax and refund rule first, then pay on the payment company's own page. We never see or save your card or UPI PIN." },
  { q: "When does my package start?", a: "When the payment is confirmed. A package for one property starts when that listing is live, so no paid day is lost." },
  { q: "Do packages renew by themselves?", a: "No. Each package is a one-time payment. We remind you before it ends." },
  { q: "Can I get a refund?", a: "No, package payments are final. We return money only if you were charged twice, the wrong amount was taken, or we could not start your package. The full rule is on the refund policy page and at checkout." },
];
