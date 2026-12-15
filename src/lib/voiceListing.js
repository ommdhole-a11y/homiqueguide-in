// Voice property listing: the questions, which ones apply, and a parser that
// reads spoken Hindi, English or Hinglish answers ("2 BHK", "45 लाख",
// "पुणे", "हाँ"). Runs fully in the browser: no paid AI service, nothing is
// sent anywhere except the final draft to the HomiqueGuide API.

// ---------------------------------------------------------------- normalising

const DEV_DIGITS = { "०": 0, "१": 1, "२": 2, "३": 3, "४": 4, "५": 5, "६": 6, "७": 7, "८": 8, "९": 9 };

const NUMBER_WORDS = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fifty: 50,
  ek: 1, do: 2, teen: 3, tin: 3, char: 4, chaar: 4, paanch: 5, panch: 5, chhe: 6, che: 6, saat: 7, sat: 7, aath: 8, nau: 9, das: 10,
  "एक": 1, "दो": 2, "तीन": 3, "चार": 4, "पांच": 5, "पाँच": 5, "छह": 6, "छः": 6, "सात": 7, "आठ": 8, "नौ": 9, "दस": 10,
  "ग्यारह": 11, "बारह": 12, "पंद्रह": 15, "बीस": 20, "पच्चीस": 25, "तीस": 30, "चालीस": 40, "पचास": 50, "साठ": 60, "सत्तर": 70, "अस्सी": 80, "नब्बे": 90,
  "तेरह": 13, "चौदह": 14, "सोलह": 16, "सत्रह": 17, "अठारह": 18, "उन्नीस": 19, "इक्कीस": 21, "बाईस": 22, "तेईस": 23, "चौबीस": 24, "पैंतीस": 35, "पैंतालीस": 45, "पचपन": 55, "पैंसठ": 65, "पचहत्तर": 75, "पचासी": 85, "पंचानवे": 95,
  // ordinals: "तीसरी मंज़िल"
  "पहली": 1, "पहला": 1, "दूसरी": 2, "दूसरा": 2, "तीसरी": 3, "तीसरा": 3, "चौथी": 4, "चौथा": 4, "पाँचवीं": 5, "पांचवीं": 5, "पाँचवा": 5, "छठी": 6, "छठा": 6, "सातवीं": 7, "आठवीं": 8, "नौवीं": 9, "दसवीं": 10,
  pehli: 1, pahli: 1, doosri: 2, dusri: 2, teesri: 3, tisri: 3, chauthi: 4, first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10,
  thirteen: 13, fourteen: 14, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
  "डेढ़": 1.5, dedh: 1.5, "ढाई": 2.5, dhai: 2.5, "आधा": 0.5,
};

export function normalize(text) {
  let t = String(text || "").toLowerCase().trim();
  t = t.replace(/[०-९]/g, (d) => DEV_DIGITS[d]);
  t = t.replace(/(\d),(\d)/g, "$1$2"); // 45,000 -> 45000
  return t.replace(/[।?!]/g, " ").replace(/\s+/g, " ");
}

const has = (t, words) => words.some((w) => (/^[a-z ]+$/.test(w) ? new RegExp(`(^|[^a-z])${w}($|[^a-z])`).test(t) : t.includes(w)));

// Whole words only, so "एक" does not match inside "एकड़".
function wordNumber(t) {
  const words = t.split(/[\s,.]+/);
  for (const w of words) if (w in NUMBER_WORDS) return NUMBER_WORDS[w];
  return null;
}

const HUNDRED = /^(sau|सौ|hundred)$/;
const THOUSAND = /^(hazar|hazaar|हजार|हज़ार|thousand)$/;
function wordsToNumber(t) {
  let total = 0;
  let cur = 0;
  let found = false;
  for (const w of t.split(/[\s,.]+/)) {
    const n = /^\d+(\.\d+)?$/.test(w) ? Number(w) : NUMBER_WORDS[w];
    if (n != null) {
      cur += n;
      found = true;
    } else if (HUNDRED.test(w)) {
      cur = (cur || 1) * 100;
      found = true;
    } else if (THOUSAND.test(w)) {
      total += (cur || 1) * 1000;
      cur = 0;
      found = true;
    }
  }
  return found ? total + cur : null;
}

// First plain number in the answer (digits or a number word).
export function parseNumber(text) {
  const t = normalize(text);
  if (/(^|\s)(sau|सौ|hundred|hazar|hazaar|हजार|हज़ार|thousand)(\s|$)/.test(t)) return wordsToNumber(t);
  const m = t.match(/\d+(\.\d+)?/);
  if (m) return Number(m[0]);
  return wordNumber(t);
}

// "45 lakh", "1.5 करोड़", "25 हजार", "25000", "डेढ़ करोड़" -> rupees
export function parseMoney(text) {
  const t = normalize(text);
  const units = [
    [/(\d+(?:\.\d+)?)\s*(crore|cr|करोड़|करोड)/, 1e7],
    [/(\d+(?:\.\d+)?)\s*(lakh|lac|lakhs|लाख)/, 1e5],
    [/(\d+(?:\.\d+)?)\s*(hazar|hazaar|thousand|k|हजार|हज़ार)/, 1e3],
  ];
  let total = 0;
  for (const [re, mul] of units) {
    const m = t.match(re);
    if (m) total += Number(m[1]) * mul;
  }
  if (total) return Math.round(total);
  // Word number with a unit: "डेढ़ करोड़", "पचास लाख"
  const n = wordNumber(t);
  if (n != null) {
    if (/crore|करोड़|करोड/.test(t)) return Math.round(n * 1e7);
    if (/lakh|lac|लाख/.test(t)) return Math.round(n * 1e5);
    if (/hazar|thousand|हजार|हज़ार/.test(t)) return Math.round(n * 1e3);
  }
  const plain = t.match(/\d{3,}/);
  return plain ? Number(plain[0]) : null;
}

// "1200 sq ft", "100 गज", "2 acre" -> { value, unit }
export function parseArea(text) {
  const t = normalize(text);
  const n = parseNumber(t);
  if (!n) return null;
  let unit = "sqft";
  if (/(sq\.? ?m|square met|स्क्वायर मीटर|वर्ग मीटर)/.test(t)) unit = "sqm";
  else if (/(gaj|gaz|yard|गज)/.test(t)) unit = "sqyd";
  else if (/(acre|एकड़|एकड)/.test(t)) unit = "acre";
  return { value: n, unit };
}

const MONTHS = [["jan", "जनवरी"], ["feb", "फरवरी"], ["mar", "मार्च"], ["apr", "अप्रैल"], ["may", "मई"], ["jun", "जून"], ["jul", "जुलाई"], ["aug", "अगस्त"], ["sep", "सितंबर"], ["oct", "अक्टूबर"], ["nov", "नवंबर"], ["dec", "दिसंबर"]];
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// "अभी", "अगले महीने", "15 जनवरी", "March" -> YYYY-MM-DD (never in the past)
export function parseDate(text, today = new Date()) {
  const t = normalize(text);
  const base = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (/(abhi|turant|immediately|right now|now|ready|अभी|तुरंत|फौरन|आज)/.test(t)) return ymd(base);
  if (/(next month|agle mahine|अगले महीने)/.test(t)) return ymd(new Date(base.getFullYear(), base.getMonth() + 1, 1));
  if (/(next week|agle hafte|अगले हफ्ते|अगले सप्ताह)/.test(t)) return ymd(new Date(base.getFullYear(), base.getMonth(), base.getDate() + 7));
  const mi = MONTHS.findIndex(([en, hi]) => t.includes(en) || t.includes(hi));
  if (mi < 0) return null;
  const day = Math.min(31, Math.max(1, parseNumber(t.replace(/20\d\d/, "")) || 1));
  let d = new Date(base.getFullYear(), mi, day);
  if (d < base) d = new Date(base.getFullYear() + 1, mi, day);
  return ymd(d);
}

// "मार्च 2027", "dec 2026", "अगले साल जून" -> "YYYY-MM" (never in the past)
export function parseMonthYear(text, today = new Date()) {
  const t = normalize(text);
  const mi = MONTHS.findIndex(([en, hi]) => t.includes(en) || t.includes(hi));
  if (mi < 0) return null;
  const y = t.match(/20\d\d/);
  let year = y ? Number(y[0]) : /(next year|agle saal|अगले साल)/.test(t) ? today.getFullYear() + 1 : today.getFullYear();
  if (!y && !/(next year|agle saal|अगले साल)/.test(t) && mi < today.getMonth()) year++;
  if (year < today.getFullYear() || year > today.getFullYear() + 15) return null;
  return `${year}-${String(mi + 1).padStart(2, "0")}`;
}

