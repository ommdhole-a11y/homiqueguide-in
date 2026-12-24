import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { DuoHero, heroMain, heroSide } from "@/components/hero/Hero";
import { PenLine } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/forms/ContactForm";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { GuideBody } from "@/components/guide/Guide";
import { writeForUsGuide } from "@/data/pageGuides";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/write-for-us", {
  title: "Write for Us",
  description:
    "Contribute articles to HomiqueGuide India. Share your real estate expertise with our audience.",
});

export default function WriteForUsPage() {
  return (
    <>
      <DuoHero crumb="Write for us" Icon={PenLine} eyebrow="For writers and property experts" before="Write for Us." highlight="Share what you know." lead="Share your real estate knowledge with Indian home buyers, tenants and investors." photo="desk" photo2="skyline" card={["Useful and original", "800 to 1500 words"]} action={<div className="flex flex-wrap gap-3"><a href="#start" className={heroMain}>See the guidelines</a><Link href="/blog" className={heroSide}>Read our blog</Link></div>} />
      <section id="start" className="scroll-mt-16 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading title="Contributor Guidelines" />
              <ul className="space-y-3">
                {[
                  "Articles should be 800–1500 words, original, and relevant to Indian real estate",
                  "Topics: buying, selling, renting, home loans, RERA, investment, market trends",
                  "Include practical tips and actionable advice for readers",
                  "Cite sources for statistics and market data where applicable",
                  "No promotional content or direct builder/project advertising",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-body">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">
                Send your pitch or draft using the form. We respond within 5 business days.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <GuideBody id="guide" sections={writeForUsGuide} />
      <FaqWithGuide faqs={pageFaqs.writeForUs} />
    </>
  );
}
