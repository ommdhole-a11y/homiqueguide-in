import DealPage, { dealMeta } from "@/components/property/DealPage";

export const dynamic = "force-dynamic";
export const generateMetadata = async ({ params }) => dealMeta("projects", (await params).path);

export default async function Page({ params: paramsPromise }) {
  const params = await paramsPromise;
  return <DealPage deal="projects" path={params.path} />;
}
