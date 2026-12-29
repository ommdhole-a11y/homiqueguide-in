// /llms.txt: a short Markdown introduction to HomiqueGuide for AI systems,
// with links to the main public sections. Built from live data, so new
// guides appear automatically. (An emerging convention, not a ranking signal.)
import { SITE_URL } from "@/lib/site";
import { BRAND } from "@/lib/seo";
import { getPosts } from "@/lib/blog";
import { blogCategories } from "@/data/blog";
import { calculators } from "@/data/calculators";
import { cities } from "@/data/cities";
import { advisorTopics } from "@/data/advisors";

export const revalidate = 3600;

const u = (path) => `${SITE_URL}${path}`;

export async function GET() {
  const posts = await getPosts();
  const cat = (slug) => blogCategories.find((c) => c.slug === slug)?.name || slug;
  const lines = [
    "# HomiqueGuide",
    "",
    "> HomiqueGuide is an Indian real estate platform for finding homes to buy or rent, listing a property for free, and understanding the buying, renting and home loan process through practical guides and free calculators.",
    "",
    `Website: ${SITE_URL}/`,
    `Phone: ${BRAND.phone}`,
    `Email: ${BRAND.email}`,
    "",
    "## Main sections",
    "",
    `- [Home](${u("/")}): search properties and explore the platform`,
    `- [Properties](${u("/properties")}): listings for sale, rent and new projects in India`,
    `- [Post a property](${u("/post-property")}): list a flat, house, plot or commercial space for free`,
    `- [Smart search](${u("/search")}): search homes with one sentence in English or Hinglish, or by voice`,
    `- [Locality reports](${u("/localities")}): live homes and median asking rates by area`,
    `- [Document check](${u("/document-check")}): free first look at a 7/12, sale deed or rent agreement, read on the visitor's device`,
    `- [Packages](${u("/packages")}): optional packages for owners, brokers, builders and channel partners, with prices; listing is free`,
    `- [Advertise with us](${u("/advertise-with-us")}): ways to promote a property or project`,
    `- [Cities](${u("/cities")}): city guides`,
    `- [Blog](${u("/blog")}): guides for buyers, tenants, sellers and investors`,
    `- [Calculators](${u("/calculators")}): free property and loan calculators`,
    `- [Property advisor](${u("/advisor")}): step-by-step guidance by goal`,
    `- [Safety guide](${u("/safety-guide")}): how to avoid property scams`,
    `- [7/12 extract guide](${u("/7-12")}): reading Maharashtra land records`,
    `- [About us](${u("/about-us")})`,
    `- [Contact us](${u("/contact-us")})`,
    "",
    "## Calculators",
    "",
    ...calculators.map((c) => `- [${c.name}](${u(`/calculators/${c.slug}`)})`),
    "",
    "## Guides",
    "",
    ...posts.map((p) => `- [${p.title}](${u(`/blog/${p.category}/${p.slug}`)}): ${cat(p.category)}`),
    "",
    "## Advisor topics",
    "",
    ...advisorTopics.map((a) => `- [${a.title}](${u(`/advisor/${a.slug}`)})`),
    "",
    "## City guides",
    "",
    ...cities.map((c) => `- [${c.name}](${u(`/cities/${c.slug}`)})`),
    "",
    "## Editorial note",
    "",
    "Guides are written by the HomiqueGuide editorial team in plain language. Tax rules, interest rates and regulations change, so each guide asks readers to confirm current details with the official source. Listings are posted by owners, agents and builders; prices and details come from the listing and should be verified before any payment.",
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
