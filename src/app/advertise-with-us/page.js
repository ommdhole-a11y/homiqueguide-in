import Link from "next/link";
import { ArrowRight, CalendarCheck, ChevronRight, PhoneCall, UserPlus } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { getPackages } from "@/lib/packages";
import { AUDIENCE, AUDIENCES, packagePath } from "@/data/packages";
import AdvertiseSelector from "@/components/packages/AdvertiseSelector";
import PackageForm from "@/components/packages/PackageForm";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { HeroScene, Person } from "@/components/packages/People";
import { ICONS } from "@/components/packages/icons";

export const dynamic = "force-dynamic";
export const metadata = pageMeta("/advertise-with-us", {
  title: "Advertise Your Property and Grow Your Business",
  description: "Connect with property seekers, promote your listings and grow your real estate business with HomiqueGuide. For owners, brokers, builders and channel partners.",
});
// Kept plain on purpose: white and light grey, colour only in the characters and the main buttons.
const TINT = { owner: "bg-[#FBEDE6]", agent: "bg-[#E5F0EB]", developer: "bg-[#FDF3DC]", partner: "bg-[#F3EAE4]" };
const STEPS = [["Post your property", "Add photos, price and location. It is free."], ["We review it", "Our team checks the listing before buyers see it."], ["Answer your enquiries", "Names and numbers arrive in your dashboard."], ["Promote if you want", "Pick a package only when you need more reach."]];
const BENEFITS = [["shield", "Reviewed listings", "Your property sits next to listings our team has checked."], ["inbox", "Enquiries with a name", "Each one has a name and number, and stays in your dashboard."], ["home", "Found by city and area", "Search, city pages, locality reports and the map lead to it."], ["bell", "Follow-up reminders", "Set the next call or visit and get reminded."], ["chart", "Numbers you can check", "See views and enquiries for every listing."], ["free", "Free to start", "Pay only if you want more people to see it."]];
const SOLUTIONS = [["Featured property", "Your listing appears before others in search with a Featured label.", "Owners, brokers"], ["Lead packages", "A stated number of leads, with a board to follow them up.", "Brokers"], ["Project pages", "Floor plans, unit types, approvals and RERA number on one page.", "Builders"], ["Your own broker page", "One link with your name and all your live listings.", "Brokers"], ["Partner referrals", "Send business to HomiqueGuide and track each referral.", "Partners"]];
const BOARD = [[UserPlus, "New", [["2 BHK, Baner", "Budget ₹85 lakh"], ["Shop, Wakad", "To rent"]]], [PhoneCall, "Contacted", [["3 BHK, Hinjewadi", "Call again on Friday"]]], [CalendarCheck, "Site visit", [["Plot, Talegaon", "Saturday, 11 am"]]]];
const WHY = [["Buyers never pay us", "Nobody has to pay to contact you."], ["One clear price", "You see the price, days and refund rule before you pay."], ["No auto-renewal", "Each package is one payment. You decide what comes next."], ["No false promises", "We never promise a sale or a rank."]];
const FAQS = [
  { q: "Who can advertise on HomiqueGuide?", a: "Property owners, brokers and agents, builders and developers, and channel partners. Each group has its own page and packages." },
  { q: "Can I list without paying?", a: "Yes. Posting a property or project is free. A package is always optional." },
  { q: "How are listings checked?", a: "Our team reviews each listing before it goes live. Buyers should still check the documents themselves before paying anyone." },
  { q: "Will I surely sell or rent my property?", a: "No one can promise that. We help more people see your property and make it easy to answer them. The result depends on the price, the property and demand in your area." },
  { q: "What happens after I ask for a callback?", a: "Our team gets your request and calls or emails you. We use your details only for this request." },
];

const Section = ({ id, grey, children }) => <section id={id} className={`scroll-mt-20 py-12 md:py-16 ${grey ? "bg-slate-50" : "bg-white"}`}><div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div></section>;
const Title = ({ children, text }) => <div className="max-w-2xl"><h2 className="text-balance text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">{children}</h2>{text && <p className="mt-2 leading-7 text-body">{text}</p>}</div>;
const main = "inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-primary-hover";
const plain = "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-heading transition hover:border-slate-500";
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

