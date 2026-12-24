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
  "total-cost": { before: "The price is not the full bill.", highlight: "See the real total.", points: ["Stamp duty for your city", "Registration and GST", "Your own money needed"], purpose: "buy", blog: ["buying", "home-loans"],
    how: ["Enter the price written in the agreement.", "Choose the state and who the buyer is. Some states charge women less.", "Say if the home is ready or under construction. GST depends on this.", "Add brokerage and interiors if you will pay for them."], formula: "Total = price + stamp duty and local duty + registration + GST + brokerage + interiors. Your own money = total − the largest loan the RBI limit allows." },
  "loan-eligibility": { before: "How much home loan", highlight: "can your salary get?", points: ["Your current EMIs counted", "Pick a bank rate", "See the EMI you can carry"], purpose: "buy", blog: ["home-loans", "home-loan-finance"],
    how: ["Enter your take-home pay, not the CTC in your offer letter.", "Add every EMI you pay today, such as a car or phone loan.", "Set the interest rate your bank has quoted.", "Move the years and see how the loan amount changes."], formula: "EMI you can carry = income × share for EMIs − current EMIs. Loan = EMI × ((1 + r)ⁿ − 1) ÷ (r × (1 + r)ⁿ), where r is the monthly rate and n the months." },
  "rent-vs-buy": { before: "Rent or buy?", highlight: "Let your numbers decide.", points: ["EMI against rent", "Price growth you choose", "Savings invested instead"], purpose: "all", blog: ["renting", "buying"],
    how: ["Enter the price of a home and the rent of a similar one nearby.", "Enter the down payment you would make.", "Choose how many years you will stay.", "Try a low and a high price growth. If the answer changes, the choice is close."], formula: "Buying = home value later − loan left. Renting = down payment, buying costs and monthly savings, all invested. The bigger amount wins." },
  sip: { before: "Save every month.", highlight: "Grow your down payment.", points: ["Yearly increase in your SIP", "Value in today's money", "Compare put in and growth"], purpose: "buy", blog: ["buying", "home-loans"],
    how: ["Enter the amount you can invest each month.", "Set a return you think is realistic. Returns are not guaranteed and can be negative.", "Add a yearly increase if your income will grow.", "Look at the value in today's money, because prices rise too."], formula: "Each instalment grows at the monthly rate until the end: value = previous value × (1 + r) + new instalment × (1 + r)." },
  "stamp-duty": { before: "Know the government charges", highlight: "before you register.", points: ["Every state and union territory", "Man, woman or joint buyer", "Registration fee included"], purpose: "buy", blog: ["buying", "rera"],
    how: ["Enter the agreement value or the government rate value, whichever is higher.", "Choose the city or state where the property is.", "Choose man, woman or joint buyer.", "Check the note under the list. It tells you where the rate has a condition."], formula: "Stamp duty = value × state rate, plus any cess or local duty. Registration = value × fee, up to the state's limit if it has one." },
  "rental-yield": { before: "Is the rent worth", highlight: "the price you pay?", points: ["Empty months counted", "Repairs and tax counted", "Buying charges counted"], purpose: "buy", blog: ["buying", "renting"],
    how: ["Enter the property price and the charges you pay to buy it.", "Enter the monthly rent you expect. Check live rentals in the same area.", "Add the months it may stay empty and the yearly costs you pay as owner.", "Compare the net yield, not the gross one, between two properties."], formula: "Gross yield = yearly rent ÷ price. Net yield = (rent received − yearly costs) ÷ (price + buying charges)." },
  "home-buying-budget": { before: "Find the home price", highlight: "you can truly afford.", points: ["Salary and current EMIs", "Your own savings", "Stamp duty kept aside"], purpose: "buy", blog: ["buying", "home-loans"],
    how: ["Enter your take-home income and the EMIs you already pay.", "Choose how much of your income can go to EMIs. Many banks look at about 40 to 50 percent.", "Enter your own money. It pays the down payment and the buying charges.", "The budget shown fits both limits: your EMI and your savings."], formula: "The largest price where loan ≤ what your EMI supports, loan ≤ the RBI limit for that price, and your savings cover the rest plus buying charges." },
  "area-converter": { before: "Sq.ft, guntha, bigha:", highlight: "all in one place.", points: ["Bigha for your own state", "Acre, hectare, cent, kanal", "All units at once"], purpose: "all", blog: ["buying"],
    how: ["Type the area and choose its unit.", "For bigha, biswa and kattha choose the state, because their size differs.", "Read all other units together.", "On old papers, ask the local revenue office which bigha is meant."], formula: "Everything is converted through square feet: 1 sq.m = 10.7639, 1 guntha = 1,089, 1 acre = 43,560 and 1 hectare = 1,07,639 sq.ft." },
  roi: { before: "What did your property", highlight: "really earn?", points: ["Rent and costs counted", "Buying and selling charges", "Return per year"], purpose: "buy", blog: ["buying"],
    how: ["Enter what you paid, including stamp duty and registration.", "Enter the sale price, or today's value, and the cost of selling.", "Add the rent you kept each year after expenses.", "Compare the yearly return with a bank deposit or other investment."], formula: "Total return = (sale value − selling cost + rent kept − total cost) ÷ total cost. The yearly return is the rate that makes all yearly cash flows add up to zero (IRR)." },
};