// "एक कवर्ड और एक ओपन", "2 covered", "नहीं है" -> counts. A number without
// covered/open is not guessed.
export function parseParking(text) {
  const n = normalize(text);
  if (has(n, ["no parking", "koi nahi", "nahi hai", "none", "कोई नहीं", "नहीं है", "पार्किंग नहीं"]) || /^(no|nahi|नहीं)$/.test(n.trim())) return { coveredParking: 0, openParking: 0 };
  const near = (words) => {
    for (const w of words) {
      const i = n.indexOf(w);
      if (i < 0) continue;
      const before = n.slice(Math.max(0, i - 14), i);
      const v = parseNumber(before.split(/[,और]| and /).pop() || "");
      return v != null && v <= 20 ? Math.round(v) : 1;
    }
    return null;
  };
  const covered = near(["covered", "basement", "stilt", "garage", "कवर्ड", "कवर", "बेसमेंट", "स्टिल्ट", "गैराज"]);
  const open = near(["open", "ओपन", "खुली"]);
  if (covered == null && open == null) return null;
  return { coveredParking: covered ?? 0, openParking: open ?? 0 };
}

export function parseYesNo(text) {
  const t = normalize(text);
  if (has(t, ["nahi", "nahin", "no", "nope", "galat", "wrong", "नहीं", "नही", "गलत"])) return false;
  if (has(t, ["haan", "han", "ha", "yes", "yeah", "ji", "sahi", "correct", "theek", "ok", "okay", "हाँ", "हां", "जी", "सही", "ठीक", "बिल्कुल"])) return true;
  return null;
}

const SKIP = ["skip", "chhodo", "chodo", "pata nahi", "nahi pata", "baad me", "later", "आगे", "छोड़", "पता नहीं", "बाद में", "नहीं पता"];
const BACK = ["back", "pichla", "piche", "previous", "वापस", "पिछला", "पीछे"];
export const isSkip = (text) => has(normalize(text), SKIP);
export const isBack = (text) => has(normalize(text), BACK);

// Devanagari -> rough Latin, for names spoken in Hindi ("बानेर" -> "Baner").
const V = { "अ": "a", "आ": "aa", "इ": "i", "ई": "ee", "उ": "u", "ऊ": "oo", "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au", "ऋ": "ri" };
const M = { "ा": "a", "ि": "i", "ी": "i", "ु": "u", "ू": "u", "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ृ": "ri", "ं": "n", "ँ": "n", "ः": "h", "ॉ": "o" };
const C = {
  "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "n", "च": "ch", "छ": "chh", "ज": "j", "झ": "jh", "ञ": "n", "ट": "t", "ठ": "th", "ड": "d", "ढ": "dh", "ण": "n",
  "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n", "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m", "य": "y", "र": "r", "ल": "l", "व": "v", "श": "sh", "ष": "sh",
  "स": "s", "ह": "h", "क़": "q", "ख़": "kh", "ग़": "g", "ज़": "z", "ड़": "d", "ढ़": "dh", "फ़": "f", "ळ": "l",
};
export function toLatin(text) {
  const s = String(text || "").normalize("NFC");
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const next = s[i + 1];
    if (C[ch]) {
      out += C[ch];
      if (next === "्") i++;
      else if (!(next in M) && next !== "़") {
        // inherent "a", dropped at the end of a word
        const end = !next || /[\s,.-]/.test(next);
        if (!end) out += "a";
      }
    } else if (V[ch]) out += V[ch];
    else if (M[ch]) out += M[ch];
    else if (ch === "़" || ch === "्") continue;
    else out += ch;
  }
  return out.replace(/\s+/g, " ").trim().replace(/\b\w/g, (c) => c.toUpperCase());
}

