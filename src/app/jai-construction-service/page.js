import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { DuoHero, heroMain, heroSide } from "@/components/hero/Hero";
import { HardHat } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureGrid from "@/components/ui/FeatureGrid";
import Button from "@/components/ui/Button";
import CtaBanner from "@/components/ui/CtaBanner";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { GuideBody } from "@/components/guide/Guide";
import { constructionGuide } from "@/data/pageGuides";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/jai-construction-service", {
  title: "Jai Construction Service",
  description:
    "Professional construction and renovation services by Jai Construction — trusted partner of HomiqueGuide India.",
});

export default function JaiConstructionPage() {
  return (
    <>
      <DuoHero crumb="Jai Construction Service" Icon={HardHat} eyebrow="Build, renovate, design interiors" before="Jai Construction Service." highlight="From foundation to finishing." lead="End-to-end construction, renovation, and interior solutions for residential and commercial projects." photo="crane" photo2="loft" action={<div className="flex flex-wrap gap-3"><a href="#start" className={heroMain}>See the services</a><Link href="/contact-us" className={heroSide}>Contact us</Link></div>} />
      <section id="start" className="scroll-mt-16 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Services"
            subtitle="From foundation to finishing — Jai Construction delivers quality craftsmanship across India."
            align="center"
          />
          <FeatureGrid
            items={[
              {
                title: "New Construction",
                description:
                  "Complete residential and commercial construction with transparent pricing and timeline commitments.",
              },
              {
                title: "Renovation & Remodeling",
                description:
                  "Transform existing spaces with modern designs, structural upgrades, and premium finishes.",
              },
              {
                title: "Interior Design",
                description:
                  "Custom interior solutions including modular kitchens, wardrobes, and full home interiors.",
              },
              {
                title: "Project Management",
                description:
                  "Dedicated project managers ensuring quality control, vendor coordination, and on-time delivery.",
              },
            ]}
            columns={2}
          />
          <div className="mt-10 text-center">
            <Button href="/contact-us" size="lg">
              Request a Quote
            </Button>
          </div>
        </div>
      </section>
      <GuideBody id="guide" sections={constructionGuide} />
      <FaqWithGuide faqs={pageFaqs.construction} />
      <CtaBanner
        title="Planning a construction project?"
        subtitle="Get a free consultation from the Jai Construction team."
        primaryLabel="Contact Us"
        primaryHref="/contact-us"
      />
    </>
  );
}
