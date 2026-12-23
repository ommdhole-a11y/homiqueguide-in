import DealPage, { dealMeta } from "@/components/property/DealPage";

export const dynamic = "force-dynamic";
export const generateMetadata = ({ params }) => dealMeta("projects", params.path);

export default function Page({ params }) {
  return <DealPage deal="projects" path={params.path} />;
}
