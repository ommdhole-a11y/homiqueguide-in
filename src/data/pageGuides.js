// Longer explanations for pages that are otherwise short. Same block format as components/guide/Guide.js.
// Only general, checkable guidance here: no figures without a source and no promises for a partner.
export const constructionGuide = [
  { id: "before-you-call", title: "What to keep ready before you ask for a quote", nav: "Before you ask for a quote", blocks: [
    { p: "A quote is only as good as the details behind it. Two contractors can give very different totals for the same house because each one assumed a different finish. Send the same details to everyone you ask, and the quotes become comparable." },
    { ul: [
      "**Plot or home details:** location, size, road width and how trucks will reach the site.",
      "**Drawings:** the approved building plan if you have one, or a rough sketch with room sizes.",
      "**Built-up area:** the total covered area across all floors, and how you measured it.",
      "**Finish level:** the flooring, doors, bathroom fittings and paint you expect, with brand names where you care about them.",
      "**Your dates and budget range:** when you want to start, and the most you are willing to spend.",
    ] },
  ] },
  { id: "compare-quotes", title: "How to compare construction quotes", nav: "Compare quotes", blocks: [
    { p: "Do not compare only the final rate per square foot. Ask what the rate includes, because the items left out are what push the bill up later." },
    { table: { head: ["Ask about", "Why it matters"], rows: [
      ["Materials included", "A labour-only rate looks cheap until you add cement, steel, sand and tiles."],
      ["Brands and grades", "\"Good quality\" is not a specification. Ask for names and grades in writing."],
      ["Items not included", "Compound wall, water tank, borewell, lift and electricity connection are often extra."],
      ["Taxes", "Check whether GST is inside the rate or added on top."],
      ["Price changes", "Ask what happens if steel or cement prices rise during the work."],
    ] } },
  ] },
  { id: "agreement", title: "What the written agreement should say", nav: "Written agreement", blocks: [
    { p: "Put the work in writing before you pay an advance, even if you know the contractor. A clear agreement protects both sides." },
    { ol: [
      "The full scope of work, with drawings and the material list attached.",
      "Payments linked to finished stages, such as foundation, each slab, brickwork and plaster, and not to calendar dates.",
      "The start date, the finish date and what happens if the work is late.",
      "How extra work is priced and approved. Agree that nothing extra starts without your written yes.",
      "Who arranges permissions, site safety and insurance for workers.",
      "A period after handover in which defects are repaired free, and a small final payment held until the snag list is done.",
    ] },
    { tip: "Building or adding a floor usually needs approval from your local authority. Check with the municipal corporation or panchayat before work starts." },
  ] },
  { id: "renovation", title: "Renovating a flat or an older home", nav: "Renovation", blocks: [
    { ul: [
      "Ask your housing society for its renovation rules, working hours and any deposit before you book workers.",
      "Never remove or cut a wall, beam or column without checking with a structural engineer.",
      "Finish plumbing, wiring and waterproofing first. Tiles, paint and furniture come after these are tested.",
      "Take photos of pipes and wires before the walls are closed. They save a lot of breaking later.",
    ] },
    { p: "To plan the money side, use our [free calculators](/calculators) and the [home loan EMI calculator](/calculators/home-loan-emi)." },
  ] },
];

export const voiceListingGuide = [
  { id: "how-it-works", title: "How listing by voice works", nav: "How it works", blocks: [
    { ol: [
      "Sign in and allow the microphone when your browser asks.",
      "Answer short questions about your property in Hindi, English or a mix of both.",
      "Check what the assistant wrote. You can correct any field by typing.",
      "Add clear photos and submit. Our team checks the listing before it goes live.",
    ] },
    { p: "The assistant is automated. It fills in the form from what you say, and nothing is published until you have checked it and submitted it." },
  ] },
  { id: "keep-ready", title: "Keep these details ready", nav: "Details to keep ready", blocks: [
    { table: { head: ["Detail", "Tip"], rows: [
      ["Sale or rent", "Say this first, so that the right questions follow."],
      ["Location", "Give the city, the locality and a nearby landmark."],
      ["Size", "Say whether it is carpet area, built-up area or plot area."],
      ["Price", "Say the full amount, and whether it is negotiable."],
      ["Rooms and floor", "Bedrooms, bathrooms, the floor number and total floors."],
      ["Condition", "Furnished or not, age of the building and when it is available."],
    ] } },
  ] },
  { id: "better-answers", title: "How to get it right the first time", nav: "Tips for clear answers", blocks: [
    { ul: [
      "Sit in a quiet room, away from a fan or a television.",
      "Answer one question at a time and wait for the next one.",
      "Say prices in full, for example \"forty five lakh\", and then check the number on the screen.",
      "Spell out or type an unusual society or locality name.",
      "Do not say bank details, passwords or OTPs. The listing never needs them.",
    ] },
    { p: "Prefer typing, or is the microphone not working? Use the regular [post property form](/post-property). For staying safe with callers, read our [safety guide](/safety-guide)." },
  ] },
  { id: "photos", title: "Photos that bring genuine enquiries", nav: "Photos", blocks: [
    { p: "Take photos in daylight with the lights on and hold the phone sideways. Start with the front of the building, then the living room, kitchen, bedrooms, bathrooms and the view outside. Use only photos of the actual property. For a plot, show the approach road and the boundary." },
  ] },
];

