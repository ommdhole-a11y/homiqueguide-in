// One place for SEO: brand details, page metadata (canonical, Open Graph,
// Twitter) and JSON-LD builders. Pages call these instead of writing their
// own, so every page gets the same, consistent output.
import { SITE_URL } from "@/lib/site";
import { SOCIAL } from "@/data/social";

export const BRAND = {
  name: "HomiqueGuide",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.svg`,
  phone: "+91 8878025649",
  tel: "+918878025649",
  email: "contact@homiqueguide.com",
};

const SITE_TITLE = "HomiqueGuide India";
export const DEFAULT_DESCRIPTION =
  "Find properties to buy or rent in India, compare listings, use free home loan and property calculators, and read practical guides for buyers, tenants and sellers.";

export const absUrl = (path = "/") => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`);

// Metadata for a page: canonical URL plus matching Open Graph and Twitter tags.
// `title` is the short title; the layout template adds "| HomiqueGuide India".
export function pageMeta(path, { title, description = DEFAULT_DESCRIPTION, image, type = "website", noindex = false, absoluteTitle = false, languages, ...rest } = {}) {
  const full = absoluteTitle || !title ? title || SITE_TITLE : `${title} | ${SITE_TITLE}`;
  const images = image ? [{ url: absUrl(image) }] : undefined;
  return {
    ...(title ? { title: absoluteTitle ? { absolute: title } : title } : {}),
    description,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: { title: full, description, url: path, siteName: SITE_TITLE, locale: "en_IN", type, ...(images ? { images } : {}) },
    twitter: { card: image ? "summary_large_image" : "summary", title: full, description, ...(images ? { images: images.map((i) => i.url) } : {}) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    ...rest,
  };
}

// Wraps an existing `{ title, description }` metadata object.
export const withSeo = (path, meta) => pageMeta(path, meta);

// The same brand in three markets. Used on the home pages as hreflang alternates.
export const REGION_HOMES = {
  "en-IN": "https://homiqueguide.com/",
  "en-GB": "https://uk.homiqueguide.com/",
  "en-US": "https://us.homiqueguide.com/",
  "x-default": "https://homiqueguide.com/",
};

// ---- JSON-LD ----

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND.name,
    url: BRAND.url,
    logo: { "@type": "ImageObject", url: BRAND.logo },
    sameAs: SOCIAL.map(([, href]) => href),
    email: BRAND.email,
    telephone: BRAND.tel,
    contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", telephone: BRAND.tel, email: BRAND.email, areaServed: "IN", availableLanguage: ["en"] }],
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_TITLE,
    url: BRAND.url,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

// items: [[name, path], ...] in order, starting after Home.
export function breadcrumbLd(items) {
  const all = [["Home", "/"], ...items];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absUrl(path) })),
  };
}

// Built from the same list the page shows, so schema and page always match.
export function faqLd(faqs) {
  const list = (faqs || []).filter((f) => f && f.q && f.a);
  if (!list.length) return null;
  const text = (v) => (typeof v === "string" ? v : "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return {
    "@type": "FAQPage",
    mainEntity: list
      .map((f) => ({ "@type": "Question", name: text(f.q), acceptedAnswer: { "@type": "Answer", text: text(f.a) } }))
      .filter((q) => q.name && q.acceptedAnswer.text),
  };
}

export function itemListLd(items) {
  return {
    "@type": "ItemList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, url: absUrl(path) })),
  };
}

// Guide pages (advisor, safety, 7/12) with their official sources.
export function guideLd({ path, title, description, updated, place, sources = [] }) {
  return {
    "@type": "Article",
    "@id": `${absUrl(path)}#guide`,
    headline: title,
    description,
    dateModified: updated,
    mainEntityOfPage: absUrl(path),
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
    ...(place ? { about: { "@type": "City", name: place } } : {}),
    ...(sources.length ? { citation: sources.map(([name, url]) => ({ "@type": "CreativeWork", name, url })) } : {}),
  };
}

// <JsonLd data={...} /> renders one script tag with a @graph of all objects.
export function JsonLd({ data }) {
  const graph = (Array.isArray(data) ? data : [data]).filter(Boolean);
  if (!graph.length) return null;
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
