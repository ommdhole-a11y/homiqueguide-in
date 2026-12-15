import { withSeo, breadcrumbLd, JsonLd } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import VoiceListing from "@/components/voice/VoiceListing";

export const metadata = withSeo("/list-property-with-ai", {
  title: "List Your Property by Voice",
  description:
    "Post your property by talking in Hindi or English. An automated voice assistant asks simple questions, then you add photos, check the details and submit.",
});

export default function ListPropertyWithAiPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Post Property", "/post-property"], ["List by voice", "/list-property-with-ai"]])} />
      <PageHero
        title="List Your Property by Voice"
        subtitle="Just talk. Answer a few simple questions in Hindi or English, add photos, and submit. No long forms."
        compact
      />
      <section className="py-10 md:py-14">
        <VoiceListing />
      </section>
    </>
  );
}
