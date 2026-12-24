import { JsonLd, breadcrumbLd, guideLd, withSeo } from "@/lib/seo";
import Link from "next/link";
import { DuoHero, heroMain, heroSide } from "@/components/hero/Hero";
import { FileText } from "lucide-react";
import { GuideBody } from "@/components/guide/Guide";
import CtaBanner from "@/components/ui/CtaBanner";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

const PATH = "/7-12";
const TITLE = "7/12 Extract (Satbara Utara): Meaning, Download and Checks";
const DESCRIPTION = "What a 7/12 extract is, how to view it free or download a digitally signed copy for ₹15, how to read each part and what to check before buying land in Maharashtra.";
export const metadata = withSeo(PATH, { title: TITLE, description: DESCRIPTION });

// Checked on 24 December 2026.
const sources = [
  [
    "Mahabhulekh: view land records",
    "https://bhulekh.mahabhumi.gov.in/"
  ],
  [
    "Digital Satbara: signed copies",
    "https://digitalsatbara.mahabhumi.gov.in/"
  ]
];

const sections = [
  {
    "id": "what",
    "title": "What is a 7/12 extract?",
    "nav": "What it is",
    "blocks": [
      {
        "p": "The 7/12 extract, or **Satbara Utara**, is a land record kept by the Maharashtra Revenue Department. It joins two village forms on one paper. **Form 7** shows who holds the land and the rights over it. **Form 12** shows how the land is farmed, such as crops and irrigation."
      },
      {
        "p": "It is made for land in village records. Built-up city plots under a city survey usually have a **property card** in its place."
      },
      {
        "tip": "The 7/12 is strong evidence of who holds the land, but it is not a title deed. Ownership is proved by registered deeds, so always read both."
      }
    ]
  },
  {
    "id": "get",
    "title": "How do you get a 7/12 extract online?",
    "nav": "How to get it",
    "blocks": [
      {
        "table": {
          "head": [
            "Copy",
            "Where",
            "Cost",
            "Use"
          ],
          "rows": [
            [
              "View only",
              "[bhulekh.mahabhumi.gov.in](https://bhulekh.mahabhumi.gov.in/)",
              "Free",
              "For your own information"
            ],
            [
              "Digitally signed",
              "[digitalsatbara.mahabhumi.gov.in](https://digitalsatbara.mahabhumi.gov.in/)",
              "₹15",
              "Accepted for official work"
            ]
          ]
        }
      },
      {
        "ol": [
          "Open the website and choose the division, district, taluka and village.",
          "Search by survey number, group number or the holder’s name.",
          "Pick the right entry and check the village name again. Many villages share a name.",
          "For the signed copy, log in, pay the fee online and download the PDF."
        ]
      },
      {
        "p": "If the record is missing or you cannot go online, ask the village revenue officer (Talathi) or the tehsil office."
      }
    ]
  },
  {
    "id": "read",
    "title": "How do you read a 7/12 extract?",
    "nav": "How to read it",
    "blocks": [
      {
        "table": {
          "head": [
            "Part",
            "What to look for"
          ],
          "rows": [
            [
              "Survey or group number",
              "It must be the same as on the sale papers"
            ],
            [
              "Holder names",
              "Every living holder has to agree to the sale"
            ],
            [
              "Class of holding",
              "Class 1 can usually be sold freely. Class 2 often needs the Collector’s permission"
            ],
            [
              "Area",
              "In hectare, are and square metre. Compare it with a survey on the ground"
            ],
            [
              "Other rights",
              "Bank loans, tenants, court orders and shared wells are written here"
            ],
            [
              "Mutation numbers",
              "Each points to an entry that explains a change of name. Ask for those entries"
            ],
            [
              "Crop details",
              "Shows whether the land is really in use, and by whom"
            ]
          ]
        }
      },
      {
        "p": "Areas on this paper are in metric units. Change them to acre, guntha or square feet with the [area converter](/calculators/area-converter)."
      }
    ]
  },
  {
    "id": "buy",
    "title": "What should you check before buying land?",
    "nav": "Before you buy",
    "blocks": [
      {
        "ul": [
          "**Can you buy it?** In Maharashtra, farm land can generally be bought only by a farmer. Others need permission or non-agricultural land.",
          "**Is it non-agricultural?** To build a house, ask for the NA order and the approved layout.",
          "**Is there a loan in “other rights”?** The bank’s release must be entered before you pay in full.",
          "**Are there heirs?** A sister or a cousin left out of the sale can challenge it later.",
          "**Is there road access?** Check it on the village map and on the ground.",
          "**Do the old extracts agree?** Ask for several years, and look for sudden changes of name."
        ]
      },
      {
        "p": "After the purchase is registered, apply for mutation so that your name comes on the 7/12. Then download a fresh copy to confirm it."
      }
    ]
  },
  {
    "id": "related",
    "title": "How is 7/12 different from 8A and a property card?",
    "nav": "7/12, 8A, property card",
    "blocks": [
      {
        "table": {
          "head": [
            "Record",
            "What it covers"
          ],
          "rows": [
            [
              "7/12",
              "One piece of land: holders, rights and crops"
            ],
            [
              "8A",
              "All the land one person holds in a village"
            ],
            [
              "Property card",
              "A plot in a city survey area"
            ],
            [
              "Mutation entry (Ferfar)",
              "The reason a name or right was changed"
            ]
          ]
        }
      }
    ]
  }
];

const related = [
  [
    "Plots for sale",
    "See plots listed by owners and dealers.",
    "/plots-for-sale"
  ],
  [
    "Safety guide",
    "Scams to know before you pay.",
    "/safety-guide"
  ]
];

export default function SevenTwelvePage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["7/12 extract", PATH]]), guideLd({ path: PATH, title: TITLE, description: DESCRIPTION, updated: "2026-12-24", sources })]} />
      <DuoHero crumb="7/12 extract" Icon={FileText} eyebrow="Maharashtra land record" before="7/12 Extract Guide." highlight="Read it with ease." lead="Understanding the Saat Baara Utara, the land record you should read before buying land in Maharashtra." photo="plots" photo2="sign" card={["Owner, area, survey no.", "All on one paper"]} action={<div className="flex flex-wrap gap-3"><a href="#start" className={heroMain}>Read the guide</a><Link href="/document-check" className={heroSide}>Check my 7/12</Link></div>} />
      <GuideBody sections={sections} sources={sources} related={related} updated="24 December 2026" />
      <FaqWithGuide faqs={pageFaqs.sevenTwelve} />
      <CtaBanner />
    </>
  );
}
