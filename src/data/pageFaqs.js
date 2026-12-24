// FAQs shown at the bottom of each page (FaqWithGuide). Answers only state
// what the site really does; anything we cannot promise points to an official
// source or a professional instead.

import { cities as CITIES } from "./cities";
import { calculators as CALCS } from "./calculators";
import { blogCategories as CATS } from "./blog";

const CONTACT = "call +91 8878025649 or email contact@homiqueguide.com";

export const pageFaqs = {
  search: [
    { q: "How do I use smart search?", a: "Write one line with your city, budget, BHK and whether you want to buy or rent, such as “Pune 2BHK rent under 20,000”. You can also tap the mic and speak if your browser supports it." },
    { q: "Can I search in Hindi?", a: "Yes. Search understands English, Hinglish and common Hindi words. If something is not picked up, add the city and budget." },
    { q: "Why do I see homes that are a little different?", a: "When nothing matches exactly, we relax one condition, such as the locality or budget, and tell you which one." },
    { q: "How do I get alerts for new homes?", a: "Search first, then tap Alert me and sign in. You can stop an alert from your dashboard at any time." },
  ],
  documentCheck: [
    { q: "Is my document uploaded?", a: "No. The file is opened and read in your browser and is not saved by us. If you ask for the AI summary, only the text you see is sent, and only after you tick the box." },
    { q: "Which papers can I check?", a: "7/12 extracts, sale deeds, Index II, rent agreements, tax bills and electricity bills, as a clear photo or PDF in English, Hindi or Marathi." },
    { q: "If no warning is found, is the property safe?", a: "No. The check only looks for certain words. A scan can miss text and a fake paper can look normal. Ask a property lawyer to check the title before you pay." },
    { q: "Why is the text wrong in places?", a: "Handwriting, stamps, shadows and low-quality scans are hard to read. Use a flat, bright, straight photo and try again." },
    { q: "Is this legal advice?", a: "No. It is an automatic first look that helps you ask better questions." },
  ],
  localities: [
    { q: "Where do the prices come from?", a: "From live listings on HomiqueGuide. They are asking prices, not registered sale prices." },
    { q: "Why does an area show no median rate?", a: "We need at least five similar live homes to show a rate. With fewer, one home could mislead you." },
    { q: "How often do the numbers change?", a: "They follow live listings, so they change as homes are added, sold or rented." },
    { q: "Do you show water, power or flooding information?", a: "No, because we do not have a reliable source for it. Ask neighbours and visit at different times of day." },
  ],
  sellerPackages: [
    { q: "Do I have to buy a package to list?", a: "No. Listing a property is free for owners, agents and builders." },
    { q: "Do buyers or tenants pay anything?", a: "No. Search, enquiries, chat and visit booking are free for buyers and tenants." },
    { q: "What does Featured mean?", a: "A featured listing is shown before others and carries a Featured label." },
    { q: "How do I pay?", a: `Where a price is shown, choose the package in your dashboard, pay by UPI and enter the payment reference. Our team checks it before the package starts. Where no price is shown, ${CONTACT}.` },
  ],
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
    { q: "Which calculator should I use before buying a home?", a: "Start with the Home Buying Budget calculator to find a price you can afford. Then check the Home Loan EMI, Stamp Duty and Total Home Cost calculators for a home you like." },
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
    { q: `How can I find property for sale or rent in ${city.name}?`, a: `Use the Homes for sale and Homes for rent buttons on this page, or choose ${city.name} with the city button at the top. Then contact the lister from the listing page.` },
  ];
}

export function advisorFaqs(advisor) {
  return [
    { q: `What are the steps in the ${advisor.title}?`, a: `${advisor.steps.map((s, i) => `${i + 1}. ${s.title}`).join(", ")}.` },
    ...advisor.steps.map((s) => ({ q: `${s.title}: what should I do?`, a: s.text })),
    { q: "Is this legal or financial advice?", a: "No. This guide is general information. For a specific deal, speak to a property lawyer, a bank or a registered adviser." },
  ];
}

