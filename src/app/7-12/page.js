import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { DuoHero, heroMain, heroSide } from "@/components/hero/Hero";
import { FileText } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/ui/CtaBanner";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/7-12", {
  title: "7/12 Extract Guide",
  description:
    "Complete guide to 7/12 extract (Saat Baara Utara) — what it is, how to obtain it, and why it matters for property buyers in Maharashtra.",
});

export default function SevenTwelvePage() {
  return (
    <>
      <DuoHero crumb="7/12 extract" Icon={FileText} eyebrow="Maharashtra land record" before="7/12 Extract Guide." highlight="Read it with ease." lead="Understanding the Saat Baara Utara, the land record you should read before buying land in Maharashtra." photo="plots" photo2="sign" card={["Owner, area, survey no.", "All on one paper"]} action={<div className="flex flex-wrap gap-3"><a href="#start" className={heroMain}>Read the guide</a><Link href="/document-check" className={heroSide}>Check my 7/12</Link></div>} />
      <section id="start" className="scroll-mt-16 py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What is a 7/12 Extract?" />
          <p className="leading-relaxed text-body">
            The 7/12 extract (Saat Baara Utara) is an official land record document
            maintained by the Revenue Department of Maharashtra. It contains vital
            information about a plot of land including survey number, area, owner
            details, and cultivation type.
          </p>

          <div className="mt-10">
            <SectionHeading title="Why It Matters" />
            <ul className="space-y-3">
              {[
                "Verifies legal ownership and title of agricultural or converted land",
                "Required during property registration and home loan processing",
                "Reveals any government liens, encumbrances, or pending disputes",
                "Essential for due diligence before purchasing land or plotted development",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-body">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <SectionHeading title="How to Obtain" />
            <ol className="list-decimal space-y-3 pl-5 text-body">
              <li>Visit the Maharashtra Bhulekh portal or your local Tehsildar office</li>
              <li>Provide the survey number, village name, and taluka details</li>
              <li>Pay the nominal fee (typically ₹15–₹30 online)</li>
              <li>Download the certified 7/12 extract PDF</li>
            </ol>
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={pageFaqs.sevenTwelve} />
      <CtaBanner />
    </>
  );
}
