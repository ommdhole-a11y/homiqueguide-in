// Checks on the text of a property paper, run in the browser. They only point
// at words worth asking about; they never say a paper is fine.
const toAscii = (s) => s.replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966));

// Personal numbers are hidden before text is shown or sent anywhere.
export function maskText(input) {
  return toAscii(String(input || ""))
    .replace(/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, "[ID number hidden]")
    .replace(/\b[A-Z]{5}\s?\d{4}\s?[A-Z]\b/gi, "[PAN hidden]")
    .replace(/[\w.+-]+@[\w-]+\.\w[\w.]*/g, "[email hidden]")
    .replace(/(?<!\d)(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}(?!\d)/g, "[phone hidden]")
    .replace(/\b\d{9,18}\b/g, "[number hidden]");
}

const TYPES = [
  ["7/12 extract (land record)", /7\s*\/\s*12|सातबारा|गाव नमुना|गांव नमुना|भूमापन|satbara|village form/i],
  ["Index II", /index\s*(ii|2)|सूची क्र/i],
  ["Encumbrance certificate", /encumbrance certificate|भार प्रमाण/i],
  ["Sale deed or agreement", /sale deed|deed of sale|agreement (for|to) sale|conveyance|खरेदी\s*खत|विक्रय पत्र|बैनामा/i],
  ["Rent or leave and license agreement", /leave and licen[cs]e|rent agreement|rental agreement|lease deed|भाडे\s*करार|किराया(नामा| अनुबंध)/i],
  ["Property tax bill", /property tax|मालमत्ता कर|संपत्ति कर|house tax/i],
  ["Electricity bill", /electricity bill|consumer (no|number)|वीज देयक|बिजली बिल/i],
  ["Occupancy or completion certificate", /occupancy certificate|completion certificate|भोगवटा/i],
];

const RULES = [
  ["high", "Loan or charge", "The paper mentions a loan, charge or mortgage. Ask the bank for a no-dues letter before you pay.", /mortgage|hypothecat|\blien\b|charge (of|in favour)|बोजा|गहाण|तारण|बंधक|कर्ज/i],
  ["high", "Court case or dispute", "Words about a dispute, stay or court order appear. Ask a lawyer to search the case.", /lis pendens|litigation|injunction|stay order|court (case|order)|disputed?|न्यायालय|दावा क्र|स्थगिती|विवाद|मुकदमा/i],
  ["high", "Limits on selling the land", "This may be restricted (Class II), tribal, temple or government land. It may need permission to sell.", /class[\s-]*(ii|2)\b|occupant class 2|वर्ग\s*[-–]?\s*2|नवीन शर्त|नियंत्रित सत्ता|इनाम|देवस्थान|आदिवासी|शासकीय|सरकारी जमीन|tribal land|government land/i],
  ["high", "Power of attorney", "Someone may be signing for the owner. Check that the power of attorney is registered and the owner is alive and agrees.", /power of attorney|\bpoa\b|कुलमुखत्यार|मुखत्यार/i],
  ["high", "Tenant or farming rights", "The land record names a tenant (kul). A tenant can have legal rights on the land.", /कुळ|कूळ|protected tenant|tenancy right/i],
  ["medium", "Notarised or not registered", "A notarised or unregistered paper does not transfer ownership. Ask for the registered document number.", /notari[sz]ed|unregistered|not registered|नोटरी/i],
  ["medium", "Heirs or shared ownership", "Shared owners or heirs are mentioned. All of them normally have to sign.", /legal heirs?|co-?owners?|joint owners?|वारस|सहहिस्सेदार|सामाईक|उत्तराधिकारी|\bminor\b|अ\.?\s?पा\.?\s?क/i],
  ["medium", "Acquisition or reservation", "Land acquisition or a public reservation may be recorded.", /land acquisition|reserved for|भूसंपादन|आरक्षण|अधिग्रहण/i],
  ["medium", "Dues", "Unpaid dues or arrears may be shown.", /arrears?|outstanding|overdue|थकबाकी|बकाया/i],
];

const norm = (s) => toAscii(String(s || "")).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
const around = (t, i, n) => maskText(t.slice(Math.max(0, i - 45), i + n + 45).replace(/\s+/g, " ").trim());

export function checkDocument(text, { seller = "", area = "" } = {}) {
  const t = toAscii(String(text || ""));
  const flags = [];
  for (const [level, title, advice, re] of RULES) {
    const m = re.exec(t);
    if (m) flags.push({ level, title, advice, quote: around(t, m.index, m[0].length) });
  }
  if (seller.trim()) {
    const page = norm(t);
    const missing = norm(seller).split(" ").filter((w) => w.length > 2 && !page.includes(w));
    if (missing.length) flags.push({ level: "high", title: "Seller name not found", advice: `We could not find “${missing.join(" ")}” in the paper. It can be a spelling or scan problem, or the seller may not be the owner.` });
  }
  if (Number(area) > 0) {
    const nums = (t.match(/\d[\d,]*(?:\.\d+)?/g) || []).map((x) => Number(x.replace(/,/g, "")));
    if (!nums.some((n) => Math.abs(n - Number(area)) <= Number(area) * 0.02)) flags.push({ level: "medium", title: "Area not found", advice: `The number ${area} does not appear in the paper. Check the area and its unit yourself.` });
  }
  const years = [...t.matchAll(/\b(19[5-9]\d|20[0-4]\d)\b/g)].map((m) => Number(m[1])).filter((y) => y <= new Date().getFullYear());
  const latest = years.length ? Math.max(...years) : null;
  if (latest && latest < new Date().getFullYear() - 1) flags.push({ level: "medium", title: "Old paper", advice: `The latest year we could read is ${latest}. Ask for a fresh copy.` });
  return { type: TYPES.find(([, re]) => re.test(t))?.[0] || "", latest, flags: flags.sort((a, b) => (a.level > b.level ? 1 : a.level < b.level ? -1 : 0)) };
}
