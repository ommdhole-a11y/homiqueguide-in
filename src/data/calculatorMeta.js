import { ArrowLeftRight, BadgeIndianRupee, Coins, FileText, KeyRound, Landmark, LineChart, ReceiptText, Ruler, Scale, TrendingUp, Wallet } from "lucide-react";

// Icon, group and hero text for every calculator.
export const CALC_ICON = {
  "home-loan-emi": Landmark, "total-cost": ReceiptText, "loan-eligibility": BadgeIndianRupee, "rent-vs-buy": Scale, sip: TrendingUp, "stamp-duty": FileText,
  "rental-yield": LineChart, "rent-cost": KeyRound, "home-buying-budget": Wallet, "area-converter": Ruler, roi: Coins,
};
export const CALC_FALLBACK = ArrowLeftRight;

export const CALC_GROUPS = [
  { title: "Buying a home", text: "What you can afford and what it will really cost.", tone: "from-violet-500 to-indigo-600", soft: "bg-violet-50", slugs: ["home-loan-emi", "home-buying-budget", "loan-eligibility", "total-cost", "stamp-duty"] },
  { title: "Renting", text: "Move-in money, monthly cost and the rent or buy question.", tone: "from-emerald-500 to-teal-600", soft: "bg-emerald-50", slugs: ["rent-cost", "rent-vs-buy"] },
  { title: "Investing", text: "What a property or a monthly investment may earn.", tone: "from-amber-500 to-orange-600", soft: "bg-amber-50", slugs: ["rental-yield", "roi", "sip"] },
  { title: "Land and area", text: "Change sq.ft into guntha, bigha, acre and more.", tone: "from-sky-500 to-blue-600", soft: "bg-sky-50", slugs: ["area-converter"] },
];
// Card look and words: key = short name on the hero, ask = the question it answers.
export const CALC_CARD = {
  "home-loan-emi": {
    "key": "EMI",
    "ask": "What will my monthly EMI be?",
    "tone": "from-violet-500 to-indigo-700",
    "need": "home price, rate, years",
    "get": "EMI, total interest, cash needed first"
  },
  "home-buying-budget": {
    "key": "Budget",
    "ask": "How costly a home can I afford?",
    "tone": "from-fuchsia-500 to-purple-700",
    "need": "income, EMIs, savings",
    "get": "home price, loan and down payment"
  },
  "loan-eligibility": {
    "key": "Loan",
    "ask": "How much home loan can I get?",
    "tone": "from-blue-500 to-indigo-700",
    "need": "take-home pay, current EMIs",
    "get": "EMI you can carry, possible loan"
  },
  "total-cost": {
    "key": "Full cost",
    "ask": "What will I really pay in all?",
    "tone": "from-rose-500 to-pink-700",
    "need": "price, state, ready or not",
    "get": "duty, GST, fees and own money"
  },
  "stamp-duty": {
    "key": "Duty",
    "ask": "How much is stamp duty in my state?",
    "tone": "from-indigo-500 to-blue-800",
    "need": "property value, state, buyer",
    "get": "stamp duty and registration"
  },
  "rent-cost": {
    "key": "Rent",
    "ask": "How much money do I need to move in?",
    "tone": "from-emerald-500 to-teal-700",
    "need": "rent, deposit, maintenance",
    "get": "move-in money, cost of your stay"
  },
  "rent-vs-buy": {
    "key": "Rent/Buy",
    "ask": "Should I rent or buy?",
    "tone": "from-teal-500 to-cyan-700",
    "need": "price, rent, years you will stay",
    "get": "which one leaves you richer"
  },
  "rental-yield": {
    "key": "Yield",
    "ask": "Is the rent worth the price?",
    "tone": "from-amber-500 to-orange-700",
    "need": "price, rent, yearly costs",
    "get": "gross yield and net yield"
  },
  "roi": {
    "key": "Return",
    "ask": "What did my property really earn?",
    "tone": "from-orange-500 to-red-700",
    "need": "buy price, sale price, rent",
    "get": "total return and return per year"
  },
  "sip": {
    "key": "SIP",
    "ask": "Can I save my down payment?",
    "tone": "from-lime-600 to-emerald-700",
    "need": "monthly amount, return, years",
    "get": "value then and in today's money"
  },
  "area-converter": {
    "key": "Area",
    "ask": "How big is one bigha in sq.ft?",
    "tone": "from-sky-500 to-blue-700",
    "need": "area and its unit",
    "get": "the size in 12 units"
  }
};

export const calcTone = (slug) => CALC_GROUPS.find((g) => g.slugs.includes(slug)) || CALC_GROUPS[0];

