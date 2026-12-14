// Sitemap index: lists one sitemap per section (see lib/sitemaps.js).
import { indexResponse } from "@/lib/sitemaps";

export const revalidate = 600;
export const GET = () => indexResponse();
