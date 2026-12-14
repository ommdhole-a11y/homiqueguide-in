import HomeLoanCalculator from "@/components/calculators/HomeLoanCalculator";
import { getCalculatorBySlug } from "@/data/calculators";
import { SITE_URL } from "@/lib/site";

// Its own full page (heading, guide content, FAQ). Sale listings link here with ?price=.
// Structured data (schema) will come from the site-wide dynamic schema system.
const calc = getCalculatorBySlug("home-loan-emi");
const url = `${SITE_URL}/calculators/home-loan-emi`;

export const metadata = {
  title: calc.metaTitle,
  description: calc.metaDescription,
  alternates: { canonical: url },
  openGraph: { title: calc.metaTitle, description: calc.metaDescription, url, type: "website" },
};

export default function HomeLoanEmiPage() {
  return <HomeLoanCalculator />;
}
