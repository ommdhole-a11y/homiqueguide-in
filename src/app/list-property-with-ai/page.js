import { withSeo, breadcrumbLd, JsonLd } from "@/lib/seo";
import VoiceHero from "@/components/voice/VoiceHero";
import VoiceListing from "@/components/voice/VoiceListing";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { GuideBody } from "@/components/guide/Guide";
import { voiceListingGuide } from "@/data/pageGuides";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/list-property-with-ai", {
  title: "List Your Property by Voice",
  description:
    "Post your property by talking in Hindi or English. An automated voice assistant asks simple questions, then you add photos, check the details and submit.",
});

export default function ListPropertyWithAiPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Post Property", "/post-property"], ["List by voice", "/list-property-with-ai"]])} />
      <VoiceHero />
      <section id="voice-start" className="scroll-mt-20 py-10 md:py-14">
        <VoiceListing />
      </section>
      <GuideBody id="guide" sections={voiceListingGuide} />
      <FaqWithGuide faqs={pageFaqs.voiceListing} />
    </>
  );
}