export const writeForUsGuide = [
  { id: "what-we-want", title: "Articles our readers find useful", nav: "What we look for", blocks: [
    { p: "Our readers are usually in the middle of a decision: which flat to buy, how much loan to take, or whether an agreement is fair. The best articles answer one such question fully." },
    { cards: [
      ["Something you have done", "How you registered a flat, checked a land record or settled a deposit dispute, step by step."],
      ["Local knowledge", "What buyers should know about one city or locality, with sources for prices and projects."],
      ["A rule explained", "What a RERA, stamp duty or tax rule means for an ordinary family, with a link to the official text."],
      ["A costly mistake", "What went wrong in a property deal and how the reader can avoid it."],
    ] },
  ] },
  { id: "how-to-send", title: "How to send your article", nav: "How to send it", blocks: [
    { ol: [
      "Read a few posts on our [blog](/blog) and check that we have not covered the topic already.",
      "Send the title, a three-line summary and one line about your experience through the form on this page.",
      "If you already have a draft, mention it in the message and tell us how we can read it.",
      "Our team checks the facts, the sources and the originality, and may ask you for changes.",
      "Nothing is published without an editorial check.",
    ] },
  ] },
  { id: "not-accepted", title: "What we do not accept", nav: "What we do not accept", blocks: [
    { ul: [
      "Text copied from another website, or an article that is already published elsewhere.",
      "Unedited AI text with no first-hand knowledge or checked sources behind it.",
      "Articles written only to place a link, or to praise one builder, project or agent.",
      "Promises of returns, or price forecasts without a source.",
      "Photos you do not have permission to use.",
    ] },
    { tip: "Quote figures from the original source, such as a government notification, an RBI page or a state RERA portal, and include the link and the date." },
  ] },
];

export const advisorIndexGuide = [
  { id: "which-guide", title: "Which guide do you need?", nav: "Which guide do you need?", blocks: [
    { table: { head: ["Your situation", "Start here", "Then use"], rows: [
      ["Buying your first home", "[Buying guide](/advisor/buying)", "[EMI calculator](/calculators/home-loan-emi)"],
      ["Selling a flat, house or plot", "[Selling guide](/advisor/selling)", "[Post your property](/post-property)"],
      ["Moving into a rented home, or letting one out", "[Renting guide](/advisor/renting)", "[Homes for rent](/property-for-rent)"],
      ["Buying property to earn rent or resell", "[Investing guide](/advisor/investing)", "[All calculators](/calculators)"],
    ] } },
  ] },
  { id: "every-deal", title: "Five checks for every property deal", nav: "Five checks for every deal", blocks: [
    { ol: [
      "**Know the full cost.** Add stamp duty, registration, brokerage, repairs and moving costs to the price.",
      "**Confirm who owns it.** Match the seller's name with the title papers and an identity document.",
      "**Check the approvals.** For a new project, look up its RERA number on your state's official portal.",
      "**Visit in person.** Go once in the day and once in the evening, and talk to a neighbour.",
      "**Pay in a way you can prove.** Use a bank transfer and keep a receipt for every payment.",
    ] },
    { p: "Our [safety guide](/safety-guide) explains the common frauds. For land in Maharashtra, learn to read the [7/12 extract](/7-12)." },
  ] },
  { id: "when-to-get-help", title: "When to pay for professional help", nav: "When to get help", blocks: [
    { ul: [
      "**A property lawyer** before you sign a sale agreement, or if the property was inherited or has several owners.",
      "**A chartered accountant** if you are selling at a profit, or if the seller is an NRI.",
      "**A structural engineer** for an old building, or before you remove any wall.",
      "**Your bank** for the exact loan amount and rate. Our calculators give estimates only.",
    ] },
  ] },
];