export default async function AdvertisePage() {
  const { plans } = await getPackages();
  const paid = (k) => plans.filter((p) => p.audience === k && p.price > 0);
  const tables = [["agent", "For brokers and agents"], ["developer", "For builders and developers"]].map(([k, t]) => [k, t, paid(k)]).filter(([, , list]) => list.length);
  return (
    <>
      <JsonLd data={breadcrumbLd([["Advertise with us", "/advertise-with-us"]])} />
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-6xl items-end gap-6 px-4 pt-5 sm:px-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="md:self-center md:pb-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-muted"><Link href="/" className="hover:text-heading">Home</Link><ChevronRight className="h-3.5 w-3.5" /><span className="text-heading">Advertise with us</span></nav>
            <h1 className="mt-4 text-balance text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl">Advertise your property and grow your business</h1>
            <p className="mt-3 max-w-xl leading-7 text-body">Reach people who are looking for a home, shop or plot in your city. For owners, brokers, builders and partners.</p>
            <div className="mt-5 flex flex-wrap gap-3"><Link href="/post-property" className={main}>Post free <ArrowRight className="h-4 w-4" /></Link><a href="#callback" className={plain}>Request a callback</a></div>
          </div>
          <HeroScene className="mx-auto block w-full max-w-[21rem] md:max-w-[27rem]" />
        </div>
      </section>

      <Section id="categories">
        <Title text="Each page has the packages, prices and answers for your kind of work.">Who are you advertising as?</Title>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {AUDIENCES.map((k) => { const prices = paid(k).map((p) => p.price); return (
            <li key={k}><Link href={packagePath(k)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-400 hover:shadow-lg hover:shadow-slate-900/5">
              <span className={`block px-4 pt-5 ${TINT[k]}`}><Person who={k} className="mx-auto block h-32 sm:h-40" /></span>
              <span className="flex flex-1 flex-col p-4 sm:p-5">
                <span className="text-base font-extrabold leading-snug text-heading sm:text-lg">{AUDIENCE[k].label}</span>
                <span className="mt-1 hidden text-sm leading-6 text-body sm:block">{AUDIENCE[k].tagline}</span>
                <span className="mt-auto flex items-center justify-between gap-2 pt-3 text-sm font-bold text-heading"><span>{prices.length ? `From ${rupees(Math.min(...prices))}` : k === "developer" ? "Written quote" : k === "partner" ? "Free to join" : "Free to start"}</span><ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" /></span>
              </span>
            </Link></li>
          ); })}
        </ul>
      </Section>

      <Section grey>
        <Title>How it works</Title>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{STEPS.map(([t, d], i) => <li key={t} className="flex gap-4 lg:block"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-heading font-extrabold text-heading">{i + 1}</span><div className="lg:mt-4"><h3 className="font-bold text-heading">{t}</h3><p className="mt-1 text-sm leading-6 text-body">{d}</p></div></li>)}</ol>
      </Section>

      <Section>
        <Title>What you get with every listing</Title>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{BENEFITS.map(([k, t, d]) => { const Icon = ICONS[k]; return <li key={t} className="flex gap-4 border-t border-slate-200 py-5"><Icon aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-heading" /><div><h3 className="font-bold text-heading">{t}</h3><p className="mt-1 text-sm leading-6 text-body">{d}</p></div></li>; })}</ul>
      </Section>

      <Section grey>
        <Title text="Use one, or start free and add more later.">Ways to advertise</Title>
        <ul className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">{SOLUTIONS.map(([t, d, who]) => <li key={t} className="grid gap-1 px-5 py-4 sm:grid-cols-[190px_minmax(0,1fr)_140px] sm:items-center sm:gap-6"><h3 className="font-bold text-heading">{t}</h3><p className="text-sm leading-6 text-body">{d}</p><p className="text-sm text-muted sm:text-right">{who}</p></li>)}</ul>
      </Section>

      {tables.length > 0 && (
        <Section id="prices">
          <Title text="One payment. The price you see is the final price.">Prices at a glance</Title>
          <div className={`mt-8 grid items-start gap-6 ${tables.length > 1 ? "lg:grid-cols-2" : ""}`}>
            {tables.map(([k, title, list]) => (
              <div key={k} className="overflow-hidden rounded-2xl border border-slate-200">
                <h3 className="border-b border-slate-200 bg-slate-50 px-5 py-4 font-extrabold text-heading">{title}</h3>
                <ul className="divide-y divide-slate-100">{list.map((p) => <li key={p.code} className="flex items-center justify-between gap-4 px-5 py-4"><div><p className="font-bold text-heading">{p.name}</p><p className="text-sm text-body">{p.durationDays} days{p.leads ? `, ${p.leads} leads` : ""}</p></div><p className="text-lg font-extrabold text-heading">{rupees(p.price)}</p></li>)}</ul>
                <Link href={`${packagePath(k)}#packages`} className="flex items-center justify-between border-t border-slate-200 px-5 py-4 text-sm font-bold text-heading hover:bg-slate-50">See what is included <ArrowRight className="h-4 w-4" /></Link>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section id="find" grey>
        <Title text="Tell us what you want to do and we open the right page for you.">Find the right package</Title>
        <div className="mt-8"><AdvertiseSelector /></div>
      </Section>

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-12">
          <Title text="Open a lead to call, add a note, set the next follow-up or book a visit. You can also download your leads as a spreadsheet.">All your leads on one board</Title>
          <figure className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="grid gap-3 sm:grid-cols-3">{BOARD.map(([Icon, name, cards]) => <div key={name}><p className="flex items-center gap-2 text-sm font-bold text-heading"><Icon className="h-4 w-4 text-muted" /> {name}</p><div className="mt-2 space-y-2">{cards.map(([t, d]) => <div key={t} className="rounded-xl border border-slate-200 bg-white p-3"><p className="text-sm font-bold text-heading">{t}</p><p className="mt-0.5 text-xs text-muted">{d}</p></div>)}</div></div>)}</div>
            <figcaption className="mt-3 text-xs text-muted">Example entries, to show how the lead board works.</figcaption>
          </figure>
        </div>
      </Section>

      <Section grey>
        <Title>Why choose HomiqueGuide</Title>
        <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">{WHY.map(([t, d]) => <div key={t}><dt className="font-extrabold text-heading">{t}</dt><dd className="mt-1 text-sm leading-6 text-body">{d}</dd></div>)}</dl>
      </Section>

      <Section id="callback">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-12">
          <div>
            <Title text="Not sure what fits? Leave your details and our team will contact you.">Request a callback</Title>
            <div className="mt-6 hidden rounded-2xl bg-[#FDF3DC] px-6 pt-6 lg:block"><Person who="support" className="mx-auto block h-52" /></div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"><PackageForm /></div>
        </div>
      </Section>
      <FaqWithGuide faqs={FAQS} className="bg-slate-50" />
    </>
  );
}
