import DealPage, { dealMeta } from "@/components/property/DealPage";

// All listings. Buy, rent, projects, commercial and plots have their own
// addresses (lib/deals.js); old ?tab= links are redirected in next.config.mjs.
export const dynamic = "force-dynamic";
export const generateMetadata = () => dealMeta("", []);

export default function Page() {
  return <DealPage />;
}
