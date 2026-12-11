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
