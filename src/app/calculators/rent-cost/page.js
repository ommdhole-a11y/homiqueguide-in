import RentCostCalculator from "@/components/calculators/RentCostCalculator";
import { getCalculatorBySlug } from "@/data/calculators";
import { pageMeta } from "@/lib/seo";
import CalcGuide from "@/components/calculators/CalcGuide";
import { CALC_GUIDES } from "@/data/calcGuides";
import RelatedContent from "@/components/related/RelatedContent";

// Its own page (own heading and sections), so it is not inside the shared
// /calculators/[slug] layout. Listings link here with ?rent=&deposit=&maintenance=.
const calc = getCalculatorBySlug("rent-cost");

// Links filled in from listings all point Google at this one clean address.
export const metadata = pageMeta("/calculators/rent-cost", { title: calc.metaTitle, description: calc.metaDescription });

export default function RentCostPage() {
  return <RentCostCalculator guide={<CalcGuide guide={CALC_GUIDES["rent-cost"]} className="bg-white" />} related={<RelatedContent purpose="rent" blog={["renting"]} current="rent-cost" />} />;
}
