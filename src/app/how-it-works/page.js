import Link from "next/link";
import { ArrowRight, Route } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { AUDIENCE, AUDIENCES, packagePath } from "@/data/packages";
import { getPackages } from "@/lib/packages";
import ToolHero from "@/components/smart/ToolHero";
import { FinalCta, Heading, Steps, Wrap, glassBtn, whiteBtn } from "@/components/packages/Sections";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";

export const revalidate = 600;
export const metadata = pageMeta("/how-it-works", {
  title: "How HomiqueGuide Works for Owners, Brokers and Builders",
  description: "From a free listing to enquiries, packages, payment, receipts and refunds: how HomiqueGuide works for owners, brokers and builders.",
});
const pay = (online) => [["You see everything first", "Price, tax, days, features, lead rules and the refund rule are on the order page before you pay."], ...(online ? [["You pay through Razorpay", "Use UPI, a card or net banking in the Razorpay window. We never see your card details and never ask for your UPI PIN or OTP."], ["The payment is confirmed", "Our server checks it with Razorpay, and the package starts right after that."]]
  : [["You pay by UPI", "Scan the QR code or use the UPI ID on your order page, then type the reference number. We never ask for your UPI PIN or OTP."], ["We check the payment", "Our team compares the reference with the bank. The package starts after that."]]), ["The days are protected", "A promotion for one property waits until the listing is live. Buying the same package again adds it after the current one ends."], ["You get a receipt", "It stays in your dashboard under Billing."], ["If something goes wrong", "Money paid for a package that did not start is found by an hourly check. You can also send us the order number."]];
const FAQS = [
  { q: "How long does a listing review take?", a: "Our team reviews each listing by hand. You can see the status in your dashboard and we notify you when it changes." },
  { q: "I paid but my package has not started. What now?", a: "Open Billing in your dashboard. Bank confirmations can take a while. If it still shows unpaid after an hour, contact us with the order number." },
  { q: "Where do I see my package leads?", a: "In your dashboard under Leads. The package page shows how many were delivered." },
  { q: "Can I change my package later?", a: "You can buy another package at any time. Each one keeps its own days and benefits." },
];
export default async function HowPage() {
  const { online } = await getPackages();
  return (
    <>
      <JsonLd data={breadcrumbLd([["How it works", "/how-it-works"]])} />
      <ToolHero crumb="How it works" Icon={Route} eyebrow="From listing to deal" before="Post. Get found." highlight="Answer and close." lead="What happens at each step, what is free, and what happens to your money if you buy a package." action={<div className="flex flex-wrap gap-3"><Link href="/post-property" className={whiteBtn}>Post free</Link><Link href="/packages" className={glassBtn}>See packages</Link></div>}>
        <ol className="space-y-2.5 text-sm text-white">{["Post with photos and price", "Our team reviews it", "People find it by city, area or map", "Enquiries reach your dashboard", "Promote it, only if you want"].map((t, i) => <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/15 px-4 py-3"><b className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-primary">{i + 1}</b>{t}</li>)}</ol>
      </ToolHero>
      {AUDIENCES.map((k, i) => <div key={k} className={i % 2 ? "[&>section]:bg-white" : ""}><Steps title={`For ${AUDIENCE[k].label.toLowerCase()}`} items={AUDIENCE[k].steps} /><p className="mx-auto -mt-8 max-w-6xl px-4 pb-10 sm:px-6"><Link href={packagePath(k)} className="inline-flex items-center gap-1 text-sm font-bold text-primary">Page for {AUDIENCE[k].noun} <ArrowRight className="h-4 w-4" /></Link></p></div>)}
      <Wrap className="border-t border-slate-100"><Heading title="What happens when you pay" text="The same rules apply to every package." /><dl className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2">{pay(online).map(([t, d]) => <div key={t} className="border-l-4 border-primary/40 pl-5"><dt className="font-extrabold text-heading">{t}</dt><dd className="mt-1 text-sm leading-6 text-body">{d}</dd></div>)}</dl></Wrap>
      <RelatedContent blog={["selling"]} />
      <FaqWithGuide faqs={FAQS} />
      <FinalCta title="Start with one listing" text="It is free and takes a few minutes."><Link href="/post-property" className={whiteBtn}>Post free <ArrowRight className="h-4 w-4" /></Link></FinalCta>
    </>
  );
}
