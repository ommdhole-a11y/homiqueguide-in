import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { DuoHero, heroMain, heroSide } from "@/components/hero/Hero";
import { ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/ui/CtaBanner";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/safety-guide", {
  title: "Safety Guide",
  description:
    "Essential safety tips for buying property in India — avoid fraud, verify documents, and protect your investment.",
});

export default function SafetyGuidePage() {
  const tips = [
    {
      title: "Verify RERA Registration",
      text: "Always check the project's RERA number on your state's official RERA portal before paying any booking amount.",
    },
    {
      title: "Never Pay Cash Without Receipt",
      text: "Insist on proper receipts for all payments. Avoid cash transactions that cannot be traced.",
    },
    {
      title: "Conduct Title Search",
      text: "Hire a property lawyer to verify title deeds, encumbrance certificates, and approved building plans.",
    },
    {
      title: "Visit the Site",
      text: "Physically inspect the property and surrounding area. Verify construction progress matches what was promised.",
    },
    {
      title: "Check Builder Track Record",
      text: "Research the developer's past projects, delivery timelines, and customer reviews before committing.",
    },
    {
      title: "Read the Agreement Carefully",
      text: "Review the sale agreement clause by clause. Pay attention to possession dates, penalty clauses, and cancellation terms.",
    },
  ];

  return (
    <>
      <DuoHero crumb="Safety guide" Icon={ShieldCheck} eyebrow="Read this before you pay anyone" before="Property Safety Guide." highlight="Stay away from fraud." lead="Protect yourself from fraud and make safe property decisions in India." photo="keys" photo2="sign" card={["Check first, pay later", "Papers, person, property"]} action={<div className="flex flex-wrap gap-3"><a href="#start" className={heroMain}>See the safety tips</a><Link href="/document-check" className={heroSide}>Check a paper</Link></div>} />
      <section id="start" className="scroll-mt-16 py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Essential Safety Tips"
            subtitle="Follow these guidelines to avoid common pitfalls in Indian real estate transactions."
          />
          <div className="space-y-6">
            {tips.map((tip, index) => (
              <div
                key={tip.title}
                className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-light text-sm font-bold text-primary">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-heading">{tip.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{tip.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={pageFaqs.safety} />
      <CtaBanner
        title="Need help verifying a property?"
        subtitle="Contact our team for guidance on due diligence and documentation."
        primaryLabel="Contact Us"
        primaryHref="/contact-us"
      />
    </>
  );
}
