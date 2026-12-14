import { SITE_URL } from "@/lib/site";

// Public pages are open to all crawlers, including AI search crawlers.
// Private, per-user pages are kept out. The dashboard, admin panel and API
// live on their own subdomains with their own rules.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/activity", "/api/", "/_next/data/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
