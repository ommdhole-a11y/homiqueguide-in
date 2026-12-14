import RentCostCalculator from "@/components/calculators/RentCostCalculator";
import { getCalculatorBySlug } from "@/data/calculators";
import { SITE_URL } from "@/lib/site";
import RelatedContent from "@/components/related/RelatedContent";

// Its own page (own heading and sections), so it is not inside the shared
// /calculators/[slug] layout. Listings link here with ?rent=&deposit=&maintenance=.
// Structured data (schema) will come from the site-wide dynamic schema system.
const calc = getCalculatorBySlug("rent-cost");
const url = `${SITE_URL}/calculators/rent-cost`;

export const metadata = {
  title: calc.metaTitle,
  description: calc.metaDescription,
  // Filled-in links from listings all point Google at the one clean address.
  alternates: { canonical: url },
  openGraph: { title: calc.metaTitle, description: calc.metaDescription, url, type: "website" },
};

export default function RentCostPage() {
  return <RentCostCalculator related={<RelatedContent purpose="rent" blog={["renting"]} current="rent-cost" />} />;
}
