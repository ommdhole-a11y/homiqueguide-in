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

// First plain number in the answer (digits or a number word).
export function parseNumber(text) {
  const t = normalize(text);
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
    ["Apartment", ["flat", "apartment", "फ्लैट", "अपार्टमेंट"]], ["Independent House", ["house", "ghar", "makan", "bungalow", "घर", "मकान", "बंगला"]],
    ["Villa", ["villa", "विला"]], ["Builder Floor", ["builder floor", "floor", "बिल्डर फ्लोर"]], ["Penthouse", ["penthouse", "पेंटहाउस"]],
    ["Studio", ["studio", "rk", "स्टूडियो"]], ["Row House", ["row house", "रो हाउस"]],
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
const hasFloors = (d) => ["Apartment", "Builder Floor", "Penthouse", "Studio", "Office", "Shop", "Showroom", "Co-working"].includes(d.type);

// Each step: id, question (hi: spoken in Hindi mode, en: English mode), when it
// applies, how to read the answer (returns a patch or null), how to show the value.
export const STEPS = [
  {
    id: "purpose", label: "Sell or rent", required: true,
    hi: "आप अपनी प्रॉपर्टी बेचना चाहते हैं या किराये पर देना चाहते हैं?", en: "Do you want to sell your property or rent it out?",
    parse: (t) => {
      const n = normalize(t);
      if (has(n, ["rent", "kiraya", "kiraye", "lease", "किराया", "किराये", "किराए", "रेंट", "लीज"])) return { purpose: "rent" };
      if (has(n, ["sell", "sale", "bechna", "bech", "बेचना", "बेच", "बिक्री", "सेल"])) return { purpose: "sale" };
      return null;
    },
    show: (d) => ({ sale: "Sell", rent: "Rent" })[d.purpose] || "",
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
    id: "bathrooms", label: "Bathrooms", when: (d) => !isLand(d),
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
      if (has(n, ["no deposit", "koi nahi", "zero", "कोई नहीं", "नहीं है"])) return { deposit: 0 };
      const deposit = parseMoney(t);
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
export const nextStep = (draft, done) => activeSteps(draft).find((s) => !done.has(s.id));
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
  };
}

export const ROOMS = ["Living room", "Bedroom", "Kitchen", "Bathroom", "Balcony", "Exterior", "Building", "Parking", "Other"];
