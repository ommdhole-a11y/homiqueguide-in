import DealPage, { dealMeta } from "@/components/property/DealPage";

export const dynamic = "force-dynamic";
export const generateMetadata = ({ params }) => dealMeta("rent", params.path);

export default function Page({ params }) {
  return <DealPage deal="rent" path={params.path} />;
}
