import HomeLoanCalculator from "@/components/calculators/HomeLoanCalculator";
import { getCalculatorBySlug } from "@/data/calculators";
import { pageMeta } from "@/lib/seo";
import CalcGuide from "@/components/calculators/CalcGuide";
import { CALC_GUIDES } from "@/data/calcGuides";
import RelatedContent from "@/components/related/RelatedContent";

// Its own full page (heading, guide content, FAQ). Sale listings link here with ?price=.
const calc = getCalculatorBySlug("home-loan-emi");

// Links filled in from listings all point Google at this one clean address.
export const metadata = pageMeta("/calculators/home-loan-emi", { title: calc.metaTitle, description: calc.metaDescription });

export default function HomeLoanEmiPage() {
  return <HomeLoanCalculator guide={<CalcGuide guide={CALC_GUIDES["home-loan-emi"]} className="bg-white" />} related={<RelatedContent purpose="buy" blog={["home-loans", "home-loan-finance", "buying"]} current="home-loan-emi" />} />;
}
