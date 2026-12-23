import DealPage, { dealMeta } from "@/components/property/DealPage";

export const dynamic = "force-dynamic";
export const generateMetadata = ({ params }) => dealMeta("buy", params.path);

export default function Page({ params }) {
  return <DealPage deal="buy" path={params.path} />;
}