const CALC_EXTRA = {
  "total-cost": [
    { q: "What is added to the price of a home?", a: "Stamp duty and registration in every case, GST if the home is under construction, and often brokerage, interiors and moving costs." },
    { q: "Is GST charged on a ready home?", a: "No GST is charged on a home sold after its completion or occupancy certificate. Under-construction homes are charged 5%, or 1% if they meet the affordable housing limits." },
  ],
  "loan-eligibility": [
    { q: "How is the loan amount worked out?", a: "We take a share of your monthly income, subtract the EMIs you already pay and find the loan that this EMI can repay at the rate and years you choose." },
    { q: "How can I get a bigger loan?", a: "A longer term, closing old EMIs or adding a co-applicant with income can help. A longer term also means more interest." },
  ],
  "rent-vs-buy": [
    { q: "How are renting and buying compared?", a: "For buying, we take the home's future value less the loan left. For renting, we take what your down payment and monthly savings could grow to if invested. The bigger amount is ahead." },
    { q: "Which number matters the most?", a: "Usually home price growth and how many years you stay. Try a low and a high growth figure before you decide." },
  ],
  sip: [
    { q: "Can a SIP lose money?", a: "Yes. The value moves with the market and can fall below what you put in, mostly over short periods. No return is guaranteed." },
    { q: "What return should I enter in the SIP calculator?", a: "Try a low and a high number, such as 8% and 12%, instead of trusting one. Past returns do not tell you what will happen next." },
  ],
  "rental-yield": [
    { q: "What is the difference between gross and net rental yield?", a: "Gross yield is the yearly rent divided by the price. Net yield takes away empty months, upkeep and tax, and adds buying charges to the price. Net yield is what you really earn." },
    { q: "Is rental yield the same as ROI?", a: "No. Yield looks only at the rent. ROI also counts the rise or fall in the property's price and the cost of selling." },
  ],
  "home-buying-budget": [
    { q: "How much home can I afford on a salary of ₹1 lakh?", a: "With ₹1 lakh take-home pay, ₹20 lakh saved and no other EMI, about ₹61 lakh at 8.5% for 20 years. This lets 40% of income go to the EMI and keeps 8% for charges." },
    { q: "Should I use all my savings for the down payment?", a: "No. Keep about six months of expenses and EMIs aside, and enter only the money you are ready to spend on the home." },
  ],
  "area-converter": [
    { q: "How many guntha are there in 1 acre?", a: "40 guntha make 1 acre. One guntha is 1,089 sq.ft." },
    { q: "How many sq.ft are there in 1 bigha?", a: "It depends on the state. It is commonly 27,000 sq.ft in Uttar Pradesh, 17,424 in Gujarat and 12,000 in Madhya Pradesh. Confirm it at the local revenue office." },
    { q: "Are gaj and square yard the same?", a: "Yes. One gaj is one square yard, which is 9 sq.ft." },
  ],
  roi: [
    { q: "What does return per year mean?", a: "It is the steady yearly rate that turns the money you paid into the money you got back, counting the rent and the years in between." },
    { q: "Does the ROI calculator count tax and loan interest?", a: "No. The result is before income tax and capital gains tax, and it does not take away loan interest." },
  ],
  "stamp-duty": [
    { q: "Do women pay less stamp duty?", a: "In some states, yes. Choose the city and buyer above to see the rate we have, then confirm it with the sub-registrar." },
  ],
};

export function localityFaqs({ place, d }) {
  const rs = (n) => `₹${n.toLocaleString("en-IN")}`;
  return [
    { q: `How many homes are available in ${place}?`, a: `${d.listings} live now on this page: ${d.sale.count} for sale and ${d.rent.count} for rent.` },
    { q: `What is the rate per sq ft in ${place}?`, a: d.sale.medianSqft ? `The middle asking rate is ${rs(d.sale.medianSqft)} per sq ft, from live homes for sale on HomiqueGuide.` : "There are not enough live homes for sale with an area to give a fair figure. We need at least five." },
    { q: `What is the rent in ${place}?`, a: d.rent.medianPrice ? `The middle asking rent is ${rs(d.rent.medianPrice)} a month, from live homes for rent on HomiqueGuide.` : "There are not enough live rentals to give a fair figure. We need at least five." },
    { q: "Are these registered sale prices?", a: "No. They are asking prices from live listings. The final price depends on the home and your talks with the owner." },
  ];
}

export function calculatorFaqs(calc) {
  return [
    ...(CALC_EXTRA[calc.slug] || []),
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
