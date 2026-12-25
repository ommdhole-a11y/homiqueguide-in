import Link from "next/link";
import { ArrowRight, Building2, FileWarning, Headset, Mail, MessageCircle, Phone, Plus, UserRound } from "lucide-react";
import { BRAND, JsonLd, breadcrumbLd, withSeo } from "@/lib/seo";
import ToolHero from "@/components/smart/ToolHero";
import ContactForm from "@/components/forms/ContactForm";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const revalidate = 600;
export const metadata = withSeo("/contact-us", {
  title: "Contact Us: Call, WhatsApp or Email",
  description: "Contact HomiqueGuide by phone or WhatsApp at +91 8878025649 or email contact@homiqueguide.com for property questions, listing help, partnerships or feedback.",
});

const WA = `https://wa.me/${BRAND.tel.slice(1)}`;
const WAYS = [
  { Icon: Phone, label: "Call us", value: BRAND.phone, href: `tel:${BRAND.tel}`, tone: "from-violet-500 to-indigo-600" },
  { Icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: WA, tone: "from-emerald-500 to-green-600" },
  { Icon: Mail, label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}`, tone: "from-amber-500 to-orange-600" },
];
const QUICK = [
  { Icon: Plus, title: "Post a property", text: "Opens the free listing form.", href: "/post-property" },
  { Icon: Building2, title: "I am a dealer or builder", text: "See how to list many properties.", href: "/for-dealers-builders" },
  { Icon: FileWarning, title: "Report a wrong listing", text: "Use “Report” on the listing page, or tell us here.", href: "/safety-guide" },
  { Icon: UserRound, title: "Learn about us", text: "Who we are and how listings are checked.", href: "/about-us" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[{ "@type": "ContactPage", name: "Contact HomiqueGuide", url: "https://homiqueguide.com/contact-us", about: { "@id": "https://homiqueguide.com/#organization" } }, breadcrumbLd([["Contact Us", "/contact-us"]])]} />
      <ToolHero crumb="Contact us" Icon={Headset} eyebrow="Real people, no call centre menu" before="Need help with a property?" highlight="Talk to us." lead="Buying, renting, posting a listing or a problem with your account: call, message or write, whichever is easier for you." action={<div className="flex flex-wrap gap-3"><a href={`tel:${BRAND.tel}`} className="btn-shine inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary"><Phone className="h-4 w-4" /> Call {BRAND.phone}</a><a href="#message" className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-5 py-3 text-sm font-bold ring-1 ring-white/30 hover:bg-white/25">Write a message</a></div>}>
        <ul className="space-y-3">{WAYS.map(({ Icon, label, value, href, tone }) => <li key={label}><a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="group flex items-center gap-4 rounded-2xl bg-white/15 p-4 ring-1 ring-white/15 transition hover:bg-white/25"><span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tone} text-white shadow-lg transition group-hover:scale-110`}><Icon className="h-6 w-6" /></span><span className="min-w-0"><span className="block text-xs text-white/75">{label}</span><span className="block break-words text-base font-bold text-white">{value}</span></span></a></li>)}</ul>
      </ToolHero>
      <section id="message" className="scroll-mt-20 bg-slate-50/70 py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8"><h2 className="text-2xl font-extrabold tracking-tight text-heading">Send us a message</h2><p className="mb-6 mt-1 text-sm text-body">It reaches our team directly.</p><ContactForm /></div>
          <div className="space-y-3">
            <h2 className="mb-4 text-lg font-extrabold text-heading">Maybe you are looking for this</h2>
            {QUICK.map(({ Icon, title, text, href }) => <Link key={title} href={href} className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white"><Icon className="h-5 w-5" /></span><span className="min-w-0 flex-1"><span className="block font-bold text-heading">{title}</span><span className="block text-sm text-body">{text}</span></span><ArrowRight className="h-4 w-4 text-primary transition group-hover:translate-x-1" /></Link>)}
          </div>
        </div>
      </section>
      <RelatedContent blog={["buying", "renting"]} />
      <FaqWithGuide faqs={pageFaqs.contact} />
    </>
  );
}
