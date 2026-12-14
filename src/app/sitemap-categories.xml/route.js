import { sectionResponse } from "@/lib/sitemaps";

export const revalidate = 600;
export const GET = () => sectionResponse("categories");
