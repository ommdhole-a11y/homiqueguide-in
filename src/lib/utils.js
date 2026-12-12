export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num, decimals = 0) {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(num);
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Price as shown on cards and listing pages: a range for new projects,
// "/ month" for rentals.
export function priceLabel(p) {
  if (!p?.price) return "Price on request";
  if (p.purpose === "project") {
    return p.priceMax ? `${formatCurrency(p.price)} – ${formatCurrency(p.priceMax)}` : `From ${formatCurrency(p.price)}`;
  }
  return `${formatCurrency(p.price)}${p.purpose === "rent" ? " / month" : ""}`;
}

// "₹65 L", "₹1.15 Cr": the way prices are said in India.
export function shortInr(n) {
  const v = Number(n);
  if (!Number.isFinite(v) || v <= 0) return "";
  const trim = (x) => String(Number(x.toFixed(2)));
  if (v >= 1e7) return `₹${trim(v / 1e7)} Cr`;
  if (v >= 1e5) return `₹${trim(v / 1e5)} L`;
  return formatCurrency(v);
}

// Monthly EMI for a loan (reducing balance).
export function emi(principal, yearlyRatePct, years) {
  const r = yearlyRatePct / 12 / 100;
  const n = years * 12;
  if (!principal || !r || !n) return 0;
  return Math.round((principal * r * (1 + r) ** n) / ((1 + r) ** n - 1));
}