export const CALC_HERO = {
  "total-cost": { tag: "Price + all charges in one bill", line: "Know the full cost of buying a house in India",
    lead: "Add stamp duty, registration, GST, brokerage and interiors to the price of a home. See the final bill and how much of it must come from your own savings.", chips: ["Instant results", "100% free", "Stamp duty for every state"], purpose: "buy", blog: ["buying", "home-loans"],
    how: ["Enter the price written in the agreement.", "Choose the state and who the buyer is. Some states charge women less.", "Say if the home is ready or under construction. GST depends on this.", "Add brokerage and interiors if you will pay for them."], formula: "Total = price + stamp duty and local duty + registration + GST + brokerage + interiors. Your own money = total − the largest loan the RBI limit allows." },
  "loan-eligibility": { tag: "Loan amount by salary", line: "Check how much home loan you can get on your salary",
    lead: "Enter your take-home pay and the EMIs you already pay. See the EMI you can carry and the home loan amount a bank may offer you.", chips: ["Instant results", "No credit check", "Counts your current EMIs"], purpose: "buy", blog: ["home-loans", "home-loan-finance"],
    how: ["Enter your take-home pay, not the CTC in your offer letter.", "Add every EMI you pay today, such as a car or phone loan.", "Set the interest rate your bank has quoted.", "Move the years and see how the loan amount changes."], formula: "EMI you can carry = income × share for EMIs − current EMIs. Loan = EMI × ((1 + r)ⁿ − 1) ÷ (r × (1 + r)ⁿ), where r is the monthly rate and n the months." },
  "rent-vs-buy": { tag: "EMI and rent side by side", line: "Find out if it is better to rent or buy a house in India",
    lead: "Compare the EMI, rent, home price growth and the return on your savings. See which choice leaves you with more money after the years you plan to stay.", chips: ["Instant results", "100% free", "Uses your own numbers"], purpose: "all", blog: ["renting", "buying"],
    how: ["Enter the price of a home and the rent of a similar one nearby.", "Enter the down payment you would make.", "Choose how many years you will stay.", "Try a low and a high price growth. If the answer changes, the choice is close."], formula: "Buying = home value later − loan left. Renting = down payment, buying costs and monthly savings, all invested. The bigger amount wins." },
  sip: { tag: "With step-up and inflation", line: "Plan your home down payment with a monthly SIP",
    lead: "See what a monthly investment may grow to, with a yearly increase, and what that money will be worth in today's prices.", chips: ["Instant results", "100% free", "Shows today's value"], purpose: "buy", blog: ["buying", "home-loans"],
    how: ["Enter the amount you can invest each month.", "Set a return you think is realistic. Returns are not guaranteed and can be negative.", "Add a yearly increase if your income will grow.", "Look at the value in today's money, because prices rise too."], formula: "Each instalment grows at the monthly rate until the end: value = previous value × (1 + r) + new instalment × (1 + r)." },
  "stamp-duty": { tag: "All states and union territories", line: "Stamp duty and registration charges in every Indian state",
    lead: "Choose your state or city and the buyer. See the stamp duty, local charges and registration fee you will pay when the property is put in your name.", chips: ["Instant results", "100% free", "Rates for women and joint buyers"], purpose: "buy", blog: ["buying", "rera"],
    how: ["Enter the agreement value or the government rate value, whichever is higher.", "Choose the city or state where the property is.", "Choose man, woman or joint buyer.", "Check the note under the list. It tells you where the rate has a condition."], formula: "Stamp duty = value × state rate, plus any cess or local duty. Registration = value × fee, up to the state's limit if it has one." },
  "rental-yield": { tag: "Gross and net yield", line: "Check the rental return on a flat or house in India",
    lead: "See what the rent really earns on the price of a property, after empty months, repairs, property tax and buying charges.", chips: ["Instant results", "100% free", "Counts empty months"], purpose: "buy", blog: ["buying", "renting"],
    how: ["Enter the property price and the charges you pay to buy it.", "Enter the monthly rent you expect. Check live rentals in the same area.", "Add the months it may stay empty and the yearly costs you pay as owner.", "Compare the net yield, not the gross one, between two properties."], formula: "Gross yield = yearly rent ÷ price. Net yield = (rent received − yearly costs) ÷ (price + buying charges)." },
  "home-buying-budget": { tag: "Income + savings in one check", line: "Find out how much house you can afford in India",
    lead: "Enter your monthly income, current EMIs and savings. See the home price, loan and down payment that fit you, with stamp duty kept aside.", chips: ["Instant results", "100% free", "Uses RBI loan limits"], purpose: "buy", blog: ["buying", "home-loans"],
    how: ["Enter your take-home income and the EMIs you already pay.", "Choose how much of your income can go to EMIs. Many banks look at about 40 to 50 percent.", "Enter your own money. It pays the down payment and the buying charges.", "The budget shown fits both limits: your EMI and your savings."], formula: "The largest price where loan ≤ what your EMI supports, loan ≤ the RBI limit for that price, and your savings cover the rest plus buying charges." },
  "area-converter": { name: "Land Area Converter", tag: "12 land units together", line: "Convert sq.ft, gaj, guntha, bigha, cent, acre and hectare",
    lead: "Type any land or flat area once and read it in every common Indian unit. Choose your state to get the right size of bigha.", chips: ["Instant results", "100% free", "Bigha for your state"], purpose: "all", blog: ["buying"],
    how: ["Type the area and choose its unit.", "For bigha, biswa and kattha choose the state, because their size differs.", "Read all other units together.", "On old papers, ask the local revenue office which bigha is meant."], formula: "Everything is converted through square feet: 1 sq.m = 10.7639, 1 guntha = 1,089, 1 acre = 43,560 and 1 hectare = 1,07,639 sq.ft." },
  roi: { name: "Property ROI Calculator", tag: "Profit and return per year", line: "Work out the real return on your property investment",
    lead: "Enter what you paid, the sale price and the rent you kept. See your total profit and the return per year, after buying and selling costs.", chips: ["Instant results", "100% free", "Counts rent and charges"], purpose: "buy", blog: ["buying"],
    how: ["Enter what you paid, including stamp duty and registration.", "Enter the sale price, or today's value, and the cost of selling.", "Add the rent you kept each year after expenses.", "Compare the yearly return with a bank deposit or other investment."], formula: "Total return = (sale value − selling cost + rent kept − total cost) ÷ total cost. The yearly return is the rate that makes all yearly cash flows add up to zero (IRR)." },
};
