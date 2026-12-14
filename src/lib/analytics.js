// Google Analytics 4 (homiqueguide.com property) and Search Console verification.
// Override with NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_GSC_VERIFICATION if they ever change.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-XDZYTP4C5H";
export const GSC_VERIFICATION =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION || "8tiQ9TxjBSKtNUYWb-EAxy2lto9VBB6Y_4oEM3pzhwQ";

// Sends a GA4 event. Safe to call anywhere: does nothing on the server or before gtag loads.
// Never pass personal data (name, phone, email) in params.
export function trackEvent(name, params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
