import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { getPackages } from "@/lib/packages";
import { packagePath } from "@/data/packages";
import ToolHero from "@/components/smart/ToolHero";
import AdvertiseSelector from "@/components/packages/AdvertiseSelector";
import PackageForm from "@/components/packages/PackageForm";
import Reveal from "@/components/home/Reveal";
import { Benefits, Categories, CrmPreview, FinalCta, Heading, Steps, Wrap, glassBtn, whiteBtn } from "@/components/packages/Sections";
import FaqWithGuide from "@/components/faq/FaqWithGuide";

export const dynamic = "force-dynamic";
export const metadata = pageMeta("/advertise-with-us", {
  title: "Advertise Your Property and Grow Your Business",
  description: "Connect with property seekers, promote your listings and grow your real estate business with HomiqueGuide. For owners, brokers, builders and channel partners.",
});
const BENEFITS = [["shield", "Listings people can trust", "Our team reviews each listing before it goes live, so your property sits next to real ones."], ["inbox", "Enquiries with a name", "Each enquiry has a name and number and stays in your dashboard."], ["home", "Found by city and area", "Search, city pages, locality reports and the map all lead to your listing."], ["bell", "Reminders to follow up", "Set the next call or visit and get a reminder."], ["chart", "Numbers you can check", "See views and enquiries for every listing."], ["free", "No cost to start", "Post first. Pay only if you want more reach."]];
const SOLUTIONS = [["Featured property", "Your listing appears before others in search and carries a Featured label."], ["Broker lead packages", "A stated number of leads with a CRM to follow them up."], ["Project pages", "Floor plans, unit types, approvals and RERA number on one page."], ["Your own broker page", "One link with your name and all your live listings."], ["Partner referrals", "Send business to HomiqueGuide and track each referral."]];
const WHY = [["Buyers never pay us", "Nobody has to pay to contact you, so more people do."], ["Clear prices", "You see the price, tax, days and refund rule before you pay."], ["No auto-renewal", "Each package is one payment. You decide what comes next."], ["No false promises", "We tell you what a package covers. We never promise a sale or a rank."]];
const FAQS = [
  { q: "Who can advertise on HomiqueGuide?", a: "Property owners, brokers and agents, builders and developers, and channel partners. Each group has its own page and packages." },
  { q: "Can I list without paying?", a: "Yes. Posting a property or project is free. A package is always optional." },
  { q: "How are listings checked?", a: "Our team reviews each listing before it goes live. Buyers should still check the documents themselves before paying anyone." },
  { q: "Will I surely sell or rent my property?", a: "No one can promise that. We help more people see your property and make it easy to answer them. The result depends on the price, the property and demand in your area." },
  { q: "What happens after I ask for a callback?", a: "Our team gets your request and calls or emails you. We use your details only for this request." },
];

export default async function AdvertisePage() {
  const { plans } = await getPackages();
  const brokers = plans.filter((p) => p.audience === "agent" && p.price > 0);
  return (
    <>
      <JsonLd data={breadcrumbLd([["Advertise with us", "/advertise-with-us"]])} />
      <ToolHero bare crumb="Advertise with us" Icon={Megaphone} eyebrow="Owners, brokers, builders and partners" before="Advertise Your Property &" highlight="Grow Your Real Estate Business" lead="Connect with genuine property seekers, promote your listings and grow your real estate business with HomiqueGuide." action={<div className="flex flex-wrap gap-3"><Link href="/post-property" className={whiteBtn}>Post free</Link><a href="#callback" className={glassBtn}>Request a callback</a></div>}>
        <AdvertiseSelector />
      </ToolHero>
      <Benefits title="What you get from day one" items={BENEFITS} />
      <Wrap className="bg-slate-50">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <Heading title="Ways to advertise" text="Use one, or start free and add more later." />
          <ul className="divide-y divide-slate-200">{SOLUTIONS.map(([t, d], i) => <Reveal as="li" key={t} delay={i * 50} className="grid gap-1 py-5 first:pt-0 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6"><h3 className="font-extrabold text-heading">{t}</h3><p className="text-sm leading-6 text-body">{d}</p></Reveal>)}</ul>
        </div>
      </Wrap>
      <Categories title="Choose your page" text="Packages, prices and answers for your kind of work." plans={plans} />
      <CrmPreview />
      <Wrap>
        <Heading title="Why choose HomiqueGuide" />
        <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">{WHY.map(([t, d], i) => <Reveal key={t} delay={i * 60} className="border-l-4 border-primary pl-5"><dt className="text-lg font-extrabold text-heading">{t}</dt><dd className="mt-1 leading-7 text-body">{d}</dd></Reveal>)}</dl>
      </Wrap>
      <Steps title="Three steps to start" items={[["Tell us who you are", "Owner, broker, builder or partner."], ["Post or pick a package", "Listing is free. Compare packages if you want more."], ["Answer your enquiries", "Everything arrives in one dashboard."]]} />
      {brokers.length > 0 && <Wrap><div className="flex flex-wrap items-end justify-between gap-4"><Heading title="Broker packages at a glance" text={brokers.every((p) => p.gstRate > 0 && p.gstInclusive) ? "GST is included in these prices." : "One payment. The price you see is the price you pay."} /><Link href={packagePath("agent")} className="inline-flex items-center gap-1 text-sm font-bold text-primary">All details <ArrowRight className="h-4 w-4" /></Link></div>
        <ul className="mt-8 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200 bg-white">{brokers.map((p) => <li key={p.code}><Link href={`${packagePath("agent")}#packages`} className="grid grid-cols-2 items-center gap-2 px-6 py-5 transition hover:bg-primary-light sm:grid-cols-4"><span className="font-extrabold text-heading">{p.name}</span><span className="text-right font-extrabold text-primary sm:text-left">₹{p.price.toLocaleString("en-IN")}</span><span className="text-sm text-body">{p.leads} leads</span><span className="text-right text-sm text-body">{p.durationDays} days</span></Link></li>)}</ul>
      </Wrap>}
      <Wrap id="callback" className="bg-slate-50"><div className="mx-auto max-w-3xl rounded-3xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8"><h2 className="text-2xl font-extrabold text-heading">Request a callback</h2><p className="mb-6 mt-1 text-sm text-body">Leave your details and our team will contact you.</p><PackageForm /></div></Wrap>
      <FaqWithGuide faqs={FAQS} />
      <FinalCta title="Your next buyer may be searching now" text="Put your property in front of them. Posting is free."><Link href="/post-property" className={whiteBtn}>Post free <ArrowRight className="h-4 w-4" /></Link><Link href="/packages" className={glassBtn}>See packages</Link></FinalCta>
    </>
  );
}
