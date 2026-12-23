import DealPage, { dealMeta } from "@/components/property/DealPage";

export const dynamic = "force-dynamic";
export const generateMetadata = ({ params }) => dealMeta("commercial", params.path);

export default function Page({ params }) {
  return <DealPage deal="commercial" path={params.path} />;
}
