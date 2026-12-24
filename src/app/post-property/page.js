import { withSeo } from "@/lib/seo";
import Link from "next/link";
import { UserPlus, ClipboardList, ShieldCheck, Users, Mic, ArrowRight, Check, Megaphone } from "lucide-react";
import { PhotoHero } from "@/components/hero/Hero";
import RelatedContent from "@/components/related/RelatedContent";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import PostPropertyGate from "@/components/property/PostPropertyGate";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/post-property", {
  title: "Post Property Free: Sell or Rent Out",
  description:
    "Post your flat, house, plot or commercial property for free on HomiqueGuide. Add photos and details in minutes and reach buyers and tenants across India.",
});

const STEPS = [
  { Icon: UserPlus, title: "Create a free account", text: "Sign up as an owner, agent or builder with your mobile number." },
  { Icon: ClipboardList, title: "Add your property", text: "Type, location, price and photos in a few quick steps. Add more details whenever you like." },
  { Icon: ShieldCheck, title: "Quick review", text: "Our team checks every listing before it goes live, so buyers can trust it." },
  { Icon: Users, title: "Get enquiries", text: "Buyer enquiries and site-visit requests reach your dashboard, with calls and WhatsApp a tap away." },
];

export default function PostPropertyPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Post property", "/post-property"]])} />
      <PhotoHero crumb="Post property" Icon={Megaphone} eyebrow="Free for owners, dealers and builders" before="Sell or rent out your property," highlight="free of charge" lead="Fill a short form, add photos and choose who you want: family, boys, girls or a company. Enquiries come to your own dashboard." photo="white" action={<PostPropertyGate />} items={["Flat, house, plot, shop, office or project", "Approvals and RERA shown as badges", "Edit, pause or delete any time", "Direct calls, no brokerage to us"].map((t) => [Check, t])} />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/list-property-with-ai" className="group flex items-center gap-4 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary-light to-white p-5 transition hover:border-primary hover:shadow-md">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white"><Mic className="h-5 w-5" /></span>
            <span className="flex-1">
              <span className="block font-bold text-heading">New: list your property by voice</span>
              <span className="block text-sm text-body">Talk in Hindi or English instead of filling a form.</span>
            </span>
            <ArrowRight className="h-5 w-5 text-primary transition group-hover:translate-x-1" />
          </Link>
          <h2 className="mb-4 mt-12 text-center text-lg font-bold text-heading">How it works</h2>
          <ol className="grid gap-4 sm:grid-cols-2">
            {STEPS.map(({ Icon, title, text }, i) => (
              <li key={title} className="flex gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-primary">Step {i + 1}</p>
                  <h3 className="font-semibold text-heading">{title}</h3>
                  <p className="mt-1 text-sm text-body">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <RelatedContent blog={["selling", "buying"]} />
      <FaqWithGuide faqs={pageFaqs.postProperty} />
    </>
  );
}
