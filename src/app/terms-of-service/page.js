import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { DuoHero, heroMain, heroSide } from "@/components/hero/Hero";
import { FileText } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = withSeo("/terms-of-service", {
  title: "Terms of Service",
  description:
    "Terms of Service for HomiqueGuide India — rules governing your use of our property guides, listings, tools, and website.",
});

const sections = [
  {
    title: "1. Acceptance of terms",
    content: [
      "These Terms of Service (“Terms”) govern your access to and use of the HomiqueGuide India website and related tools, calculators, guides, property listings, and content (the “Service”).",
      "By accessing or using the Service, you agree to these Terms. If you do not agree, please discontinue use of the Service.",
      "These Terms are governed by the laws of India. Subject to applicable law, courts in Mumbai, Maharashtra shall have exclusive jurisdiction over disputes arising from these Terms.",
    ],
  },
  {
    title: "2. About HomiqueGuide India",
    content: [
      "References to “HomiqueGuide”, “we”, “us”, or “our” mean HomiqueGuide India. For questions, contact contact@homiqueguide.com or +91 8878025649.",
    ],
  },
  {
    title: "3. Informational purpose only",
    content: [
      "The Service provides general information, educational content, city insights, property listings, and illustrative calculators related to Indian real estate. Nothing on the Service constitutes legal, financial, tax, or investment advice.",
      "Property transactions in India involve RERA compliance, title verification, stamp duty, registration, and local regulations that vary by state. Always consult a qualified advocate, chartered accountant, or registered real estate professional before acting.",
      "EMI, budget, and ROI calculator results are estimates only and may not reflect actual loan offers, taxes, or returns.",
    ],
  },
  {
    title: "4. Property listings and user submissions",
    content: [
      "If you post a property or submit content through the Service, you confirm that the information is accurate, lawful, and that you have the right to publish it. You grant us a non-exclusive licence to display and distribute that content in connection with the Service.",
      "We may edit, refuse, or remove listings or content that we believe violate these Terms, applicable law, or our quality standards. We do not guarantee that any listing will generate enquiries or lead to a transaction.",
      "HomiqueGuide is a platform for information and listings. Unless expressly stated otherwise, we are not a party to any sale, purchase, lease, or brokerage between users.",
    ],
  },
  {
    title: "5. Acceptable use",
    content: [
      "You agree to use the Service only for lawful purposes and not to infringe the rights of others.",
      "You must not: post false, misleading, or fraudulent property information; scrape content systematically without prior written consent; attempt to disrupt or compromise the Service; upload malware; impersonate others; or use the Service for spam or unsolicited marketing.",
    ],
  },
  {
    title: "6. Intellectual property",
    content: [
      "All content on the Service — including text, graphics, logos, layouts, and software — is owned by HomiqueGuide India or its licensors and protected under Indian copyright and related laws.",
      "You may view and print pages for personal, non-commercial use. You must not copy, modify, distribute, or commercially exploit our content without prior written permission, except as permitted by applicable law.",
    ],
  },
  {
    title: "7. Third-party links and services",
    content: [
      "The Service may contain links to third-party websites or tools (including construction or partner services). We do not control and are not responsible for their content, policies, or practices.",
    ],
  },
  {
    title: "8. Disclaimer of warranties",
    content: [
      "The Service is provided on an “as is” and “as available” basis. To the fullest extent permitted by law, we disclaim all warranties, express or implied, including accuracy, completeness, merchantability, and fitness for a particular purpose.",
      "We do not warrant uninterrupted or error-free access, or that property data, prices, or market information will always be current.",
    ],
  },
  {
    title: "9. Limitation of liability",
    content: [
      "Nothing in these Terms excludes liability that cannot be limited under Indian law.",
      "Subject to the above, HomiqueGuide shall not be liable for any indirect, incidental, special, consequential, or punitive losses, or for loss of profits, data, goodwill, or business opportunity arising from your use of the Service.",
      "Our total aggregate liability arising out of or in connection with the Service shall not exceed ₹5,000.",
    ],
  },
  {
    title: "10. Privacy",
    content: [
      "How we collect and use personal data is described in our Privacy Policy. By using the Service, you acknowledge that policy.",
    ],
  },
  {
    title: "11. Changes",
    content: [
      "We may update the Service or these Terms at any time. The “Last updated” date on this page will change when Terms are revised. Continued use after changes means you accept the updated Terms.",
    ],
  },
  {
    title: "12. Contact",
    content: [
      "For questions about these Terms, email contact@homiqueguide.com or visit our Contact Us page.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <>
      <DuoHero crumb="Terms of service" Icon={FileText} eyebrow="Legal" before="Terms of Service." highlight="The rules of this site." lead="Please read these terms carefully before using HomiqueGuide India." photo="desk" photo2="sign" action={<div className="flex flex-wrap gap-3"><a href="#start" className={heroMain}>Read the terms</a><Link href="/contact-us" className={heroSide}>Ask us a question</Link></div>} />
      <section id="start" className="scroll-mt-16 py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="mb-8 text-sm text-muted">Last updated: 26 July 2026</p>

          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <SectionHeading title={section.title} />
                <div className="space-y-3 leading-relaxed text-body">
                  {section.content.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-12 leading-relaxed text-body">
            See also our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-primary hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
