import RentCostCalculator from "@/components/calculators/RentCostCalculator";
import { getCalculatorBySlug } from "@/data/calculators";
import { rentCostFaqs } from "@/data/rentCostFaqs";
import { SITE_URL } from "@/lib/site";

// Its own page (own heading and sections), so it is not inside the shared
// /calculators/[slug] layout. Listings link here with ?rent=&deposit=&maintenance=.
const calc = getCalculatorBySlug("rent-cost");
const url = `${SITE_URL}/calculators/rent-cost`;

export const metadata = {
  title: calc.metaTitle,
  description: calc.metaDescription,
  // Filled-in links from listings all point Google at the one clean address.
  alternates: { canonical: url },
  openGraph: { title: calc.metaTitle, description: calc.metaDescription, url, type: "website" },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Rent Cost Calculator",
    url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    description: calc.metaDescription,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: rentCostFaqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Calculators", item: `${SITE_URL}/calculators` },
      { "@type": "ListItem", position: 3, name: "Rent Cost Calculator", item: url },
    ],
  },
];

export default function RentCostPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <RentCostCalculator />
    </>
  );
}
