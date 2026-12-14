import { withSeo } from "@/lib/seo";
import ActivityView from "./ActivityView";

export const metadata = withSeo("/activity", {
  title: "My activity",
  description: "Properties you viewed recently, your saved homes and your enquiries.",
  robots: { index: false },
});

export default function ActivityPage() {
  return <ActivityView />;
}
