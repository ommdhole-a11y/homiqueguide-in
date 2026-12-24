import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { DuoHero, heroMain, heroSide } from "@/components/hero/Hero";
import { ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = withSeo("/privacy-policy", {
  title: "Privacy Policy",
  description:
    "Read the HomiqueGuide privacy policy: what personal data we collect when you browse, sign up or enquire, how we use and protect it, and how to contact us.",
});

const sections = [
  {
    title: "1. Introduction",
    content: [
      "This Privacy Policy explains how HomiqueGuide India (“we”, “us”, or “our”) collects, uses, stores, and shares personal data when you visit our website, post a property, or contact us.",
      "We process personal data in accordance with applicable Indian law, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023 (as and when applicable to our processing).",
      "For privacy questions or requests, contact contact@homiqueguide.com.",
    ],
  },
  {
    title: "2. Data we collect",
    content: [
      "Information you provide: name, email address, phone number, city, property details, and message content when you use contact forms, post a property, or email us.",
      "Chat and visits: messages you send to a lister, visit bookings, saved searches and packages you choose. Chats are checked automatically for signs of fraud, and a flagged chat may be reviewed by our team.",
      "Property papers a lister uploads for checking. Do not upload Aadhaar or PAN cards; we do not need them. Papers are visible only to our review team.",
      "WhatsApp: if you message our WhatsApp number or use it to verify your phone, we receive your number, WhatsApp name, messages and photos from WhatsApp. Our assistant uses them to search for homes, to list your property, and to let our team contact you. Messages it cannot read by itself, and small copies of the photos, may be checked by an AI provider such as Google Gemini. Your name and number go to an owner or agent only when you choose “Interested” or ask for a visit. Unfinished chats are cleared after about a day; enquiries are kept like other enquiries.",
      "WhatsApp updates: only if you turn them on (at signup, by writing “updates on” to us on WhatsApp, or by agreeing to it with our team), we send you messages on WhatsApp: a welcome, reminders about a listing or package you did not finish, homes near the ones you viewed, and 2 to 3 tips or offers a week. For this we note which properties you open while logged in and which package you open, and keep that for 30 days. Reply STOP on WhatsApp at any time to end them. We then keep only your number on a “do not message” list.",
      "Your city: to show homes near you, we look up the city of your IP address in a file on our own server. We do not store that lookup or send your address to another company for it. The city is kept in a cookie (hq_city, up to 12 months) on your device, and you can change it from the city button at the top. If you tap “Use my location”, your position is used once to find your city or to load homes on the map, and is not saved with your account.",
      "Technical data: IP address, browser type, device information, referring pages, and usage data collected automatically when you browse the Service.",
      "Cookies and similar technologies: besides the city cookie above, a cookie that remembers you have an account (hq_known) and the sign-in cookie, we use one necessary cookie (hq_consent) and a copy in your browser's storage to remember your cookie choice for up to 13 months from your last visit. You can change it any time from “Cookie settings” at the bottom of the page. With your consent we use Google Analytics 4 cookies (_ga and _ga_*, kept for up to 2 years) to understand, in aggregate, which pages are visited and how the site is used; Google Analytics 4 does not store IP addresses. If you are in the UK, the EEA or Switzerland, analytics cookies are only set after you accept them. You can accept, reject or change your choice at any time with the “Cookie settings” link at the bottom of every page, or through your browser settings.",
      "Advertising: we may show ads from Google AdSense. Google and other third-party vendors use cookies to serve ads based on your earlier visits to this and other websites. You can refuse marketing cookies in our cookie settings. You can turn off personalised ads at adssettings.google.com, or opt out of many vendors at www.aboutads.info.",
    ],
  },
  {
    title: "3. How we use your data",
    content: [
      "We use personal data to: respond to enquiries; display and manage property listings; operate, maintain, and improve the Service; analyse site performance; protect against misuse or security incidents; and comply with legal obligations.",
      "We do not sell your personal data.",
      "AI tools: AI Ghar Dost, smart search, the listing writer and some checks may send your text to an outside AI company such as Google, Groq or Cloudflare. We hide phone numbers, emails and ID numbers first, but please do not type private details. On free plans these companies may use the text to improve their products. AI answers can be wrong.",
      "Document check: the file is read in your browser and is not uploaded. The AI summary is optional; only the text shown to you is sent after you agree, and we do not save it.",
    ],
  },
  {
    title: "4. Sharing your data",
    content: [
      "We may share data with service providers who help us host the website, send email, or analyse traffic — only as needed to provide those services.",
      "If you post a property listing, information you choose to publish (such as property details and contact preferences) may be visible to other users of the Service.",
      "We may disclose data if required by law, regulation, court order, or to protect our rights, users, or the public.",
    ],
  },
  {
    title: "5. Retention",
    content: [
      "We keep personal data only for as long as needed for the purposes described in this policy, or as required by law. Contact enquiries are typically retained for up to 24 months. Property listing data is retained while the listing is active and for a reasonable period thereafter for record-keeping and dispute resolution.",
    ],
  },
  {
    title: "6. Your rights",
    content: [
      "Subject to applicable law, you may request access to, correction of, or erasure of your personal data, and may withdraw consent where processing is based on consent.",
      "You can delete your account data yourself from Security in your dashboard.",
      "To exercise these rights, email contact@homiqueguide.com with the subject “Privacy Request.” We may need to verify your identity before fulfilling the request.",
    ],
  },
  {
    title: "7. Security",
    content: [
      "We take reasonable technical and organisational measures to protect personal data. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    title: "8. Children’s privacy",
    content: [
      "The Service is not directed at children under 18. We do not knowingly collect personal data from minors. If you believe a minor has provided us with personal data, contact us and we will take appropriate steps to delete it.",
    ],
  },
  {
    title: "9. Changes to this policy",
    content: [
      "We may update this Privacy Policy from time to time. The “Last updated” date at the top of this page will reflect the latest version. Continued use of the Service after changes means you acknowledge the updated policy.",
    ],
  },
  {
    title: "10. Contact",
    content: [
      "HomiqueGuide India — contact@homiqueguide.com — +91 8878025649. You can also reach us via our Contact Us page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <DuoHero crumb="Privacy policy" Icon={ShieldCheck} eyebrow="Legal" before="Privacy Policy." highlight="How we handle your data." lead="How HomiqueGuide India collects, uses, and protects your personal data." photo="sign" photo2="desk" action={<div className="flex flex-wrap gap-3"><a href="#start" className={heroMain}>Read the policy</a><Link href="/contact-us" className={heroSide}>Ask us a question</Link></div>} />
      <section id="start" className="scroll-mt-16 py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="mb-8 text-sm text-muted">Last updated: 22 December 2026</p>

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
              href="/terms-of-service"
              className="font-medium text-primary hover:underline"
            >
              Terms of Service
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
