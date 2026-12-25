import Link from "next/link";
import { Building2, Calculator, CheckCircle2, ClipboardCheck, FileSearch, Home, KeyRound, Mail, MapPinned, Mic, Phone, PhoneOff, Search, Users } from "lucide-react";
import { BRAND, JsonLd, breadcrumbLd, withSeo } from "@/lib/seo";
import { smartGet } from "@/lib/smart";
import { getPosts } from "@/lib/blog";
import { calculators } from "@/data/calculators";
import ToolHero from "@/components/smart/ToolHero";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const revalidate = 600;
export const metadata = withSeo("/about-us", {
  title: "About Us: Who We Are and How We Check Listings",
  description: "HomiqueGuide is an Indian property platform to find homes to buy or rent, post property free, and use clear guides and calculators. See how we check listings.",
});

const DO = [
  { Icon: Search, title: "Find a home", text: "Search by city, by map or by saying what you want in your own words.", href: "/properties", link: "See properties" },
  { Icon: Mic, title: "Post a property free", text: "Fill a short form or just talk. Buyers and tenants then contact you directly.", href: "/post-property", link: "Post property" },
  { Icon: Calculator, title: "Know the full cost", text: "EMI, stamp duty for every state, rent cost, yield and more.", href: "/calculators", link: "Open calculators" },
  { Icon: FileSearch, title: "Understand the papers", text: "Guides to 7/12, RERA and agreements, plus a first check of your document.", href: "/document-check", link: "Check a paper" },
];
const STEPS = [
  { Icon: ClipboardCheck, title: "The lister gives details", text: "Photos, price, size, area and approvals, with a mobile number we can reach." },
  { Icon: CheckCircle2, title: "Our team reviews it", text: "Every listing is looked at before it goes live. Unclear or repeated ones are sent back." },
  { Icon: Users, title: "You talk directly", text: "You contact the owner, agent or builder. We do not charge you brokerage." },
  { Icon: PhoneOff, title: "Wrong listing? Report it", text: "Each page has a report button, and our team looks at the report." },
];
const FOR = [[Home, "Buyers and tenants", "Free search, saved homes, visit booking and alerts."], [KeyRound, "Owners", "Free listing and enquiries in one dashboard."], [Building2, "Dealers and builders", "Many listings, projects and leads in one place."]];

export default async function AboutPage() {
  const [live, posts] = await Promise.all([smartGet("/places/live", 600), getPosts().catch(() => [])]);
  const homes = (live?.data || []).reduce((n, c) => n + c.listings, 0);
  const stats = [[homes, homes === 1 ? "live listing" : "live listings"], [calculators.length, "free calculators"], [posts.length, "guides to read"], ["3,700+", "towns you can search"]].filter(([n]) => n);
  return (
    <>
      <JsonLd data={[{ "@type": "AboutPage", name: "About HomiqueGuide", url: "https://homiqueguide.com/about-us", about: { "@id": "https://homiqueguide.com/#organization" } }, breadcrumbLd([["About Us", "/about-us"]])]} />
      <ToolHero crumb="About us" Icon={MapPinned} eyebrow="HomiqueGuide India" before="Buying or renting a home" highlight="should feel clear, not scary." lead="We bring listings, prices, maps, calculators and plain guides together, so you can decide with facts and speak to the lister yourself." action={<div className="flex flex-wrap gap-3"><Link href="/properties" className="btn-shine inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary">See properties</Link><Link href="/contact-us" className="inline-flex rounded-xl bg-white/15 px-5 py-3 text-sm font-bold ring-1 ring-white/30 hover:bg-white/25">Contact us</Link></div>}>
        <dl className="grid grid-cols-2 gap-3">{stats.map(([n, l]) => <div key={l} className="flex flex-col-reverse justify-end rounded-2xl bg-white/15 p-5 ring-1 ring-white/15"><dt className="text-sm text-white/80">{l}</dt><dd className="text-3xl font-extrabold text-white">{n}</dd></div>)}</dl>
      </ToolHero>

      <section className="py-14 md:py-20"><div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center"><h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">Why we built it</h2><p className="mt-4 text-[17px] leading-8 text-body">A home is the biggest payment most families ever make, yet prices, papers and charges are often hard to understand. HomiqueGuide explains them in simple words, shows real listings, and lets owners, dealers and builders post without a fee.</p></div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{DO.map(({ Icon, title, text, href, link }) => <li key={title}><Link href={href} className="group flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/25 transition group-hover:-rotate-6"><Icon className="h-6 w-6" /></span><h3 className="mt-4 text-lg font-bold text-heading">{title}</h3><p className="mt-1.5 text-sm leading-6 text-body">{text}</p><span className="mt-auto pt-4 text-sm font-bold text-primary group-hover:underline">{link}</span></Link></li>)}</ul>
      </div></section>

      <section className="bg-slate-50 py-14 md:py-20"><div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">How a listing reaches you</h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{STEPS.map(({ Icon, title, text }, i) => <li key={title} className="relative rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100"><span className="absolute right-5 top-4 text-4xl font-extrabold text-primary/10">{i + 1}</span><Icon className="h-8 w-8 text-primary" /><h3 className="mt-4 font-bold text-heading">{title}</h3><p className="mt-1.5 text-sm leading-6 text-body">{text}</p></li>)}</ol>
        <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">Our review does not replace a lawyer. Always visit the property and have the ownership papers checked before you pay. <Link href="/safety-guide" className="font-bold underline">Read the safety guide</Link></p>
      </div></section>

      <section className="py-14 md:py-20"><div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div><h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">Who it is for</h2><ul className="mt-6 space-y-4">{FOR.map(([Icon, t, d]) => <li key={t} className="flex items-start gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary"><Icon className="h-5 w-5" /></span><span><span className="block font-bold text-heading">{t}</span><span className="block text-sm leading-6 text-body">{d}</span></span></li>)}</ul></div>
        <div className="rounded-3xl bg-gradient-to-br from-brand-deep to-primary p-7 text-white shadow-xl shadow-primary/25"><h2 className="text-xl font-extrabold !text-white">Speak to us</h2><p className="mt-2 text-sm text-white/85">Questions, feedback or a partnership idea are all welcome.</p><a href={`tel:${BRAND.tel}`} className="mt-5 flex items-center gap-3 rounded-2xl bg-white/15 p-4 font-bold ring-1 ring-white/15 hover:bg-white/25"><Phone className="h-5 w-5" /> {BRAND.phone}</a><a href={`mailto:${BRAND.email}`} className="mt-3 flex items-center gap-3 break-all rounded-2xl bg-white/15 p-4 font-bold ring-1 ring-white/15 hover:bg-white/25"><Mail className="h-5 w-5 shrink-0" /> {BRAND.email}</a></div>
      </div></section>
      <RelatedContent blog={["buying"]} />
      <FaqWithGuide faqs={pageFaqs.about} />
    </>
  );
}
