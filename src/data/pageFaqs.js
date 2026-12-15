// FAQs shown at the bottom of each page (FaqWithGuide). Answers only state
// what the site really does; anything we cannot promise points to an official
// source or a professional instead.

import { cities as CITIES } from "./cities";
import { calculators as CALCS } from "./calculators";
import { blogCategories as CATS } from "./blog";

const CONTACT = "call +91 8878025649 or email contact@homiqueguide.com";

export const pageFaqs = {
  about: [
    { q: "What is HomiqueGuide India?", a: "HomiqueGuide India is a property platform where you can find homes to buy or rent, list your own property for free, and use guides and calculators for each step of buying, selling or renting." },
    { q: "Is HomiqueGuide free to use?", a: "Yes. Searching for property, reading guides, using the calculators and posting your property are all free." },
    { q: "Are the listings checked?", a: "Our team checks every listing before it goes live. You should still verify the documents and the property yourself before paying anything; our Safety Guide explains what to check." },
    { q: "Which cities does HomiqueGuide cover?", a: "Listings come from cities across India, and we have detailed city guides for major cities such as Mumbai, Delhi NCR and Bangalore. See the Cities page for the full list." },
    { q: "How can I contact the HomiqueGuide team?", a: `You can ${CONTACT}, or use the form on our Contact page.` },
  ],
  contact: [
    { q: "How can I reach HomiqueGuide?", a: `You can ${CONTACT}, or send us a message with the form on this page.` },
    { q: "What can I contact you about?", a: "Questions about a property or listing, help with posting your property, problems with your account, partnerships and feedback about the site." },
    { q: "I want to list my property. Do I need to contact you first?", a: "No. Go to Post Property and list it yourself for free, or use List by voice to list it by talking in Hindi or English." },
    { q: "How do I report a wrong or fake listing?", a: "Open the listing and use the report option. You can mark it as wrong details, wrong price, already sold or rented, or a fake or fraud listing, and our team will review it." },
    { q: "Will you share or sell my phone number?", a: "No. We do not sell your number. It is only used to handle your request or enquiry." },
  ],
  postProperty: [
    { q: "Is it free to post a property on HomiqueGuide?", a: "Yes. Posting your flat, house, plot or commercial property is free." },
    { q: "Who can post a property?", a: "Owners, agents and builders can post. Sign up with your mobile number and choose your role." },
    { q: "Can I list a property for sale, resale or rent?", a: "Yes. The first step asks whether you want to sell or rent. For a sale you can choose new booking or resale, and add details such as possession date, parking and ownership." },
    { q: "When will my listing go live?", a: "Our team checks every listing before it goes live, so buyers can trust it. You can see the status of your listing in your dashboard." },
    { q: "How will buyers and tenants contact me?", a: "Enquiries and site-visit requests reach your dashboard, and people can call you or message you on WhatsApp from your listing." },
    { q: "Can I list my property without filling a form?", a: "Yes. Use List by voice: answer a few spoken questions in Hindi or English and your listing is filled in for you to review." },
  ],
  voiceListing: [
    { q: "How does listing by voice work?", a: "An automated voice assistant asks you simple questions about your property, such as sale or rent, location, size and price. Your answers fill in the listing, and you review everything before submitting." },
    { q: "Am I talking to a real person?", a: "No. It is an automated assistant, not a person. It only fills in your listing from what you say." },
    { q: "Which languages can I speak?", a: "Hindi, English or a mix of both (Hinglish)." },
    { q: "Will my listing be published straight away?", a: "No. You check and edit the details, add photos and submit. Our team then checks the listing before it goes live." },
    { q: "What do I need to use it?", a: "You need to be signed in and allow microphone access in your browser. If voice does not work on your device, use the regular form on Post Property." },
    { q: "How long does it take?", a: "Usually about 3 minutes, depending on how many details you add." },
  ],
  safety: [
    { q: "How do I check if a project is RERA registered?", a: "Ask for the project's RERA number and look it up on your state's official RERA portal before paying any booking amount." },
    { q: "Is it safe to pay in cash?", a: "Avoid cash payments that cannot be traced. Pay through bank transfer or cheque and insist on a proper receipt for every payment." },
    { q: "Which documents should I verify before buying?", a: "The title deed, encumbrance certificate and approved building plans at a minimum. A property lawyer can verify these for you." },
    { q: "Should I visit the property before paying?", a: "Yes. Inspect the property and the area in person, and for under-construction projects check that progress matches what was promised." },
    { q: "What if a listing on HomiqueGuide looks suspicious?", a: "Do not pay anything. Use the report option on the listing and choose fake or fraud listing, or contact our team." },
  ],
  writeForUs: [
    { q: "How long should my article be?", a: "Articles should be 800 to 1,500 words, original and relevant to Indian real estate." },
    { q: "Which topics do you accept?", a: "Buying, selling, renting, home loans, RERA, investment and market trends." },
    { q: "Can I promote my project or company?", a: "No. We do not accept promotional content or direct builder or project advertising." },
    { q: "Do I need to cite sources?", a: "Yes. Please cite sources for statistics and market data." },
    { q: "How do I submit an article idea?", a: "Send your idea or draft using the form on this page. Our editorial team reviews every submission before anything is published." },
  ],
  sevenTwelve: [
    { q: "What is a 7/12 extract?", a: "The 7/12 extract (Saat Baara Utara) is a land record in Maharashtra. It shows who owns and cultivates a piece of land, along with details such as area and any loans or liens recorded against it." },
    { q: "Why is the 7/12 extract important when buying land?", a: "It helps verify ownership, shows government liens, encumbrances or pending disputes, and is needed for registration and home loan processing." },
    { q: "How can I get a 7/12 extract online?", a: "Visit the Maharashtra Bhulekh portal or your local Tehsildar office, enter the survey number, village and taluka, pay the small fee (usually ₹15 to ₹30 online) and download the extract." },
    { q: "Is the 7/12 extract enough to prove ownership?", a: "No. It is a record of rights, not a title deed. Check it together with the title documents and get a property lawyer to verify them." },
    { q: "Is there a 7/12 extract outside Maharashtra?", a: "The 7/12 extract is specific to Maharashtra. Other states keep their own land records under different names, on their own state portals." },
  ],
  construction: [
    { q: "What services does Jai Construction offer?", a: "Residential and commercial construction, renovation, interiors such as modular kitchens and wardrobes, and project management." },
    { q: "Is Jai Construction part of HomiqueGuide?", a: "Jai Construction is a partner of HomiqueGuide India. The construction work is done by the Jai Construction team." },
    { q: "How do I get a quote?", a: "Use the free consultation button on this page to share your project, and the Jai Construction team will get in touch." },
    { q: "Do they work in my city?", a: "Share your location when you ask for a consultation and the team will confirm whether they can take up your project." },
  ],
  properties: [
    { q: "How do I search for property on HomiqueGuide?", a: "Choose buy, rent, projects, plots or commercial, then filter by city, property type and budget to narrow the results." },
    { q: "Are the listings verified?", a: "Our team checks every listing before it goes live. Always verify documents and visit the property yourself before paying anything." },
    { q: "How do I contact the owner or agent?", a: "Open the listing and send an enquiry, book a site visit, call the lister or chat on WhatsApp." },
    { q: "Can I save properties to look at later?", a: "Yes. Use Save property on any listing and find it again in your account." },
    { q: "How do I list my own property?", a: "Use Post Property to list it for free, or List by voice to list it by talking in Hindi or English." },
  ],
  cities: (names) => [
    { q: "Which cities have HomiqueGuide city guides?", a: `We have city guides for ${names.join(", ")}.` },
    { q: "What does the average price in a city guide mean?", a: "It is an indicative average price per sq.ft for the city. Prices vary a lot by locality, project, age and property type, so compare current listings before you decide." },
    { q: "How do I find property in a particular city?", a: "Open the city guide, or go to Properties and filter by city, property type and budget." },
    { q: "Do you have listings in cities without a guide?", a: "Yes. Listings come from cities across India. Search on the Properties page to see what is available in your city." },
  ],
  advisor: [
    { q: "What is the HomiqueGuide Advisor?", a: "Step-by-step guides for buying, selling, renting and investing in property in India." },
    { q: "Is the Advisor free?", a: "Yes. All the advisor guides are free to read." },
    { q: "Is this legal or financial advice?", a: "No. The guides are general information. For a specific deal, speak to a property lawyer, a bank or a registered adviser." },
    { q: "Where should a first-time buyer start?", a: "Start with the Buying Guide, then use the Home Loan EMI calculator to check your budget." },
  ],
  calculators: (names) => [
    { q: "Which calculators are available?", a: `${names.join(", ")}.` },
    { q: "Are the calculators free?", a: "Yes. All calculators are free and you do not need to sign up." },
    { q: "Are the results exact?", a: "No. They are estimates based on the numbers you enter. Banks, builders and state rules can change the final figures, so confirm with them before you decide." },
    { q: "Which calculator should I use before buying a home?", a: "Start with the Home Loan EMI calculator for your monthly payment and upfront cost, then the Stamp Duty calculator for registration costs." },
  ],
  blog: (cats) => [
    { q: "What does the HomiqueGuide blog cover?", a: `Practical guides for Indian home buyers, tenants, sellers and investors, across ${cats.join(", ")}.` },
    { q: "Is the blog legal or financial advice?", a: "No. Articles are general information. Rules and rates change, so confirm important details with the official source or a qualified professional." },
    { q: "Can I write for the HomiqueGuide blog?", a: "Yes. See our Write for us page for the guidelines and how to send your article." },
    { q: "How do I find a guide on a specific topic?", a: "Use the search at the top of the blog or open a category." },
  ],
  news: [
    { q: "What does HomiqueGuide News cover?", a: "Indian real estate news on market and prices, rates and loans, policy and tax, renting, and development and infrastructure." },
    { q: "How is news different from your guides?", a: "News tells you what changed. Our guides and calculators help you decide what to do about it." },
    { q: "Is the news financial or legal advice?", a: "No. It is general information. Check the official source or a qualified professional before making a decision." },
  ],
};

