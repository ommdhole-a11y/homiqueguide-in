import { JsonLd, breadcrumbLd, guideLd, withSeo } from "@/lib/seo";
import Link from "next/link";
import { DuoHero, heroMain, heroSide } from "@/components/hero/Hero";
import { ShieldCheck } from "lucide-react";
import { GuideBody } from "@/components/guide/Guide";
import CtaBanner from "@/components/ui/CtaBanner";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

const PATH = "/safety-guide";
const TITLE = "Property Fraud in India: How to Buy or Rent Safely";
const DESCRIPTION = "How to avoid property fraud in India: checks before you pay, common scams in buying and renting, warning signs, safe ways to pay and what to do if cheated.";
export const metadata = withSeo(PATH, { title: TITLE, description: DESCRIPTION });

// Checked on 24 December 2026.
const sources = [
  [
    "National Cyber Crime Reporting Portal",
    "https://cybercrime.gov.in/"
  ],
  [
    "Real Estate (Regulation and Development) Act, 2016: India Code",
    "https://www.indiacode.nic.in/handle/123456789/2158"
  ],
  [
    "UIDAI: Aadhaar services, including masked Aadhaar",
    "https://uidai.gov.in/"
  ]
];

const sections = [
  {
    "id": "rule",
    "title": "What is the safest rule before you pay?",
    "nav": "The one rule",
    "blocks": [
      {
        "p": "**See the home, meet the owner, read the papers, then pay through a bank.** Most property fraud works by breaking that order. Someone creates a hurry so that you pay before you check."
      },
      {
        "tip": "A real seller will wait a day while your lawyer reads the papers. If waiting one day kills the deal, let it go."
      }
    ]
  },
  {
    "id": "checks",
    "title": "What should you check before paying token money?",
    "nav": "Checks before you pay",
    "blocks": [
      {
        "ol": [
          "**Is this person the owner?** Match the name on the sale deed, the property tax bill and an ID. If someone else is selling, read the registered power of attorney and call the owner on video.",
          "**Is there a loan or case on it?** Get an encumbrance certificate from the registration department, and ask a lawyer to search for court cases.",
          "**Is the project on RERA?** Search the number on the state RERA website yourself. Check the promised date, approvals and complaints.",
          "**Is the building allowed?** Ask for the approved plan and the occupancy certificate.",
          "**Do the papers match the place?** Compare the survey number, boundaries and area with what you see. For land, pay for a survey.",
          "**Is the refund written down?** The token receipt should say when you get the money back."
        ]
      }
    ]
  },
  {
    "id": "scams",
    "title": "Which property scams are common?",
    "nav": "Common scams",
    "blocks": [
      {
        "table": {
          "head": [
            "Scam",
            "How it works",
            "What stops it"
          ],
          "rows": [
            [
              "Fake owner",
              "A tenant or stranger sells or rents out a home they do not own",
              "Match the deed, tax bill and ID"
            ],
            [
              "Same home sold twice",
              "The owner takes token money from many buyers",
              "Encumbrance certificate, and register quickly"
            ],
            [
              "Gate pass or visit fee",
              "You are asked to pay before you can see the flat",
              "Never pay to visit"
            ],
            [
              "Army posting story",
              "The owner is “posted far away” and sends ID cards to win trust",
              "No visit, no payment"
            ],
            [
              "QR code to receive money",
              "You are told to scan a code or enter your PIN to get paid",
              "A PIN and a QR scan only send money"
            ],
            [
              "Pre-launch offer",
              "Money is taken before the project has RERA registration",
              "Wait for the RERA number"
            ],
            [
              "Assured return",
              "Very high fixed income is promised every month",
              "Ask who guarantees it, in writing"
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "pay",
    "title": "How do you pay safely?",
    "nav": "Safe payment",
    "blocks": [
      {
        "ul": [
          "Pay by bank transfer or cheque to the account of the owner or the builder’s RERA account, never to an agent’s personal account.",
          "Send ₹1 first and confirm the name that the bank shows.",
          "Do not use cash. The law bars ₹20,000 or more in cash as payment for property.",
          "Get a receipt for every payment, with the property address and purpose.",
          "A builder cannot take more than 10% before a written agreement for sale. That is section 13 of the RERA Act.",
          "Pay the largest part only at registration."
        ]
      }
    ]
  },
  {
    "id": "personal",
    "title": "How do you protect your ID and details?",
    "nav": "Your ID papers",
    "blocks": [
      {
        "p": "Do not send Aadhaar, PAN or bank statements to someone you have not met. When you must share a copy, write the purpose and date across it. Use a masked Aadhaar, which shows only the last four digits, wherever it is accepted."
      },
      {
        "p": "You can read a property paper with our free [document check](/document-check). The file is read in your browser and is not uploaded."
      }
    ]
  },
  {
    "id": "cheated",
    "title": "What should you do if you have been cheated?",
    "nav": "If you are cheated",
    "blocks": [
      {
        "ol": [
          "**Call 1930 immediately** if you paid online. This is the national cyber fraud helpline, and fast reporting gives the best chance of stopping the money.",
          "**Report it** on [cybercrime.gov.in](https://cybercrime.gov.in/) and tell your bank.",
          "**Save proof:** chats, numbers, payment IDs, adverts and papers. Take screenshots before they are deleted.",
          "**File a police complaint** at the nearest station.",
          "**For a builder,** file a complaint with your state RERA authority. See [how to file a RERA complaint](/blog/rera/rera-complaint-process).",
          "**For a listing on HomiqueGuide,** use the report option on that page so that our team can check it."
        ]
      }
    ]
  }
];

const related = [
  [
    "Buying guide",
    "Every step from budget to keys.",
    "/advisor/buying"
  ],
  [
    "7/12 extract guide",
    "Read this before you buy land in Maharashtra.",
    "/7-12"
  ]
];

export default function SafetyGuidePage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Safety guide", PATH]]), guideLd({ path: PATH, title: TITLE, description: DESCRIPTION, updated: "2026-12-24", sources })]} />
      <DuoHero crumb="Safety guide" Icon={ShieldCheck} eyebrow="Read this before you pay anyone" before="Property Safety Guide." highlight="Stay away from fraud." lead="Protect yourself from fraud and make safe property decisions in India." photo="keys" photo2="sign" card={["Check first, pay later", "Papers, person, property"]} action={<div className="flex flex-wrap gap-3"><a href="#start" className={heroMain}>See the safety tips</a><Link href="/document-check" className={heroSide}>Check a paper</Link></div>} />
      <GuideBody sections={sections} sources={sources} related={related} updated="24 December 2026" />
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
