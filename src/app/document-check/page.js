import Link from "next/link";
import { FileSearch, ScanText, ShieldAlert, Scale } from "lucide-react";
import { JsonLd, breadcrumbLd, withSeo } from "@/lib/seo";
import { DuoHero, heroMain } from "@/components/hero/Hero";
import DocumentCheck from "@/components/smart/DocumentCheck";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/document-check", {
  title: "Free Property Document Check: 7/12, Sale Deed, Rent Agreement",
  description: "Check a 7/12 extract, sale deed, Index II or rent agreement for loan entries, disputes and name mismatch. Free, reads Hindi, Marathi and English, and works on your own device.",
});
const LOOKS = [
  [ShieldAlert, "Loans and charges", "Words like bojha, gahan, mortgage or lien that mean money may be owed on the property."],
  [Scale, "Disputes and limits", "Court orders, tenant rights, Class II land, tribal or temple land and acquisition notes."],
  [ScanText, "Names and area", "Whether the seller's name and the area you were told appear in the paper."],
];
export default function DocumentCheckPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Document check", "/document-check"]])} />
      <DuoHero crumb="Document check" Icon={FileSearch} eyebrow="Free, private, on your device" before="Paper samajh nahi aata?" highlight="Check it in a minute." lead="Take a photo of the 7/12, sale deed or rent agreement. We point out words that need a question before you pay any money." photo="sign" photo2="keys" card={["Stays on your device", "Your paper is not uploaded"]} action={<a href="#check" className={heroMain}>Check a paper</a>}>
        <p className="text-sm font-bold text-heading">Example of what it tells you</p>
        <div className="mt-3 grid grid-cols-1 gap-3 text-sm font-semibold sm:grid-cols-3"><p className="rounded-2xl bg-red-50 px-4 py-3.5 text-red-800 ring-1 ring-red-200">Loan or charge: ask the bank for a no-dues letter</p><p className="rounded-2xl bg-amber-50 px-4 py-3.5 text-amber-900 ring-1 ring-amber-200">Old paper: ask for a fresh copy</p><p className="rounded-2xl bg-emerald-50 px-4 py-3.5 text-emerald-900 ring-1 ring-emerald-200">Seller name: found in the paper</p></div>
      </DuoHero>
      <section className="bg-slate-50/70 py-12"><div className="mx-auto max-w-3xl px-4 sm:px-6"><DocumentCheck /></div></section>
      <section className="py-14"><div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">What this check looks for</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">{LOOKS.map(([I, t, d]) => <div key={t} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"><span className="inline-flex rounded-xl bg-primary-light p-3 text-primary"><I className="h-5 w-5" /></span><h3 className="mt-4 font-bold text-heading">{t}</h3><p className="mt-2 text-sm leading-6 text-body">{d}</p></div>)}</div>
        <p className="mt-6 text-sm text-body">New to land records? Read the <Link href="/7-12" className="font-bold text-primary">7/12 extract guide</Link> and the <Link href="/safety-guide" className="font-bold text-primary">safety guide</Link> first.</p>
      </div></section>
      <RelatedContent purpose="buy" blog={["buying", "rera"]} />
      <FaqWithGuide faqs={pageFaqs.documentCheck} />
    </>
  );
}