export function cityFaqs(city) {
  return [
    { q: `What is the average property price in ${city.name}?`, a: `Our guide shows an indicative average of ${city.avgPrice} in ${city.name}. Prices vary a lot by locality, project and property type, so compare current listings before you decide.` },
    { q: `Why consider buying property in ${city.name}?`, a: `${city.description} Key points: ${city.highlights.join("; ")}.` },
    { q: `How do I check a project in ${city.name} before buying?`, a: `Check the project's RERA number on the official ${city.state} RERA portal, verify the title documents with a lawyer and visit the site before paying any booking amount.` },
    { q: `How can I find property for sale or rent in ${city.name}?`, a: `Go to Properties and filter by ${city.name}, property type and budget, then contact the lister from the listing page.` },
  ];
}

export function advisorFaqs(advisor) {
  return [
    { q: `What are the steps in the ${advisor.title}?`, a: `${advisor.steps.map((s, i) => `${i + 1}. ${s.title}`).join(", ")}.` },
    ...advisor.steps.map((s) => ({ q: `${s.title}: what should I do?`, a: s.text })),
    { q: "Is this legal or financial advice?", a: "No. This guide is general information. For a specific deal, speak to a property lawyer, a bank or a registered adviser." },
  ];
}

export function calculatorFaqs(calc) {
  return [
    { q: `What does the ${calc.name} do?`, a: calc.description },
    { q: `Is the ${calc.name} free?`, a: "Yes. It is free and you do not need to sign up." },
    { q: "Are the results exact?", a: "No. Results are estimates based on the numbers you enter. Banks, builders and state rules can change the final figures, so confirm with them before you decide." },
  ];
}

