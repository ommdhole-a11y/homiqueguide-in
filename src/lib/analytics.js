// Google Analytics 4 (homiqueguide.com property) and Search Console verification.
// Override with NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_GSC_VERIFICATION if they ever change.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-XDZYTP4C5H";
// Google AdSense account. The meta tag proves we own the site; no ads load from it.
export const ADSENSE_ACCOUNT = "ca-pub-4741687646980546";
export const GSC_VERIFICATION =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION || "8tiQ9TxjBSKtNUYWb-EAxy2lto9VBB6Y_4oEM3pzhwQ";

// Visitors in the UK, EEA and Switzerland must opt in before analytics or ad
// cookies are set; everywhere else they are on until the visitor opts out.
const CONSENT_REGIONS = ["GB","AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","CH"];

// Google Consent Mode v2 defaults. Runs in <head> before gtag.js loads, then
// applies a choice saved earlier in the "hq_consent" cookie (see CookieConsent).
export const CONSENT_DEFAULT_SCRIPT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var d={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500};
gtag('consent','default',Object.assign({},d,{region:${JSON.stringify(CONSENT_REGIONS).replace(/"/g, "'")}}));
gtag('consent','default',Object.assign({},d,{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'}));
gtag('set','ads_data_redaction',true);
try{var m=document.cookie.match(/(?:^|; )hq_consent=([^;]+)/);var v=m?decodeURIComponent(m[1]):localStorage.getItem('hq_consent');if(v){var c=JSON.parse(v);var g=function(x){return x?'granted':'denied'};gtag('consent','update',{analytics_storage:g(c.analytics),ad_storage:g(c.marketing),ad_user_data:g(c.marketing),ad_personalization:g(c.marketing)});}}catch(e){}`;

// Sends a GA4 event. Safe to call anywhere: does nothing on the server or before gtag loads.
// Never pass personal data (name, phone, email) in params.
export function trackEvent(name, params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
