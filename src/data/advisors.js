// Advisor guides. Rules and figures checked against the linked sources on 24 December 2026.
export const ADVISOR_UPDATED = "2026-12-24";
export const ADVISOR_UPDATED_LABEL = "24 December 2026";

const RERA_ACT = ["Real Estate (Regulation and Development) Act, 2016: India Code", "https://www.indiacode.nic.in/handle/123456789/2158"];
const RBI_LTV = ["Reserve Bank of India: housing finance rules", "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=12878"];
const TDS_BUY = ["Income Tax Department: TDS when you buy property", "https://www.incometaxindia.gov.in/w/tds-purchase-of-immovable-property"];
const TDS_RENT = ["Income Tax Department: TDS on rent, FAQs", "https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-tds-on-rent"];
const SEC82 = ["Income Tax Department: Income-tax Act 2025, section 82", "https://www.incometaxindia.gov.in/w/section-82-59"];
const MTA = ["PRS Legislative Research: Model Tenancy Act, 2021", "https://prsindia.org/billtrack/the-model-tenancy-act-2021"];

export const advisorTopics = [
  {
    slug: "buying", title: "Buying Guide",
    metaTitle: "How to Buy a House in India: Steps, Papers and Costs",
    metaDescription: "How to buy a flat, house or plot in India: budget, home loan limits, RERA and title checks, 1% TDS, stamp duty, registration and what to check at possession.",
    description: "Fix your total budget first, check the papers before you pay, and register the sale deed. These steps cover flats, houses and plots.",
    lead: "Fix your total budget, check RERA and title before you pay, and register the sale deed. That order protects your money.",
    sections: [
      { id: "steps", title: "What are the steps to buy a home in India?", nav: "The steps", blocks: [
        { ol: [
          "**Set the full budget, not only the price.** Government charges alone are often 6% to 10% of the price. Use the [total cost calculator](/calculators/total-cost).",
          "**Get a loan offer in principle.** You will know your limit, and sellers take you more seriously. Check the [loan eligibility calculator](/calculators/loan-eligibility) first.",
          "**Visit more than once.** Go on a weekday morning and again at night. Ask people who live there about water, power cuts and parking.",
          "**Check the papers.** Do this before the token money, or make the token refundable in writing if the papers fail.",
          "**Sign the agreement for sale.** It should state the price, payment dates, possession date and what happens if either side backs out.",
          "**Pay stamp duty and register the sale deed** at the sub-registrar's office. Rates depend on your state, so look yours up in the [stamp duty calculator](/calculators/stamp-duty).",
          "**Change the name in local records.** Apply for mutation, and move the electricity, water and property tax accounts to your name.",
        ] },
      ] },
      { id: "loan", title: "How much home loan can you get?", nav: "Home loan limit", blocks: [
        { p: "RBI limits how much of a home's value a bank may lend. The rest has to come from you, along with stamp duty and registration, which banks do not usually count in the value." },
        { table: { head: ["Loan amount", "Most the bank can lend", "You pay at least"], rows: [["Up to ₹30 lakh", "90% of the value", "10%"], ["Above ₹30 lakh, up to ₹75 lakh", "80% of the value", "20%"], ["Above ₹75 lakh", "75% of the value", "25%"]], note: "Your income, age and other EMIs may bring the limit down further." } },
        { p: "Most home loans have a floating rate linked to the RBI repo rate, which was raised to 6% on 4 December 2026. Test an EMI that is 1% higher than today's rate in the [EMI calculator](/calculators/home-loan-emi) before you decide." },
      ] },
      { id: "papers", title: "Which papers should you check?", nav: "Papers to check", blocks: [
        { table: { head: ["Paper", "What it tells you", "Ask for it when"], rows: [
          ["Title deed and older deeds", "Who owns the property and how they got it", "Always"],
          ["Encumbrance certificate", "Registered loans and sales against the property", "Always"],
          ["Approved plan", "Whether the building matches what was allowed", "Flats and houses"],
          ["RERA registration", "Promised dates, plans and progress of the project", "New projects"],
          ["Occupancy certificate", "That the building is cleared for living", "Ready homes"],
          ["Property tax receipts", "Dues that could come to you", "Resale"],
          ["Society or bank NOC", "No dues, and no loan still open", "Resale flats"],
        ], note: "Names of papers differ by state. In Maharashtra, also read the [7/12 extract](/7-12) before buying land." } },
        { tip: "A power of attorney or an agreement for sale does not make you the owner. Ownership passes through a registered sale deed. Pay a property lawyer to read the papers before the big payment." },
      ] },
      { id: "rera", title: "How does RERA protect a buyer?", nav: "Your RERA rights", blocks: [
        { ul: [
          "A builder cannot take more than **10%** of the price before signing a written agreement for sale (section 13).",
          "If possession is late, you can leave the project and get your money back with interest, or stay and get interest for the delay (section 18).",
          "For **five years** after possession, the builder must fix structural defects and faults in work or services at no charge (section 14).",
          "The price is based on carpet area, the space inside your walls, and not on super built-up area.",
        ] },
        { p: "Search the project's number on your state's RERA website yourself. Do not rely on a number printed in an advert. If something goes wrong, see [how to file a RERA complaint](/blog/rera/rera-complaint-process)." },
      ] },
      { id: "tds", title: "What tax do you deal with while buying?", nav: "TDS and GST", blocks: [
        { ul: [
          "**TDS:** if the price or stamp duty value is ₹50 lakh or more, keep back 1% from a seller who lives in India and deposit it for them. Since April 2026 this is done on Form 141. It comes out of the seller's money and is not an extra cost.",
          "**NRI seller:** different rules and higher TDS apply. Take advice from a chartered accountant before you pay.",
          "**GST:** 5% on a home still under construction, or 1% if it meets the affordable housing limits. There is none on a ready home sold after its completion certificate.",
        ] },
      ] },
    ],
    faqs: [
      { q: "How much money should I save before buying a house in India?", a: "Plan for 10% to 25% of the price as the down payment, plus stamp duty, registration and moving costs. On a ₹50 lakh home, a 20% down payment and 8% charges come to ₹14 lakh." },
      { q: "Can a builder ask for 20% at booking?", a: "Not before a written agreement for sale. Under section 13 of the RERA Act, a builder cannot take more than 10% of the price before that agreement is signed." },
      { q: "Is an agreement for sale the same as a sale deed?", a: "No. The agreement for sale is a promise to sell on set terms. The registered sale deed is the paper that passes ownership to you." },
      { q: "Do I have to deduct TDS when I buy a flat?", a: "Yes, if the price or stamp duty value is ₹50 lakh or more and the seller is a resident. You keep back 1% and deposit it with Form 141." },
    ],
    sources: [RERA_ACT, RBI_LTV, TDS_BUY],
    related: [["First-time home buyer checklist", "Every check in one list you can carry.", "/blog/buying/first-time-home-buyer-checklist"], ["Home loan interest rates", "How banks set your rate.", "/blog/home-loans/home-loan-interest-rates-2026"]],
  },
  {
    slug: "selling", title: "Selling Guide",
    metaTitle: "How to Sell Property in India: Price, Papers and Tax",
    metaDescription: "How to sell a flat, house or plot in India: set the right price, get papers ready, handle token money safely and work out capital gains tax and exemptions.",
    description: "Get your papers ready, price from real recent sales, and know your capital gains tax before you accept an offer.",
    lead: "Get the papers ready, price from recent registered sales, and work out your tax before you say yes to an offer.",
    sections: [
      { id: "price", title: "How do you set the right price?", nav: "Setting the price", blocks: [
        { p: "Asking prices on websites show what sellers hope for. Registered sales show what buyers paid. Look for sales of similar homes in your building or lane from the last six months, then adjust for floor, age, parking and condition." },
        { p: "Check the government value too, called circle rate, ready reckoner rate or guidance value. If you sell below it, tax and stamp duty may still be worked out on the higher government value. Our guide on [pricing your home right](/blog/selling/pricing-your-home-right) goes step by step." },
      ] },
      { id: "papers", title: "Which papers does a seller need?", nav: "Papers to keep ready", blocks: [
        { ul: ["Your registered sale deed and the older deeds behind it.", "Latest property tax, electricity and water bills, all paid.", "Society share certificate and no-dues letter for a flat.", "Approved plan and occupancy certificate.", "PAN of every owner, and consent of every co-owner. One missing signature can stop the sale.", "If you have a home loan, a letter from the bank with the balance and the list of papers it holds."] },
        { p: "Selling with a loan is common. The buyer or the buyer's bank usually pays your bank first, your bank releases the papers, and the rest comes to you. Write this order into the agreement." },
      ] },
      { id: "steps", title: "What are the steps from listing to handover?", nav: "The steps", blocks: [
        { ol: ["**List with honest details.** Give carpet area, floor, facing, age and clear daylight photos. You can [post your property free](/post-property).", "**Screen the calls.** Ask how the buyer will pay and whether a loan is approved before you plan visits.", "**Agree in writing.** Note the price, token amount, payment dates and what happens if either side backs out.", "**Take money through the bank.** The law bars taking ₹20,000 or more in cash as an advance or payment for property.", "**Register the sale deed** only after the full amount, or the bank's payment, has reached you.", "**Hand over** keys, papers and meter readings, and get a signed receipt."] },
      ] },
      { id: "tax", title: "How much tax will you pay on the sale?", nav: "Capital gains tax", blocks: [
        { p: "Tax is on your profit and not on the full sale price. Profit is the sale price less selling costs, what you paid for the home and what you spent on improvements." },
        { table: { head: ["How long you owned it", "Type of gain", "Tax"], rows: [["24 months or less", "Short term", "Added to your income and taxed at your slab"], ["More than 24 months", "Long term", "12.5% without indexation"], ["More than 24 months, bought before 23 July 2024", "Long term", "12.5%, or 20% with indexation if lower, for resident individuals and HUFs"]], note: "Surcharge and cess are extra. Rental income and business property have other rules." } },
        { p: "**A made-up example:** you bought for ₹40 lakh in August 2024 and sell for ₹55 lakh in 2027, with ₹1 lakh of selling costs. The gain is ₹14 lakh, and tax at 12.5% is ₹1.75 lakh before cess." },
      ] },
      { id: "save", title: "How can you legally save this tax?", nav: "Saving tax", blocks: [
        { p: "If you sell a home after more than 24 months and put the gain into **one other home in India**, section 82 of the Income-tax Act 2025 can exempt it. Buy the new home within one year before or two years after the sale, or build it within three years. The amount counted is capped at ₹10 crore." },
        { tip: "If you will not spend the gain before your tax return is due, it has to go into a Capital Gains Account at a bank to keep the exemption. Speak to a chartered accountant before you sign, not after." },
      ] },
    ],
    faqs: [
      { q: "How much is capital gains tax on property in India?", a: "For property owned for more than 24 months it is generally 12.5% of the gain without indexation, plus surcharge and cess. For 24 months or less, the gain is taxed at your income slab." },
      { q: "Can I sell a flat that has a home loan?", a: "Yes. The loan is closed from the sale money, and your bank then releases the papers. Put the order of payments in the agreement." },
      { q: "Why did my buyer keep back 1%?", a: "That is TDS. On a sale of ₹50 lakh or more the buyer deposits 1% against your PAN, and you get credit for it in your tax return. Ask for the TDS certificate." },
      { q: "Can I take part of the price in cash?", a: "No. Taking ₹20,000 or more in cash for property breaks income tax law and can bring a penalty as large as the amount taken." },
    ],
    sources: [SEC82, TDS_BUY],
    related: [["Pricing your home right", "A method you can use this evening.", "/blog/selling/pricing-your-home-right"], ["ROI calculator", "Work out what you really made.", "/calculators/roi"]],
  },
  {
    slug: "renting", title: "Renting Guide",
    metaTitle: "Renting a House in India: Agreement, Deposit and Rights",
    metaDescription: "Renting a flat or house in India: move-in costs, what to write in a rent agreement, 11-month and registered agreements, deposits, TDS on rent and scams.",
    description: "Know the full move-in cost, get every promise into the agreement, and take photos on the first day.",
    lead: "Know the full move-in cost, get every promise into the agreement, and take photos on the day you get the keys.",
    sections: [
      { id: "cost", title: "How much money do you need to move in?", nav: "Move-in cost", blocks: [
        { p: "The first month costs much more than the rent. Count the deposit, first month's rent, brokerage if an agent helped, society move-in fee, police verification where needed and the movers. Add yours up in the [rent cost calculator](/calculators/rent-cost)." },
        { p: "Ask what the rent includes. Maintenance, parking, water and piped gas are often separate." },
      ] },
      { id: "agreement", title: "What should a rent agreement say?", nav: "The agreement", blocks: [
        { ul: ["Names and ID details of both sides, and the full address.", "Rent, the date it is due, and how much it can go up on renewal.", "Deposit amount, what can be cut from it, and how many days the owner has to return it.", "Notice period for both sides, and any lock-in months.", "Who pays for maintenance, painting and large repairs.", "A list of fittings with their condition.", "Rules on pets, guests and sub-letting."] },
        { tip: "A spoken promise is hard to prove. If the owner says the geyser will be replaced, add one line that says so with a date." },
      ] },
      { id: "eleven", title: "Why are rent agreements for 11 months?", nav: "11 months or longer", blocks: [
        { p: "Under the Registration Act, a lease for more than one year must be registered. Many owners choose 11 months to avoid that work and cost. An unregistered agreement is weaker proof in a dispute, so registration helps both sides." },
        { p: "**Maharashtra is different.** A leave and licence agreement there has to be in writing and registered whatever its length, and it is the owner's duty to do it. Other states have their own rules, so check yours." },
      ] },
      { id: "deposit", title: "How much deposit can an owner ask for?", nav: "Deposit", blocks: [
        { p: "There is no single national limit. The central government's Model Tenancy Act suggests at most **two months' rent** for a home and six months' for other premises, but it applies only where a state has passed its own law on those lines. Elsewhere it is what you both agree, so bargain before you sign." },
        { p: "To get it back, take dated photos on the first and last day, keep bills, and settle the cuts in writing during a joint visit. Our guide on [negotiating rent](/blog/renting/how-to-negotiate-rent) also helps with the deposit." },
      ] },
      { id: "tax", title: "Does a tenant have to deduct tax?", nav: "TDS on rent", blocks: [
        { p: "If you pay more than **₹50,000 a month** to an owner who lives in India, you have to deduct 2% TDS and deposit it with Form 141, even if you are a salaried person. For an NRI owner the rules are stricter and apply at any rent, so ask a chartered accountant." },
        { p: "Claiming house rent allowance? Keep rent receipts, the agreement and bank proof. HRA relief is available under the old tax regime only." },
      ] },
      { id: "scams", title: "How do you spot a rental scam?", nav: "Scams", blocks: [
        { ul: ["The rent is far below similar homes in the area.", "The owner is posted elsewhere, often said to be in the army, and cannot show the flat.", "You are asked to pay for a gate pass, a token or a visit.", "You are sent a QR code to receive money. Scanning a code only ever sends money."] },
        { p: "Never pay before you have been inside and met the owner. If you have already paid a fraudster, call **1930** at once and report it on [cybercrime.gov.in](https://cybercrime.gov.in/). Read the full [safety guide](/safety-guide)." },
      ] },
    ],
    faqs: [
      { q: "Is an 11-month rent agreement legal?", a: "Yes. A lease of more than one year must be registered, so many people sign for 11 months. In Maharashtra, a leave and licence agreement must be registered even for 11 months." },
      { q: "What is the limit on a rent deposit in India?", a: "There is no single national limit. The Model Tenancy Act suggests two months' rent for homes, but it applies only in states that have adopted it." },
      { q: "Do I have to deduct TDS on rent?", a: "Yes, if you pay more than ₹50,000 a month to a resident owner. The rate is 2% and it is deposited with Form 141." },
      { q: "Can the owner raise the rent in the middle of the agreement?", a: "Only if the agreement allows it. Otherwise the rent stays the same until the agreement ends." },
    ],
    sources: [MTA, TDS_RENT, ["National Cyber Crime Reporting Portal", "https://cybercrime.gov.in/"]],
    related: [["How to negotiate rent", "Words and timing that work.", "/blog/renting/how-to-negotiate-rent"], ["Rent or buy?", "Compare both over the years you will stay.", "/calculators/rent-vs-buy"]],
  },
  {
    slug: "investing", title: "Investing Guide",
    metaTitle: "Property Investment in India: Yield, Risks and Tax",
    metaDescription: "Property investment in India with honest numbers: rental yield worked out step by step, flats, plots, shops and REITs compared, tax on rent and main risks.",
    description: "Work out the yearly return after every cost, compare it with your loan rate, and keep money aside for empty months.",
    lead: "Work out the yearly return after every cost, then compare it with your loan rate. Rent alone rarely pays the EMI.",
    sections: [
      { id: "yield", title: "How do you work out rental yield?", nav: "Rental yield", blocks: [
        { p: "**Gross yield** is a year's rent divided by the price. **Net yield** takes away costs and empty months, and divides by everything you spent to buy. Net yield is the one that matters." },
        { table: { head: ["Example: flat of ₹60 lakh", "Amount"], rows: [["Price with 7% stamp duty and other charges", "₹64.2 lakh"], ["Rent of ₹18,000 for 11 months", "₹1,98,000"], ["Maintenance, repairs and property tax", "₹40,000"], ["Left in a year", "₹1,58,000"], ["Net yield", "**2.5%**"]], note: "A made-up example to show the method. It is not a forecast for any city." } },
        { p: "With a home loan costing more than 7%, this flat needs money from your pocket every month. Your return then depends on the price going up, which nobody can promise. Try your own numbers in the [rental yield calculator](/calculators/rental-yield)." },
      ] },
      { id: "types", title: "Flat, plot, shop or REIT?", nav: "Types compared", blocks: [
        { table: { head: ["Type", "Good for", "Watch out for"], rows: [["Flat", "Steady tenants and easy loans", "Low yield, and the building ages"], ["Plot", "Long holding, or building later", "No rent, encroachment, and unclear title"], ["Shop or office", "Often higher rent than a home", "Long empty periods and bigger deposits of your own money"], ["REIT", "Small amounts and easy selling on the stock exchange", "The price moves with the market"]] } },
        { p: "SEBI rules make a REIT keep at least 80% of its assets in finished, rent-earning property and pay out at least 90% of its distributable cash. Read [REITs or direct property](/blog/investment/reits-vs-direct-property) for the details." },
      ] },
      { id: "check", title: "What should you check before investing?", nav: "Checks before buying", blocks: [
        { ol: ["**Rent today.** Ask two local agents what a similar flat was let for last month, not what it is listed at.", "**Empty homes nearby.** Count dark windows at 8 pm. Many empty flats mean weak rent.", "**What is planned.** A metro line on a poster is not a metro line. Look for the approval and the date.", "**RERA record.** For a new project, see its progress and complaints on the state RERA site.", "**Title.** Use a lawyer, above all for plots and farm land. Many states limit who can buy farm land.", "**Your exit.** Ask how long similar homes took to sell."] },
        { tip: "Be careful with assured returns. If a builder promises 12% a year, ask where the money comes from and what happens if they stop paying." },
      ] },
      { id: "tax", title: "How is rental income taxed?", nav: "Tax", blocks: [
        { ul: ["Rent is added to your income and taxed at your slab.", "You can take off the municipal tax you paid, and then a flat **30%** for repairs and other costs, whatever you really spent.", "Interest on a loan for a let-out home can also be deducted. How far a loss can be used depends on the tax regime you choose.", "Profit when you sell after more than 24 months is generally taxed at 12.5% without indexation. See the [selling guide](/advisor/selling)."] },
      ] },
      { id: "risk", title: "What can go wrong?", nav: "Risks", blocks: [
        { p: "Property is slow to sell, sits in one place and takes a lot of your money at once. Late possession, a bad tenant or a title dispute can remove years of return. Keep at least six months of EMIs in the bank, and do not put money you may need soon into a flat." },
      ] },
    ],
    faqs: [
      { q: "What is a good rental yield in India?", a: "Homes in large Indian cities often give only a low single-digit yield. Compare the net yield with your loan rate and with a bank deposit, not with someone else's flat." },
      { q: "Is a plot a better investment than a flat?", a: "It depends on your need. A flat can earn rent and is easier to finance. A plot earns nothing while you hold it, and title and encroachment need more care." },
      { q: "How is rent taxed in India?", a: "It is added to your income after you take off municipal tax and a flat 30% deduction, plus loan interest where allowed." },
      { q: "Can I invest in property with a small amount?", a: "Yes, through listed REITs, which you can buy like shares. Their price can fall as well as rise." },
    ],
    sources: [["SEBI: the regulator for REITs", "https://www.sebi.gov.in/"], RERA_ACT, SEC82],
    related: [["REITs or direct property", "Costs, tax and effort side by side.", "/blog/investment/reits-vs-direct-property"], ["ROI calculator", "Count every cost, not just two prices.", "/calculators/roi"]],
  },
];

export const getAdvisorBySlug = (slug) => advisorTopics.find((t) => t.slug === slug);