export function blogCategoryFaqs(category, count) {
  return [
    { q: `What will I find in ${category.name} guides?`, a: `${count} practical ${category.name.toLowerCase()} guides for Indian home buyers, tenants, sellers and investors.` },
    { q: "Are these guides legal or financial advice?", a: "No. They are general information. Rules and rates change, so confirm important details with the official source or a qualified professional." },
    { q: "How do I find a guide on a specific question?", a: "Use the search on the blog page, or browse the other categories." },
  ];
}

export function newsStoryFaqs(categoryName) {
  return [
    { q: "What does this news mean for me?", a: "It depends on your situation. Our Advisor guides and calculators help you work out what to do next, and for a specific decision speak to a qualified professional." },
    { q: `Where can I read more ${categoryName} news?`, a: `Open the ${categoryName} category on the News page for related stories.` },
    { q: "Is this article financial or legal advice?", a: "No. It is general information. Check the official source before making a decision." },
  ];
}

export function propertyFaqs({ title, price, priceTitle, place, status, isRent, isProject }) {
  const calc = isRent ? "Rent Cost calculator" : "Home Loan EMI calculator";
  return [
    { q: `What is the ${priceTitle.toLowerCase()} of ${title}?`, a: price === "Price on request" ? "The price is shared on request. Contact the lister to ask for it." : `The ${priceTitle.toLowerCase()} listed is ${price}. Confirm the final amount and any extra charges with the lister.` },
    ...(place ? [{ q: "Where is this property located?", a: `${place}. Visit the area before you decide.` }] : []),
    ...(status ? [{ q: isRent ? "When is it available?" : "What is the possession status?", a: `${status}.` }] : []),
    { q: isRent ? "How do I contact the owner or book a visit?" : "How do I contact the seller or book a site visit?", a: "Use Send enquiry / book a site visit on this page, call the lister, or chat on WhatsApp." },
    { q: "Has this listing been checked?", a: `Our team checks every listing before it goes live. Still verify the documents${isProject ? ", including the RERA number," : ""} and visit the property before paying anything.` },
    { q: isRent ? "How much will renting this home cost in total?" : "How much will the monthly EMI be?", a: `Use our ${calc} to estimate it from the ${isRent ? "rent, deposit and charges" : "price, down payment and interest rate"}.` },
  ];
}

export const indexFaqs = {
  cities: () => pageFaqs.cities(CITIES.map((c) => c.name)),
  calculators: () => pageFaqs.calculators(CALCS.map((c) => c.name)),
  blog: () => pageFaqs.blog(CATS.map((c) => c.name.toLowerCase())),
};