// Clean a spoken name (city, locality): Latin title case, extra words removed.
export function parseName(text) {
  let t = String(text || "").trim();
  // "हाँ", "नहीं", "umm" are answers, not place names
  t = t.replace(/^(haan|han|haa|hanji|yes|ji|जी|हाँ|हां|हा)[\s,.]+/i, "");
  if (parseYesNo(t) !== null && t.split(/\s+/).length <= 2) return null;
  if (isFiller(t)) return null;
  t = t.replace(/^(mera|meri|hamara|it is|it's|its|in|at|है|में|मेरा|मेरी)\s+/i, "");
  // Drop trailing filler words: "हिंजवडी में है" -> "हिंजवडी"
  let prev;
  do {
    prev = t;
    t = t.replace(/[\s,.]+(hai|he|me|mein|men|में|है|area|इलाका|एरिया|city|शहर|ka|का|ki|की)\.?$/i, "");
  } while (t !== prev);
  if (/[ऀ-ॿ]/.test(t)) t = toLatin(t);
  t = t.replace(/[^\p{L}\p{N}\s.,'-]/gu, "").replace(/\s+/g, " ").trim();
  return t ? t.replace(/\b\p{Ll}/gu, (c) => c.toUpperCase()).slice(0, 80) : null;
}

const CITY_ALIASES = {
  Mumbai: ["mumbai", "bombay", "मुंबई", "मुम्बई"], Pune: ["pune", "poona", "पुणे", "पूना"], "Delhi NCR": ["delhi", "दिल्ली", "ncr"],
  Bangalore: ["bangalore", "bengaluru", "बैंगलोर", "बेंगलुरु", "बंगलौर"], Hyderabad: ["hyderabad", "हैदराबाद"], Chennai: ["chennai", "madras", "चेन्नई"],
  Kolkata: ["kolkata", "calcutta", "कोलकाता"], Ahmedabad: ["ahmedabad", "अहमदाबाद"], Nagpur: ["nagpur", "नागपुर"], Nashik: ["nashik", "नासिक", "नाशिक"],
  Bhopal: ["bhopal", "भोपाल"], Indore: ["indore", "इंदौर"], Jaipur: ["jaipur", "जयपुर"], Lucknow: ["lucknow", "लखनऊ"], Surat: ["surat", "सूरत"],
  Noida: ["noida", "नोएडा"], Gurgaon: ["gurgaon", "gurugram", "गुड़गांव", "गुरुग्राम"], Thane: ["thane", "ठाणे"], "Navi Mumbai": ["navi mumbai", "नवी मुंबई"],
  Chandigarh: ["chandigarh", "चंडीगढ़"], Kochi: ["kochi", "cochin", "कोच्चि"], Coimbatore: ["coimbatore", "कोयंबटूर"], Vadodara: ["vadodara", "baroda", "वडोदरा", "बड़ौदा", "बडौदा"],
  Aurangabad: ["aurangabad", "sambhajinagar", "औरंगाबाद"], Patna: ["patna", "पटना"], Raipur: ["raipur", "रायपुर"], Goa: ["goa", "गोवा"],
};
export function parseCity(text) {
  const t = normalize(text);
  const known = Object.entries(CITY_ALIASES).find(([, a]) => a.some((w) => t.includes(w)));
  return known ? known[0] : parseName(text);
}

const AMENITY_WORDS = {
  Lift: ["lift", "elevator", "लिफ्ट"], Parking: ["parking", "पार्किंग", "car park"], "Power backup": ["power backup", "backup", "generator", "inverter", "पावर बैकअप", "बैकअप"],
  Security: ["security", "guard", "watchman", "सिक्योरिटी", "गार्ड"], CCTV: ["cctv", "camera", "सीसीटीवी"], Gym: ["gym", "जिम"], "Swimming pool": ["pool", "swimming", "स्विमिंग", "पूल"],
  Clubhouse: ["club", "क्लब"], Garden: ["garden", "park", "बगीचा", "गार्डन"], "Play area": ["play area", "kids", "खेलने"], "Gas pipeline": ["gas", "पाइपलाइन", "गैस"],
  "Water supply 24x7": ["water", "पानी"], Intercom: ["intercom", "इंटरकॉम"], "Fire safety": ["fire", "फायर"], "Wi-Fi": ["wifi", "wi-fi", "internet", "वाईफाई"],
  "Air conditioning": ["ac", "air condition", "एसी"], "Modular kitchen": ["modular", "मॉड्यूलर"], "EV charging": ["ev", "charging", "चार्जिंग"], "Solar power": ["solar", "सोलर"],
};
export function parseAmenities(text) {
  const t = normalize(text);
  return Object.entries(AMENITY_WORDS).filter(([, w]) => has(t, w)).map(([name]) => name);
}

// ---------------------------------------------------------------- questions

const TYPE_WORDS = {
  residential: [
    ["Row House", ["row house", "रो हाउस", "रो-हाउस"]], ["Penthouse", ["penthouse", "पेंटहाउस", "पेंट हाउस"]], ["Builder Floor", ["builder floor", "builder", "बिल्डर फ्लोर", "बिल्डर"]],
    ["Apartment", ["flat", "apartment", "फ्लैट", "अपार्टमेंट"]], ["Independent House", ["independent", "house", "ghar", "makan", "bungalow", "kothi", "इंडिपेंडेंट", "हाउस", "घर", "मकान", "बंगला", "कोठी"]],
    ["Villa", ["villa", "विला"]],
    ["Studio", ["studio", "rk", "स्टूडियो"]],
  ],
  commercial: [
    ["Office", ["office", "ऑफिस", "दफ्तर"]], ["Shop", ["shop", "dukan", "dukaan", "दुकान", "शॉप"]], ["Showroom", ["showroom", "शोरूम"]],
    ["Warehouse", ["warehouse", "godown", "गोदाम", "वेयरहाउस"]], ["Co-working", ["co-working", "coworking", "को-वर्किंग"]],
  ],
  land: [
    ["Residential Plot", ["residential", "rahne", "ghar ke liye", "रहने", "रेसिडेंशियल"]], ["Commercial Plot", ["commercial", "कमर्शियल", "dukan"]],
    ["Agricultural Land", ["agricultural", "khet", "kheti", "farm", "खेत", "खेती"]], ["Industrial Plot", ["industrial", "factory", "इंडस्ट्रियल", "फैक्ट्री"]],
  ],
};
const pickWord = (text, list) => list.find(([, w]) => has(normalize(text), w))?.[0] ?? null;

const isRes = (d) => d.category === "residential";
const isLand = (d) => d.category === "land";
const isRent = (d) => d.purpose === "rent";
const isSale = (d) => d.purpose === "sale";
const RESALE_WORDS = ["resale", "re sale", "second hand", "secondhand", "रीसेल", "री-सेल", "सेकंड हैंड", "सेकेंड हैंड", "पुरानी प्रॉपर्टी", "purani property"];
const NEW_WORDS = ["new booking", "new property", "fresh", "first sale", "builder", "nayi", "naya", "नई", "नया", "बुकिंग", "बिल्डर", "पहली बार"];
const hasFloors = (d) => ["Apartment", "Builder Floor", "Penthouse", "Studio", "Office", "Shop", "Showroom", "Co-working"].includes(d.type);

// Each step: id, question (hi: spoken in Hindi mode, en: English mode), when it
// applies, how to read the answer (returns a patch or null), how to show the value.
export const STEPS = [
  {
    id: "purpose", label: "New, resale or rent", required: true,
    hi: "आप नई प्रॉपर्टी बेच रहे हैं, रीसेल प्रॉपर्टी बेच रहे हैं, या किराये पर देना चाहते हैं?",
    en: "Are you selling a new property, a resale property, or renting it out?",
    parse: (t) => {
      const n = normalize(t);
      if (has(n, ["rent", "kiraya", "kiraye", "lease", "किराया", "किराये", "किराए", "रेंट", "लीज"])) return { purpose: "rent" };
      if (has(n, RESALE_WORDS)) return { purpose: "sale", transactionType: "resale" };
      const sell = has(n, ["sell", "sale", "bechna", "bech", "बेचना", "बेच", "बिक्री", "सेल"]);
      if (has(n, NEW_WORDS) && (sell || /(property|प्रॉपर्टी|booking|बुकिंग)/.test(n))) return { purpose: "sale", transactionType: "new" };
      return sell ? { purpose: "sale" } : null;
    },
    show: (d) => (d.purpose === "rent" ? "Rent" : d.purpose === "sale" ? ({ new: "Sell · new", resale: "Sell · resale" })[d.transactionType] || "Sell" : ""),
  },
  {
    id: "transactionType", label: "New or resale", required: false, answered: (d) => Boolean(d.transactionType),
    when: (d) => isSale(d) && !isLand(d),
    hi: "ये नई प्रॉपर्टी है जो पहली बार बिक रही है, या रीसेल है?", en: "Is it a new property being sold for the first time, or a resale?",
    parse: (t) => {
      const n = normalize(t);
      if (has(n, RESALE_WORDS) || has(n, ["purani", "पुरानी", "पुराना"])) return { transactionType: "resale" };
      if (has(n, NEW_WORDS)) return { transactionType: "new" };
      return null;
    },
    show: (d) => ({ new: "New booking", resale: "Resale" })[d.transactionType] || "",
  },
  {
    id: "category", label: "Property kind", required: true,
    hi: "ये घर या फ्लैट है, दुकान या ऑफिस है, या प्लॉट या ज़मीन है?", en: "Is it a home or flat, a shop or office, or a plot of land?",
    parse: (t) => {
      const n = normalize(t);
      if (has(n, ["plot", "land", "zameen", "jameen", "khet", "प्लॉट", "जमीन", "ज़मीन", "खेत"])) return { category: "land" };
      if (has(n, ["shop", "office", "dukan", "dukaan", "showroom", "warehouse", "godown", "commercial", "दुकान", "ऑफिस", "शोरूम", "गोदाम", "कमर्शियल"])) return { category: "commercial" };
      if (has(n, ["flat", "ghar", "house", "home", "apartment", "villa", "makan", "bungalow", "residential", "घर", "फ्लैट", "मकान", "अपार्टमेंट", "विला", "बंगला"])) return { category: "residential" };
      return null;
    },
    show: (d) => ({ residential: "Residential", commercial: "Commercial", land: "Plot / land" })[d.category],
  },
  {
    id: "type", label: "Property type", required: true,
    hi: (d) => ({ residential: "किस तरह का घर है? फ्लैट, इंडिपेंडेंट हाउस, विला या बिल्डर फ्लोर?", commercial: "ऑफिस है, दुकान, शोरूम या गोदाम?", land: "प्लॉट किस तरह का है? रेसिडेंशियल, कमर्शियल, खेती की ज़मीन या इंडस्ट्रियल?" })[d.category],
    en: (d) => ({ residential: "What kind of home is it? A flat, independent house, villa or builder floor?", commercial: "Is it an office, shop, showroom or warehouse?", land: "What kind of plot is it? Residential, commercial, agricultural or industrial?" })[d.category],
    parse: (t, d) => {
      const type = pickWord(t, TYPE_WORDS[d.category] || []);
      return type ? { type } : null;
    },
    show: (d) => d.type,
  },
  {
    id: "city", label: "City", required: true, names: true,
    hi: "प्रॉपर्टी किस शहर में है?", en: "Which city is the property in?",
    parse: (t) => {
      const city = parseCity(t);
      return city ? { city } : null;
    },
    show: (d) => d.city,
  },
  {
    id: "locality", label: "Locality", required: true, names: true,
    hi: (d) => `${d.city || "शहर"} में कौन सा एरिया या लोकेलिटी है?`, en: (d) => `Which area or locality in ${d.city || "the city"}?`,
    parse: (t) => {
      const locality = parseName(t);
      return locality ? { locality } : null;
    },
    show: (d) => d.locality,
  },
  {
    id: "bhk", label: "BHK", required: true, when: isRes,
    hi: "कितने BHK का है? जैसे 1, 2 या 3 BHK.", en: "How many BHK is it? For example 1, 2 or 3 BHK.",
    parse: (t) => {
      if (/\brk\b|आरके/.test(normalize(t))) return { bhk: 1, type: "Studio" };
      const n = parseNumber(t);
      return n && n > 0 && n <= 20 ? { bhk: Math.round(n) } : null;
    },
    show: (d) => (d.bhk ? `${d.bhk} BHK` : ""),
  },
  {
    id: "bathrooms", label: "Bathrooms", when: (d) => isRes(d) || d.type === "Office",
    hi: "कितने बाथरूम हैं?", en: "How many bathrooms are there?",
    parse: (t) => {
      const n = parseNumber(t);
      return n != null && n >= 0 && n <= 20 ? { bathrooms: Math.round(n) } : null;
    },
    show: (d) => (d.bathrooms != null ? String(d.bathrooms) : ""),
  },
  {
    id: "area", label: "Area", required: true,
    hi: (d) => (isLand(d) ? "प्लॉट का एरिया कितना है? स्क्वायर फीट, गज या एकड़ में बताइए." : "कारपेट एरिया कितना है, स्क्वायर फीट में?"),
    en: (d) => (isLand(d) ? "What is the plot area? In square feet, square yards or acres." : "What is the carpet area in square feet?"),
    parse: (t, d) => {
      const a = parseArea(t);
      if (!a || a.value <= 0) return null;
      return isLand(d) ? { plotArea: a.value, areaUnit: a.unit } : { carpetArea: a.value, areaUnit: a.unit };
    },
    show: (d) => {
      const v = d.plotArea || d.carpetArea;
      return v ? `${v} ${{ sqft: "sq ft", sqm: "sq m", sqyd: "sq yd", acre: "acre" }[d.areaUnit || "sqft"]}` : "";
    },
  },
  {
    id: "price", label: "Price", required: true,
    hi: (d) => (isRent(d) ? "महीने का किराया कितना है?" : "आप कितनी कीमत चाहते हैं? जैसे 45 लाख या 1.2 करोड़."),
    en: (d) => (isRent(d) ? "What is the monthly rent?" : "What price are you asking? For example 45 lakh or 1.2 crore."),
    parse: (t) => {
      const price = parseMoney(t);
      return price && price >= 500 ? { price } : null;
    },
    show: (d) => (d.price ? inr(d.price) + (isRent(d) ? " / month" : "") : ""),
  },
  {
    id: "deposit", label: "Security deposit", when: isRent,
    hi: "सिक्योरिटी डिपॉज़िट कितना है?", en: "How much is the security deposit?",
    parse: (t) => {
      const n = normalize(t);
      const deposit = parseMoney(t);
      if (has(n, ["no deposit", "koi nahi", "zero", "कोई नहीं", "नहीं है", "none"]) || (deposit == null && has(n, ["नहीं", "nahi", "no"]))) return { deposit: 0 };
      return deposit != null ? { deposit } : null;
    },
    show: (d) => (d.deposit != null ? inr(d.deposit) : ""),
  },
  {
    id: "furnishing", label: "Furnishing", when: (d) => !isLand(d),
    hi: "प्रॉपर्टी फर्निश्ड है, सेमी-फर्निश्ड या अनफर्निश्ड?", en: "Is it furnished, semi-furnished or unfurnished?",
    parse: (t) => {
      const n = normalize(t);
      if (has(n, ["semi", "सेमी", "aadha", "आधा"])) return { furnishing: "semi" };
      if (has(n, ["unfurnished", "un furnished", "khali", "empty", "bina", "अनफर्निश्ड", "खाली", "बिना"])) return { furnishing: "unfurnished" };
      if (has(n, ["fully", "full", "furnished", "पूरा", "फर्निश्ड", "फुली"])) return { furnishing: "full" };
      return null;
    },
    show: (d) => ({ full: "Fully furnished", semi: "Semi-furnished", unfurnished: "Unfurnished" })[d.furnishing] || "",
  },
  {
    id: "floorNo", label: "Floor", when: hasFloors,
    hi: "प्रॉपर्टी कौन सी मंज़िल पर है? ग्राउंड फ्लोर हो तो ग्राउंड बोलिए.", en: "Which floor is it on? Say ground if it is on the ground floor.",
    parse: (t) => {
      if (has(normalize(t), ["ground", "ग्राउंड", "नीचे"])) return { floorNo: 0 };
      const n = parseNumber(t);
      return n != null && n >= 0 && n <= 200 ? { floorNo: Math.round(n) } : null;
    },
    show: (d) => (d.floorNo === 0 ? "Ground" : d.floorNo != null ? String(d.floorNo) : ""),
  },
  {
    id: "totalFloors", label: "Total floors", when: hasFloors,
    hi: "बिल्डिंग में कुल कितनी मंज़िलें हैं?", en: "How many floors does the building have in total?",
    parse: (t) => {
      const n = parseNumber(t);
      return n && n > 0 && n <= 200 ? { totalFloors: Math.round(n) } : null;
    },
    show: (d) => (d.totalFloors ? String(d.totalFloors) : ""),
  },
  {
    id: "possession", label: "Possession", when: (d) => !isLand(d) && !isRent(d),
    hi: "प्रॉपर्टी रहने के लिए तैयार है या अभी बन रही है?", en: "Is it ready to move in, or still under construction?",
    parse: (t) => {
      const n = normalize(t);
      if (has(n, ["under construction", "construction", "ban raha", "ban rahi", "बन रहा", "बन रही", "निर्माण", "कंस्ट्रक्शन"])) return { possession: "under_construction" };
      if (has(n, ["ready", "taiyar", "tayyar", "तैयार", "रेडी"])) return { possession: "ready" };
      return null;
    },
    show: (d) => ({ ready: "Ready to move", under_construction: "Under construction" })[d.possession] || "",
  },
  {
    id: "possessionDate", label: "Possession by", when: (d) => isSale(d) && d.possession === "under_construction",
    hi: "पज़ेशन कब तक मिलने की उम्मीद है? जैसे मार्च 2027.", en: "When is possession expected? For example, March 2027.",
    parse: (t) => {
      const m = parseMonthYear(t);
      return m ? { possessionDate: m } : null;
    },
    show: (d) => (d.possessionDate ? new Date(`${d.possessionDate}-01T00:00:00`).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : ""),
  },
  {
    id: "parking", label: "Parking", when: (d) => !isLand(d),
    hi: "पार्किंग है? कितनी कवर्ड और कितनी ओपन?", en: "Is there parking? How many covered and how many open spots?",
    parse: (t) => parseParking(t),
    show: (d) => (d.coveredParking == null && d.openParking == null ? "" : !d.coveredParking && !d.openParking ? "None" : [d.coveredParking ? `${d.coveredParking} covered` : "", d.openParking ? `${d.openParking} open` : ""].filter(Boolean).join(", ")),
  },
  // ---- detailed mode (asked only when the user picks "detailed") ----
  {
    id: "propertyAge", label: "Property age", detailed: true,
    when: (d) => !isLand(d) && d.possession !== "under_construction" && (d.transactionType === "resale" || (d.detailedMode && d.transactionType !== "new")),
    hi: "प्रॉपर्टी कितने साल पुरानी है? नई हो तो नई बोलिए.", en: "How old is the property? Say new if it is brand new.",
    parse: (t) => {
      const n = normalize(t);
      if (has(n, ["new", "brand new", "nayi", "naya", "नई", "नया", "बिल्कुल नई"]) && parseNumber(t) == null) return { propertyAge: "new" };
      const y = parseNumber(t);
      if (y == null || y > 150) return null;
      return { propertyAge: y < 1 ? "0-1" : y <= 5 ? "1-5" : y <= 10 ? "5-10" : "10+" };
    },
    show: (d) => ({ new: "New", "0-1": "Under 1 year", "1-5": "1–5 years", "5-10": "5–10 years", "10+": "10+ years" })[d.propertyAge] || "",
  },
  {
    id: "facing", label: "Facing", detailed: true, when: (d) => d.detailedMode,
    hi: "प्रॉपर्टी किस दिशा में खुलती है? जैसे पूर्व, पश्चिम, उत्तर या दक्षिण.", en: "Which direction does it face? East, west, north or south.",
    parse: (t) => {
      const n = normalize(t);
      const N = has(n, ["north", "uttar", "उत्तर", "नॉर्थ"]), S = has(n, ["south", "dakshin", "दक्षिण", "साउथ"]);
      const E = has(n, ["east", "purv", "poorv", "पूर्व", "पूरब", "ईस्ट"]), W = has(n, ["west", "paschim", "पश्चिम", "वेस्ट"]);
      const v = N && E ? "north-east" : N && W ? "north-west" : S && E ? "south-east" : S && W ? "south-west" : N ? "north" : S ? "south" : E ? "east" : W ? "west" : null;
      return v ? { facing: v } : null;
    },
    show: (d) => (d.facing ? d.facing.replace(/(^|-)\w/g, (c) => c.toUpperCase()) : ""),
  },
  {
    id: "balconies", label: "Balconies", detailed: true, when: (d) => d.detailedMode && isRes(d),
    hi: "कितनी बालकनी हैं?", en: "How many balconies are there?",
    parse: (t) => {
      if (has(normalize(t), ["koi nahi", "none", "no balcony", "कोई नहीं", "नहीं है"])) return { balconies: 0 };
      const n = parseNumber(t);
      return n != null && n <= 10 ? { balconies: Math.round(n) } : null;
    },
    show: (d) => (d.balconies != null ? String(d.balconies) : ""),
  },
  {
    id: "maintenance", label: "Maintenance / month", detailed: true, when: (d) => d.detailedMode && !isLand(d),
    hi: "हर महीने का मेंटेनेंस कितना है? न हो तो नहीं बोलिए.", en: "What is the monthly maintenance? Say none if there isn't any.",
    parse: (t) => {
      const m = parseMoney(t) ?? (parseNumber(t) >= 100 ? parseNumber(t) : null);
      if (m != null) return { maintenance: m };
      return has(normalize(t), ["nahi", "none", "no", "zero", "नहीं", "कोई नहीं"]) ? { maintenance: 0 } : null;
    },
    show: (d) => (d.maintenance === 0 ? "None" : d.maintenance ? inr(d.maintenance) : ""),
  },
  {
    id: "ownership", label: "Ownership", detailed: true, when: (d) => d.detailedMode && isSale(d),
    hi: "ओनरशिप किस तरह की है? फ्रीहोल्ड, लीज़होल्ड, को-ऑपरेटिव सोसाइटी, या पावर ऑफ अटॉर्नी?",
    en: "What is the ownership type? Freehold, leasehold, co-operative society, or power of attorney?",
    parse: (t) => {
      const n = normalize(t);
      if (has(n, ["freehold", "free hold", "फ्रीहोल्ड", "फ्री होल्ड"])) return { ownership: "freehold" };
      if (has(n, ["leasehold", "lease hold", "लीज़होल्ड", "लीजहोल्ड", "लीज होल्ड", "लीज़ होल्ड"])) return { ownership: "leasehold" };
      if (has(n, ["cooperative", "co operative", "co-operative", "society", "को-ऑपरेटिव", "कोऑपरेटिव", "को ऑपरेटिव", "सोसाइटी"])) return { ownership: "cooperative" };
      if (has(n, ["power of attorney", "poa", "पावर ऑफ अटॉर्नी", "पावर ऑफ़ अटॉर्नी", "पीओए"])) return { ownership: "poa" };
      return null;
    },
    show: (d) => ({ freehold: "Freehold", leasehold: "Leasehold", cooperative: "Co-operative society", poa: "Power of attorney" })[d.ownership] || "",
  },
  {
    id: "otherRooms", label: "Other rooms", detailed: true, when: (d) => d.detailedMode && isRes(d),
    hi: "क्या कोई और कमरा है, जैसे पूजा रूम, स्टडी, सर्वेंट रूम या स्टोर रूम?", en: "Any other rooms, like a pooja room, study, servant room or store room?",
    parse: (t) => {
      const n = normalize(t);
      const rooms = [
        [["pooja", "puja", "mandir", "पूजा", "मंदिर"], "Pooja room"],
        [["study", "स्टडी"], "Study room"],
        [["servant", "maid", "सर्वेंट", "नौकर"], "Servant room"],
        [["store", "स्टोर"], "Store room"],
      ].filter(([w]) => has(n, w)).map(([, r]) => r);
      if (rooms.length) return { otherRooms: rooms };
      return has(n, ["no", "none", "nahi", "koi nahi", "नहीं", "कोई नहीं"]) ? { otherRooms: [] } : null;
    },
    show: (d) => (d.otherRooms ? (d.otherRooms.length ? d.otherRooms.join(", ") : "None") : ""),
  },
  {
    id: "priceNegotiable", label: "Negotiable", detailed: true, when: (d) => d.detailedMode && !isRent(d),
    hi: "क्या कीमत में थोड़ी बातचीत हो सकती है?", en: "Is the price negotiable?",
    parse: (t) => {
      const yn = parseYesNo(t);
      if (has(normalize(t), ["fixed", "fix", "फिक्स", "फिक्स्ड"])) return { priceNegotiable: false };
      if (has(normalize(t), ["negotiable", "नेगोशिएबल", "बात हो सकती"])) return { priceNegotiable: true };
      return yn == null ? null : { priceNegotiable: yn };
    },
    show: (d) => (d.priceNegotiable == null ? "" : d.priceNegotiable ? "Negotiable" : "Fixed"),
  },
  {
    id: "preferredTenants", label: "Preferred tenants", detailed: true, when: (d) => d.detailedMode && isRent(d) && isRes(d),
    hi: "किसे किराये पर देना पसंद करेंगे? फैमिली, बैचलर्स, कंपनी, या कोई भी?", en: "Who would you prefer as tenants? Family, bachelors, company, or anyone?",
    parse: (t) => {
      const n = normalize(t);
      if (has(n, ["anyone", "any", "koi bhi", "sab", "कोई भी", "सभी"])) return { preferredTenants: "any" };
      if (has(n, ["family", "families", "parivar", "फैमिली", "परिवार"])) return { preferredTenants: "family" };
      if (has(n, ["bachelor", "bachelors", "students", "बैचलर", "बैचलर्स", "स्टूडेंट"])) return { preferredTenants: "bachelors" };
      if (has(n, ["company", "corporate", "कंपनी", "कॉर्पोरेट"])) return { preferredTenants: "company" };
      return null;
    },
    show: (d) => ({ any: "Anyone", family: "Family", bachelors: "Bachelors", company: "Company lease" })[d.preferredTenants] || "",
  },
  {
    id: "availableFrom", label: "Available from", detailed: true, when: (d) => d.detailedMode && isRent(d),
    hi: "प्रॉपर्टी कब से खाली है? जैसे अभी से, अगले महीने से, या कोई तारीख.", en: "From when is it available? For example now, next month, or a date.",
    parse: (t) => {
      const date = parseDate(t);
      return date ? { availableFrom: date } : null;
    },
    show: (d) => (d.availableFrom ? new Date(`${d.availableFrom}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""),
  },
  {
    id: "amenities", label: "Amenities", when: (d) => !isLand(d),
    hi: "कौन सी सुविधाएँ हैं? जैसे लिफ्ट, पार्किंग, सिक्योरिटी, पावर बैकअप, जिम. कोई नहीं हो तो आगे बोलिए.",
    en: "Which amenities are there? For example lift, parking, security, power backup or gym. Say skip if none.",
    parse: (t) => {
      const amenities = parseAmenities(t);
      return amenities.length ? { amenities } : null;
    },
    show: (d) => (d.amenities || []).join(", "),
  },
];

export const inr = (n) => {
  if (n >= 1e7) return `₹${+(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${+(n / 1e5).toFixed(2)} Lakh`;
  return `₹${Number(n).toLocaleString("en-IN")}`;
};

export const activeSteps = (draft) => STEPS.filter((s) => !s.when || s.when(draft));
// A step already answered inside another answer ("रीसेल फ्लैट बेचना है") is not asked again.
export const nextStep = (draft, done) => activeSteps(draft).find((s) => !done.has(s.id) && !s.answered?.(draft));
export const textOf = (q, draft) => (typeof q === "function" ? q(draft) : q);

// Fields for POST/PUT /app/properties (same names the listing form uses).
export function toListingBody(d) {
  return {
    region: "India",
    purpose: d.purpose,
    category: d.category,
    type: d.type,
    city: d.city,
    locality: d.locality,
    ...(d.bhk ? { bhk: d.bhk } : {}),
    ...(d.bathrooms != null ? { bathrooms: d.bathrooms } : {}),
    ...(d.carpetArea ? { carpetArea: d.carpetArea } : {}),
    ...(d.plotArea ? { plotArea: d.plotArea } : {}),
    areaUnit: d.areaUnit || "sqft",
    price: d.price,
    ...(d.deposit != null ? { deposit: d.deposit } : {}),
    ...(d.furnishing ? { furnishing: d.furnishing } : {}),
    ...(d.floorNo != null ? { floorNo: d.floorNo } : {}),
    ...(d.totalFloors ? { totalFloors: d.totalFloors } : {}),
    ...(d.possession ? { possession: d.possession } : {}),
    ...(d.amenities?.length ? { amenities: d.amenities } : {}),
    ...(d.propertyAge ? { propertyAge: d.propertyAge } : {}),
    ...(d.facing ? { facing: d.facing } : {}),
    ...(d.balconies != null ? { balconies: d.balconies } : {}),
    ...(d.maintenance != null ? { maintenance: d.maintenance } : {}),
    ...(d.priceNegotiable != null ? { priceNegotiable: d.priceNegotiable } : {}),
    ...(d.preferredTenants ? { preferredTenants: d.preferredTenants } : {}),
    ...(d.availableFrom ? { availableFrom: d.availableFrom } : {}),
    ...(d.description ? { description: d.description } : {}),
    ...(d.transactionType ? { transactionType: d.transactionType } : {}),
    ...(d.possessionDate ? { possessionDate: d.possessionDate } : {}),
    ...(d.coveredParking != null ? { coveredParking: d.coveredParking } : {}),
    ...(d.openParking != null ? { openParking: d.openParking } : {}),
    ...(d.ownership ? { ownership: d.ownership } : {}),
    ...(d.otherRooms ? { otherRooms: d.otherRooms } : {}),
  };
}

export const ROOMS = ["Living room", "Bedroom", "Kitchen", "Bathroom", "Balcony", "Exterior", "Building", "Parking", "Other"];

// ---------------------------------------------------------------- conversation
// Makes the assistant sound like a person: spoken values, varied replies,
// several facts from one sentence, corrections ("नहीं, 90 लाख"), hints.

const byId = Object.fromEntries(STEPS.map((s) => [s.id, s]));

export function spokenMoney(n, lang) {
  const hi = lang === "hi";
  const parts = [];
  const cr = Math.floor(n / 1e7);
  const lk = Math.round((n % 1e7) / 1e5 * 100) / 100;
  if (n >= 1e7) {
    parts.push(`${cr} ${hi ? "करोड़" : "crore"}`);
    if (lk) parts.push(`${lk} ${hi ? "लाख" : "lakh"}`);
  } else if (n >= 1e5) parts.push(`${+(n / 1e5).toFixed(2)} ${hi ? "लाख" : "lakh"}`);
  else if (n >= 1e3 && n % 1e3 === 0) parts.push(`${n / 1e3} ${hi ? "हज़ार" : "thousand"}`);
  else parts.push(String(n));
  return `${parts.join(" ")} ${hi ? "रुपये" : "rupees"}`;
}

const UNIT_WORD = { sqft: ["स्क्वायर फीट", "square feet"], sqm: ["स्क्वायर मीटर", "square metres"], sqyd: ["गज", "square yards"], acre: ["एकड़", "acres"] };
const FURN = { full: ["फुली फर्निश्ड", "fully furnished"], semi: ["सेमी फर्निश्ड", "semi furnished"], unfurnished: ["अनफर्निश्ड", "unfurnished"] };
const CAT = { residential: ["रहने वाली प्रॉपर्टी", "a residential property"], commercial: ["कमर्शियल प्रॉपर्टी", "a commercial property"], land: ["प्लॉट या ज़मीन", "a plot of land"] };
const TYPE_HI = { Apartment: "फ्लैट", "Independent House": "इंडिपेंडेंट हाउस", Villa: "विला", "Builder Floor": "बिल्डर फ्लोर", Penthouse: "पेंटहाउस", Studio: "स्टूडियो", "Row House": "रो हाउस", Office: "ऑफिस", Shop: "दुकान", Showroom: "शोरूम", Warehouse: "गोदाम", "Co-working": "को-वर्किंग स्पेस", "Residential Plot": "रेसिडेंशियल प्लॉट", "Commercial Plot": "कमर्शियल प्लॉट", "Agricultural Land": "खेती की ज़मीन", "Industrial Plot": "इंडस्ट्रियल प्लॉट" };
const L = (lang, hi, en) => (lang === "hi" ? hi : en);

// How each answer is read back, as a short natural phrase.
const SAYS = {
  purpose: (d, l) => (d.purpose === "rent" ? L(l, "आप प्रॉपर्टी किराये पर देना चाहते हैं", "you want to rent it out") : d.transactionType === "resale" ? L(l, "आप रीसेल प्रॉपर्टी बेचना चाहते हैं", "you want to sell a resale property") : d.transactionType === "new" ? L(l, "आप नई प्रॉपर्टी बेचना चाहते हैं", "you want to sell a new property") : L(l, "आप प्रॉपर्टी बेचना चाहते हैं", "you want to sell")),
  transactionType: (d, l) => ({ new: L(l, "नई प्रॉपर्टी", "a new property"), resale: L(l, "रीसेल प्रॉपर्टी", "a resale property") })[d.transactionType] || "",
  possessionDate: (d, l) => (d.possessionDate ? L(l, `${new Date(d.possessionDate + "-01T00:00:00").toLocaleDateString("hi-IN", { month: "long", year: "numeric" })} तक पज़ेशन`, `possession by ${new Date(d.possessionDate + "-01T00:00:00").toLocaleDateString("en-IN", { month: "long", year: "numeric" })}`) : ""),
  parking: (d, l) => (d.coveredParking == null && d.openParking == null ? "" : !d.coveredParking && !d.openParking ? L(l, "पार्किंग नहीं", "no parking") : [d.coveredParking ? L(l, `${d.coveredParking} कवर्ड`, `${d.coveredParking} covered`) : "", d.openParking ? L(l, `${d.openParking} ओपन`, `${d.openParking} open`) : ""].filter(Boolean).join(L(l, " और ", " and ")) + L(l, " पार्किंग", " parking")),
  ownership: (d, l) => L(l, { freehold: "फ्रीहोल्ड", leasehold: "लीज़होल्ड", cooperative: "को-ऑपरेटिव सोसाइटी", poa: "पावर ऑफ अटॉर्नी" }[d.ownership], { freehold: "freehold", leasehold: "leasehold", cooperative: "co-operative society", poa: "power of attorney" }[d.ownership]) || "",
  otherRooms: (d, l) => (d.otherRooms ? (d.otherRooms.length ? (l === "hi" ? d.otherRooms.map((r) => ({ "Pooja room": "पूजा रूम", "Study room": "स्टडी रूम", "Servant room": "सर्वेंट रूम", "Store room": "स्टोर रूम" })[r] || r) : d.otherRooms).join(", ") : L(l, "कोई और कमरा नहीं", "no other rooms")) : ""),
  category: (d, l) => L(l, CAT[d.category]?.[0], CAT[d.category]?.[1]),
  type: (d, l) => L(l, TYPE_HI[d.type] || d.type, d.type?.toLowerCase()),
  city: (d) => d.city,
  locality: (d) => d.locality,
  bhk: (d, l) => (d.bhk ? L(l, `${d.bhk} BHK`, `${d.bhk} BHK`) : ""),
  bathrooms: (d, l) => (d.bathrooms != null ? L(l, `${d.bathrooms} बाथरूम`, `${d.bathrooms} bathrooms`) : ""),
  area: (d, l) => {
    const v = d.plotArea || d.carpetArea;
    return v ? `${v} ${L(l, UNIT_WORD[d.areaUnit || "sqft"][0], UNIT_WORD[d.areaUnit || "sqft"][1])}` : "";
  },
  price: (d, l) => (d.price ? spokenMoney(d.price, l) + (d.purpose === "rent" ? L(l, " महीना", " a month") : "") : ""),
  deposit: (d, l) => (d.deposit === 0 ? L(l, "कोई डिपॉज़िट नहीं", "no deposit") : d.deposit ? L(l, `डिपॉज़िट ${spokenMoney(d.deposit, l)}`, `a deposit of ${spokenMoney(d.deposit, l)}`) : ""),
  furnishing: (d, l) => (d.furnishing ? L(l, FURN[d.furnishing][0], FURN[d.furnishing][1]) : ""),
  floorNo: (d, l) => (d.floorNo === 0 ? L(l, "ग्राउंड फ्लोर", "ground floor") : d.floorNo != null ? L(l, `${d.floorNo} नंबर फ्लोर`, `floor ${d.floorNo}`) : ""),
  totalFloors: (d, l) => (d.totalFloors ? L(l, `कुल ${d.totalFloors} मंज़िलें`, `${d.totalFloors} floors in total`) : ""),
  possession: (d, l) => (d.possession === "ready" ? L(l, "रेडी टू मूव", "ready to move") : d.possession ? L(l, "अभी बन रही है", "under construction") : ""),
  amenities: (d, l) => (d.amenities?.length ? d.amenities.join(", ") : ""),
  propertyAge: (d, l) => (d.propertyAge === "new" ? L(l, "बिल्कुल नई प्रॉपर्टी", "a brand new property") : d.propertyAge ? L(l, `${d.propertyAge.replace("-", " से ").replace("+", " से ज़्यादा")} साल पुरानी`, `${d.propertyAge.replace("-", " to ").replace("+", " plus")} years old`) : ""),
  facing: (d, l) => (d.facing ? L(l, `${{ north: "उत्तर", south: "दक्षिण", east: "पूर्व", west: "पश्चिम", "north-east": "उत्तर-पूर्व", "north-west": "उत्तर-पश्चिम", "south-east": "दक्षिण-पूर्व", "south-west": "दक्षिण-पश्चिम" }[d.facing]} मुखी`, `${d.facing.replace("-", " ")} facing`) : ""),
  balconies: (d, l) => (d.balconies != null ? L(l, d.balconies ? `${d.balconies} बालकनी` : "कोई बालकनी नहीं", d.balconies ? `${d.balconies} balcon${d.balconies > 1 ? "ies" : "y"}` : "no balcony") : ""),
  maintenance: (d, l) => (d.maintenance === 0 ? L(l, "कोई मेंटेनेंस नहीं", "no maintenance") : d.maintenance ? L(l, `मेंटेनेंस ${spokenMoney(d.maintenance, l)} महीना`, `maintenance ${spokenMoney(d.maintenance, l)} a month`) : ""),
  priceNegotiable: (d, l) => (d.priceNegotiable == null ? "" : d.priceNegotiable ? L(l, "कीमत में बातचीत हो सकती है", "price is negotiable") : L(l, "कीमत फिक्स है", "price is fixed")),
  preferredTenants: (d, l) => L(l, { any: "कोई भी किरायेदार", family: "फैमिली", bachelors: "बैचलर्स", company: "कंपनी लीज़" }[d.preferredTenants], { any: "any tenant", family: "families", bachelors: "bachelors", company: "company lease" }[d.preferredTenants]) || "",
  availableFrom: (d, l) => (d.availableFrom ? L(l, `${new Date(d.availableFrom + "T00:00:00").toLocaleDateString("hi-IN", { day: "numeric", month: "long" })} से खाली`, `available from ${new Date(d.availableFrom + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long" })}`) : ""),
};
export const sayValue = (id, d, lang) => SAYS[id]?.(d, lang) || "";

// Examples, used when an answer was not understood.
const HINTS = {
  purpose: ["बस इतना बोलिए — नई बेचनी है, रीसेल है, या किराये पर देनी है.", "Just say new, resale, or rent."],
  transactionType: ["नई बोलिए, या रीसेल.", "Say new, or resale."],
  possessionDate: ["महीना और साल बोलिए, जैसे दिसंबर 2027.", "Say the month and year, like December 2027."],
  parking: ["जैसे — एक कवर्ड, या दो ओपन, या नहीं है.", "For example: one covered, two open, or none."],
  ownership: ["फ्रीहोल्ड, लीज़होल्ड, सोसाइटी, या पावर ऑफ अटॉर्नी.", "Freehold, leasehold, society, or power of attorney."],
  otherRooms: ["जैसे — पूजा रूम, या नहीं.", "For example: a pooja room, or none."],
  category: ["जैसे — घर, फ्लैट, दुकान, ऑफिस या प्लॉट.", "For example: flat, house, shop, office or plot."],
  type: ["जैसे — फ्लैट, विला, इंडिपेंडेंट हाउस.", "For example: flat, villa or independent house."],
  city: ["सिर्फ शहर का नाम बोलिए, जैसे पुणे या नागपुर.", "Just the city name, like Pune or Nagpur."],
  locality: ["एरिया का नाम बोलिए, जैसे बानेर या वाकड.", "The area name, like Baner or Wakad."],
  bhk: ["जैसे — दो BHK, या तीन BHK.", "For example: two BHK or three BHK."],
  bathrooms: ["बस गिनती बोलिए, जैसे दो.", "Just the number, like two."],
  area: ["जैसे — 1200 स्क्वायर फीट, या 100 गज.", "For example: 1200 square feet, or 100 square yards."],
  price: ["जैसे — 45 लाख, या 1 करोड़ 20 लाख. किराये के लिए — 25 हज़ार.", "For example: 45 lakh, or 1 crore 20 lakh. For rent: 25 thousand."],
  deposit: ["जैसे — 1 लाख, या कोई डिपॉज़िट नहीं.", "For example: 1 lakh, or no deposit."],
  furnishing: ["फर्निश्ड, सेमी-फर्निश्ड या अनफर्निश्ड — इनमें से एक.", "Furnished, semi-furnished or unfurnished."],
  floorNo: ["जैसे — तीसरी मंज़िल, या ग्राउंड फ्लोर.", "For example: third floor, or ground floor."],
  totalFloors: ["बिल्डिंग की कुल मंज़िलें, जैसे दस.", "Total floors in the building, like ten."],
  possession: ["रेडी टू मूव, या अंडर कंस्ट्रक्शन.", "Ready to move, or under construction."],
  amenities: ["जैसे — लिफ्ट, पार्किंग, सिक्योरिटी. कुछ नहीं है तो आगे बोलिए.", "Like lift, parking, security. Say skip if none."],
  propertyAge: ["जैसे — नई, या पाँच साल पुरानी.", "For example: new, or five years old."],
  facing: ["जैसे — पूर्व, या उत्तर-पूर्व.", "For example: east, or north east."],
  balconies: ["बस गिनती बोलिए, जैसे दो.", "Just the number, like two."],
  maintenance: ["जैसे — दो हज़ार, या नहीं.", "For example: two thousand, or none."],
  priceNegotiable: ["हाँ या नहीं बोलिए.", "Just say yes or no."],
  preferredTenants: ["फैमिली, बैचलर्स, कंपनी, या कोई भी.", "Family, bachelors, company, or anyone."],
  availableFrom: ["जैसे — अभी से, अगले महीने से, या 15 जनवरी.", "For example: now, next month, or 15 January."],
};
const RENT_HINT = ["जैसे — 15 हज़ार, या 25 हज़ार महीना.", "For example: 15 thousand, or 25 thousand a month."];
const SALE_HINT = ["जैसे — 45 लाख, या 1 करोड़ 20 लाख.", "For example: 45 lakh, or 1 crore 20 lakh."];
export const hintFor = (id, lang, d = {}) => {
  const i = lang === "hi" ? 0 : 1;
  if (id === "price") return (d.purpose === "rent" ? RENT_HINT : SALE_HINT)[i];
  return HINTS[id]?.[i] || "";
};

const pickOne = (list) => list[Math.floor(Math.random() * list.length)];
export const ackWord = (lang) =>
  // Each ends a sentence, so it plays at once (pre-made) while the rest is made.
  pickOne(lang === "hi" ? ["बढ़िया!", "अच्छा जी.", "ठीक है.", "समझ गई.", "बहुत अच्छे!", "जी, नोट कर लिया."] : ["Great!", "Got it.", "Perfect.", "Okay, noted.", "Lovely.", "Alright."]);
export const missLine = (lang, n) =>
  lang === "hi"
    ? pickOne(n > 1 ? ["माफ़ कीजिए, अब भी साफ़ नहीं सुन पाई.", "सॉरी, एक बार और बताइए."] : ["माफ़ कीजिए, ठीक से समझ नहीं पाई.", "सॉरी, ये मुझे समझ नहीं आया."])
    : pickOne(n > 1 ? ["Sorry, I still didn't catch that.", "Sorry, one more time please."] : ["Sorry, I didn't quite get that.", "Sorry, I missed that."]);

// Sale price said without a unit ("85") almost always means lakh; rent ("25") thousand.
const _priceParse = byId.price.parse;
byId.price.parse = (t, d) => {
  const n = normalize(t);
  const hasUnit = /(crore|cr|करोड़|करोड|lakh|lac|लाख|hazar|thousand|हजार|हज़ार|\d{3,})/.test(n);
  if (!hasUnit) {
    const x = parseNumber(t);
    if (x && x < 1000) return { price: Math.round(x * (d.purpose === "rent" ? 1e3 : 1e5)) };
  }
  return _priceParse(t, d);
};

// Steps that can safely be picked out of any sentence (each needs its own keyword).
const GREEDY = {
  purpose: (t, d) => byId.purpose.parse(t, d),
  category: (t, d) => byId.category.parse(t, d),
  // "घर" alone does not say which kind of home, so it is not enough here.
  type: (t, d) => (d.category ? byId.type.parse(normalize(t).replace(/(^|\s)(ghar|घर|makan|मकान|home)(?=\s|$)/g, " "), d) : null),
  city: (t) => {
    const n = normalize(t);
    const hit = Object.entries(CITY_ALIASES).find(([, a]) => a.some((w) => (/^[a-z ]+$/.test(w) ? new RegExp(`(^|[^a-z])${w}($|[^a-z])`).test(n) : n.includes(w))));
    return hit ? { city: hit[0] } : null;
  },
  bhk: (t, d) => {
    const n = normalize(t);
    const m = n.match(/(\d+(?:\.\d)?|[a-zऀ-ॿ]+)\s*(bhk|बीएचके|बी एच के|बीएचके)/);
    if (!m) return null;
    const v = /^\d/.test(m[1]) ? Number(m[1]) : NUMBER_WORDS[m[1]];
    return v ? { bhk: Math.round(v), ...(d.category ? {} : { category: "residential" }) } : null;
  },
  area: (t, d) => (/(sq|square|स्क्वायर|वर्ग|फीट|feet|ft|गज|gaj|yard|एकड़|acre)/.test(normalize(t)) ? byId.area.parse(t, d) : null),
  price: (t, d) => (/(crore|करोड़|करोड|lakh|lac|लाख|hazar|thousand|हजार|हज़ार)/.test(normalize(t)) && !/(deposit|डिपॉज़िट|डिपॉजिट)/.test(normalize(t)) ? _priceParse(t, d) : null),
  furnishing: (t, d) => byId.furnishing.parse(t, d),
  possession: (t, d) => byId.possession.parse(t, d),
};

// The order matters: purpose/category first so type and BHK can use them.
const GREEDY_ORDER = ["purpose", "category", "type", "city", "bhk", "area", "price", "furnishing", "possession"];

// Reads every safe fact in one answer. `include` = steps it may (re)fill.
export function extractMany(text, draft, include) {
  let d = { ...draft };
  const got = [];
  for (const id of GREEDY_ORDER) {
    if (!include(id)) continue;
    const st = byId[id];
    if (st.when && !st.when(d)) continue;
    const patch = GREEDY[id](text, d);
    if (patch) {
      d = { ...d, ...patch };
      got.push(id);
    }
  }
  return { draft: d, got };
}

const CORRECTION = ["nahi", "nahin", "galat", "wrong", "actually", "sorry", "badal", "change", "नहीं", "गलत", "बदल", "असल में", "सॉरी"];
export const isCorrection = (text) => has(normalize(text), CORRECTION);
export const isRepeat = (text) => has(normalize(text), ["repeat", "again", "phir se", "fir se", "dobara", "kya bola", "samajh nahi", "फिर से", "दोबारा", "क्या बोला", "क्या पूछा", "समझ नहीं आया", "सुनाई नहीं"]);
export const isWait = (text) => has(normalize(text), ["wait", "ruko", "rukiye", "ek minute", "hold on", "रुको", "रुकिए", "एक मिनट", "एक सेकंड"]);

// The full read-back before saving.
export function summaryLine(d, lang) {
  const hi = lang === "hi";
  const where = [d.locality, d.city].filter(Boolean).join(hi ? ", " : ", ");
  const kind = d.purpose === "sale" ? ({ new: hi ? "नई" : "new", resale: hi ? "रीसेल" : "resale" })[d.transactionType] || "" : "";
  const what = [kind, d.bhk ? `${d.bhk} BHK` : "", sayValue("type", d, lang)].filter(Boolean).join(" ");
  const bits = [sayValue("area", d, lang), sayValue("furnishing", d, lang), sayValue("possession", d, lang), sayValue("possessionDate", d, lang), sayValue("parking", d, lang)].filter(Boolean).join(", ");
  const dep = d.purpose === "rent" ? sayValue("deposit", d, lang) : "";
  const price = sayValue("price", d, lang) + (dep ? ", " + dep : "");
  return hi
    ? `तो एक बार दोहरा देती हूँ — ${where} में ${what}, ${bits ? bits + ", " : ""}${d.purpose === "rent" ? "किराया" : "कीमत"} ${price}. क्या सब सही है?`
    : `Let me read that back: a ${what} in ${where}${bits ? `, ${bits}` : ""}, ${d.purpose === "rent" ? "rent" : "price"} ${price}. Is everything correct?`;
}

// "उम्म", "hmm", "आ..." — thinking sounds, not answers.
export function isFiller(text) {
  const t = normalize(text).replace(/[.,…-]/g, " ").trim();
  if (!t) return true;
  return t.split(/\s+/).every((w) => /^(u+m+|h+m+|a+h*|uh+|e+r+m*|o+h*|hmm+|अ+ं*|अं+|उ+(म्?)+|उ+ं*|ह(म्?)+|ह्म+|हूँ*|हुं|आ+|एं+|अ(म्?)+|ओ+|ऊँ+)$/.test(w));
}

// Names the recogniser may have misheard; the assistant checks them back.
export const needsNameCheck = (id, d) => id === "locality" || (id === "city" && !Object.keys(CITY_ALIASES).includes(d.city));


// Answers a person would double-check ("12 square feet?").
export function isOdd(id, d) {
  const sale = d.purpose !== "rent";
  if (id === "area") {
    if (d.category === "land") return d.areaUnit === "sqft" && d.plotArea < 100;
    return (d.areaUnit || "sqft") === "sqft" && (d.carpetArea < 100 || d.carpetArea > 50000);
  }
  if (id === "price") return sale ? d.price < 1e5 || d.price > 5e9 : d.price < 1000 || d.price > 5e6;
  if (id === "bhk") return d.bhk > 8;
  if (id === "bathrooms") return d.bathrooms > (d.bhk || 4) + 3;
  if (id === "totalFloors") return d.floorNo != null && d.totalFloors < d.floorNo;
  return false;
}


// ---------------------------------------------------------------- description, score, price

const UNIT_EN = { sqft: "sq ft", sqm: "sq m", sqyd: "sq yd", acre: "acres" };
const TENANT_EN = { any: "anyone", family: "families", bachelors: "bachelors", company: "a company lease" };

// A readable description made only from what the owner said (no invented claims).
export function autoDescription(d) {
  const place = [d.locality, d.city].filter(Boolean).join(", ");
  const what = [d.bhk ? `${d.bhk} BHK` : "", (d.type || "property").toLowerCase()].filter(Boolean).join(" ");
  const out = [];
  out.push(`${/^[aeiou]/i.test(what) ? "An" : "A"} ${what} ${d.purpose === "rent" ? "for rent" : d.transactionType === "resale" ? "for resale" : d.transactionType === "new" ? "for sale (new booking)" : "for sale"}${place ? ` in ${place}` : ""}.`);
  const area = d.plotArea || d.carpetArea;
  const bits = [];
  if (area) bits.push(`${d.plotArea ? "a plot area" : "a carpet area"} of ${area} ${UNIT_EN[d.areaUnit || "sqft"]}`);
  if (d.bathrooms) bits.push(`${d.bathrooms} bathroom${d.bathrooms > 1 ? "s" : ""}`);
  if (d.balconies) bits.push(`${d.balconies} balcon${d.balconies > 1 ? "ies" : "y"}`);
  if (bits.length) out.push(`It has ${bits.join(", ").replace(/, ([^,]*)$/, " and $1")}.`);
  const more = [];
  if (d.furnishing) more.push({ full: "fully furnished", semi: "semi-furnished", unfurnished: "unfurnished" }[d.furnishing]);
  if (d.facing) more.push(`${d.facing.replace("-", "-")} facing`);
  if (d.floorNo != null) more.push(d.floorNo === 0 ? "on the ground floor" : `on floor ${d.floorNo}${d.totalFloors ? ` of ${d.totalFloors}` : ""}`);
  if (more.length) out.push(`The property is ${more.join(", ").replace(/, ([^,]*)$/, " and $1")}.`);
  if (d.possession === "ready") out.push("It is ready to move in.");
  if (d.possession === "under_construction") out.push(d.possessionDate ? `It is under construction, with possession expected by ${new Date(d.possessionDate + "-01T00:00:00").toLocaleDateString("en-IN", { month: "long", year: "numeric" })}.` : "It is under construction.");
  const park = [d.coveredParking ? `${d.coveredParking} covered` : "", d.openParking ? `${d.openParking} open` : ""].filter(Boolean).join(" and ");
  if (park) out.push(`Parking: ${park}.`);
  if (d.otherRooms?.length) out.push(`It also has a ${d.otherRooms.join(", ").toLowerCase().replace(/, ([^,]*)$/, " and $1")}.`);
  if (d.ownership && d.purpose === "sale") out.push(`Ownership: ${({ freehold: "freehold", leasehold: "leasehold", cooperative: "co-operative society", poa: "power of attorney" })[d.ownership]}.`);
  if (d.propertyAge) out.push(d.propertyAge === "new" ? "It is a new property." : `The property is ${d.propertyAge.replace("-", " to ").replace("+", " plus")} years old.`);
  if (d.amenities?.length) out.push(`Amenities include ${d.amenities.join(", ").toLowerCase().replace(/, ([^,]*)$/, " and $1")}.`);
  if (d.purpose === "rent") {
    if (d.price) out.push(`Monthly rent is ${inr(d.price)}${d.deposit ? ` with a security deposit of ${inr(d.deposit)}` : ""}.`);
    if (d.maintenance) out.push(`Maintenance is ${inr(d.maintenance)} a month.`);
    if (d.preferredTenants) out.push(`Preferred tenants: ${TENANT_EN[d.preferredTenants]}.`);
    if (d.availableFrom) out.push(`Available from ${new Date(d.availableFrom + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.`);
  } else if (d.price) {
    out.push(`Expected price is ${inr(d.price)}${d.priceNegotiable ? ", negotiable" : ""}.`);
    if (d.maintenance) out.push(`Maintenance is ${inr(d.maintenance)} a month.`);
  }
  return out.join(" ").replace(/₹/g, "Rs ");
}

// How complete and attractive the listing is, with the next things to add.
export function qualityScore(d, photos = 0) {
  const checks = [
    [Boolean(d.city && d.locality), 15, "Location"],
    [d.price > 0, 15, "Price"],
    [Boolean(d.carpetArea || d.plotArea), 10, "Area"],
    [photos >= 1, 10, "Add at least one photo"],
    [photos >= 5, 15, "Add 5 or more photos (living room, bedrooms, kitchen, bathroom, outside)"],
    [Boolean(d.furnishing) || d.category === "land", 5, "Furnishing"],
    [(d.amenities?.length || 0) >= 3 || d.category === "land", 10, "Add amenities (at least 3)"],
    [Boolean(d.facing), 5, "Facing direction"],
    [d.coveredParking != null || d.openParking != null || d.category === "land", 5, "Parking"],
    [d.purpose !== "sale" || d.category === "land" || Boolean(d.transactionType), 5, "New booking or resale"],
    [Boolean(d.propertyAge) || d.category === "land" || d.possession === "under_construction", 5, "Property age"],
    [(d.description || "").length >= 120, 10, "A description of a few lines"],
  ];
  const total = checks.reduce((a, [, w]) => a + w, 0);
  const score = Math.round((checks.reduce((a, [ok, w]) => a + (ok ? w : 0), 0) * 100) / total);
  return { score, tips: checks.filter(([ok]) => !ok).map(([, , t]) => t) };
}

// One spoken line about real asking prices nearby (from /app/voice/price-insight).
export function priceInsightLine(info, d, lang) {
  if (!info) return "";
  const hi = lang === "hi";
  const where = info.place;
  const range = `${spokenMoney(info.low, lang)} ${hi ? "से" : "to"} ${spokenMoney(info.high, lang)}`;
  const what = d.bhk ? `${d.bhk} BHK` : hi ? "ऐसी प्रॉपर्टी" : "similar properties";
  const base = hi
    ? `जानकारी के लिए: ${where} में ${info.count} लाइव लिस्टिंग्स में ${what} लगभग ${range} ${d.purpose === "rent" ? "महीने किराये पर" : "में"} लिस्ट हैं.`
    : `For reference: across ${info.count} live listings in ${where}, ${what} are listed at about ${range}${d.purpose === "rent" ? " a month" : ""}.`;
  return base;
}
