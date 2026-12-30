import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Star } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { getPackages } from "@/lib/packages";
import { AUDIENCE, AUDIENCES, packagePath } from "@/data/packages";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import Hoarding from "@/components/advertise/Hoarding";
import Journey from "@/components/advertise/Journey";
import LeadBoard from "@/components/advertise/LeadBoard";
import EnquiryTabs from "@/components/advertise/EnquiryTabs";
import Stage from "@/components/advertise/Stage";
import Numbers from "@/components/advertise/Numbers";
import { H2, rupees, wrap } from "@/components/advertise/ui";
import "./advertise.css";

export const dynamic = "force-dynamic";
export const metadata = pageMeta("/advertise-with-us", {
  title: "Advertise Your Property and Grow Your Business",
  description: "Connect with property seekers, promote your listings and grow your real estate business with HomiqueGuide. For owners, brokers and builders.",
});
const PHOTO = { owner: "/advertise/couple-520.webp", agent: "/advertise/agent-460.webp", developer: "/advertise/homes-900.webp" };
const BENEFITS = [["Reviewed listings", "Your property sits next to listings our team has checked."], ["Enquiries with a name", "Each one has a name and number, and stays in your dashboard."], ["Found by city and area", "Search, city pages, locality reports and the map lead to it."], ["Follow-up reminders", "Set the next call or visit and get reminded."], ["Numbers you can check", "See views and enquiries for every listing."], ["Free to start", "Pay only if you want more people to see it."]];
const WHY = [["Buyers never pay us", "Nobody has to pay to contact you."], ["One clear price", "You see the price, days and refund rule before you pay."], ["No auto-renewal", "Each package is one payment. You decide what comes next."], ["No false promises", "We never promise a sale or a rank."]];
const FAQS = [
  { q: "Who can advertise on HomiqueGuide?", a: "Property owners, brokers and agents, and builders and developers. Each group has its own page and packages." },
  { q: "Can I list without paying?", a: "Yes. Posting a property or project is free. A package is always optional." },
  { q: "How are listings checked?", a: "Our team reviews each listing before it goes live. Buyers should still check the documents themselves before paying anyone." },
  { q: "Will I surely sell or rent my property?", a: "No one can promise that. We help more people see your property and make it easy to answer them. The result depends on the price, the property and demand in your area." },
  { q: "What happens after I ask for a callback?", a: "Our team gets your request and calls or emails you. We use your details only for this request." },
];

// Small drawings of what each way to advertise looks like on the site.
const Row = ({ top }) => <span className={`adv-row ${top ? "adv-row-top" : ""}`}><i /><span><b /><b /></span>{top && <em><Star className="h-2.5 w-2.5 fill-current" /> Featured</em>}</span>;
const WAYS = [
  ["Featured property", "Your listing appears before others in search with a Featured label.", "Owners and brokers", "bg-[#F1F2F7]", <span key="v" className="adv-rows"><Row top /><Row /><Row /></span>],
  ["Lead packages", "A stated number of leads, with a board to follow them up.", "Brokers", "bg-[#F1F2F8]", <span key="v" className="adv-dots">{Array.from({ length: 20 }, (_, i) => <i key={i} style={{ "--i": i }} />)}</span>],
  ["Project pages", "Floor plans, unit types, approvals and RERA number on one page.", "Builders", "bg-[#F1F2F7]", <svg key="v" viewBox="0 0 160 110" className="adv-plan"><path pathLength="1" d="M8 8h144v94H92M70 102H8V8" /><path pathLength="1" d="M8 58h40M66 58h20V8M86 58v14M86 46h28M132 46h20" /><path pathLength="1" d="M70 102a22 22 0 0 1 22-22v22" /></svg>],
  ["Your own broker page", "One link with your name and all your live listings.", "Brokers", "bg-[#F1F2F7]", <span key="v" className="adv-page"><b><i /> Your name</b><span><i /><i /><i /></span></span>],
];

export default async function AdvertisePage() {
  const { plans } = await getPackages();
  const paid = (k) => plans.filter((p) => p.audience === k && p.price > 0);
  const tables = [["agent", "Brokers and agents"], ["developer", "Builders and developers"]].map(([k, t]) => [k, t, paid(k)]).filter(([, , list]) => list.length);
  return (
    <div className="adv">
      <JsonLd data={breadcrumbLd([["Advertise with us", "/advertise-with-us"]])} />
      <noscript><style dangerouslySetInnerHTML={{ __html: `.adv [class*="opacity-0"],.adv .faq-hello{opacity:1!important;transform:none!important;grid-template-rows:1fr!important}` }} /></noscript>

      <section className="adv-sky">
        <svg aria-hidden="true" className="adv-skyline" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="adv-g" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" stopColor="#d9dbe8" /><stop offset="1" stopColor="#eef0f6" /></linearGradient></defs><path fill="url(#adv-g)" d="M0 220V120h70V80h60v50h50V60h22V44h30v16h22v90h60V96h80v40h46V70h64v66h50v-30h90v44h56V84h30V62h40v22h28v66h72v-44h84v30h54V74h66v62h48V50h24V34h26v16h24v88h66v-34h72v28h56V92h60v128z" /></svg>
        <div className={`${wrap} relative grid grid-cols-1 gap-x-8 pt-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]`}>
          <div className="lg:pb-28 lg:pt-14">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-slate-700 lg:absolute lg:top-5"><Link href="/" className="hover:underline">Home</Link><ChevronRight className="h-3.5 w-3.5" /><span className="font-semibold text-heading">Advertise with us</span></nav>
            <h1 className="mt-4 text-balance text-[2.35rem] font-extrabold leading-[1.04] tracking-[-0.035em] !text-brand-deep sm:text-5xl lg:mt-0 lg:text-[3.9rem]">Advertise <br className="hidden lg:block" />your property <br className="hidden lg:block" />and <span className="adv-glow">grow <br className="hidden lg:block" />your business</span></h1>
            <p className="mt-4 max-w-md text-balance text-base leading-7 text-slate-700 sm:text-lg">Reach people looking for a home, shop or plot in your city.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/post-property" className="adv-cta group">Post free <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" /></Link>
              <a href="#callback" className="inline-flex min-h-[3.25rem] items-center rounded-2xl border-2 border-brand-deep/60 px-4 font-bold text-brand-deep transition hover:bg-brand-deep sm:px-5 hover:text-white">Request a callback</a>
            </div>
          </div>
          <Hoarding />
        </div>
      </section>

      <section id="categories" className="scroll-mt-20 py-12 md:py-20">
        <div className={wrap}>
          <H2>Who are you advertising as?</H2>
          <ul className="mt-6 border-b border-slate-200 md:mt-10">
            {AUDIENCES.map((k) => { const prices = paid(k).map((p) => p.price); return (
              <li key={k} className="border-t border-slate-200"><Link href={packagePath(k)} className="adv-who group">
                <span className={`adv-thumb adv-thumb-${k}`}><img src={PHOTO[k]} alt="" loading="lazy" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl lg:text-4xl">{AUDIENCE[k].label}</span>
                  <span className="adv-soft mt-1 hidden text-base sm:block">{AUDIENCE[k].tagline}</span>
                  <span className="adv-soft mt-1 block text-sm font-semibold sm:hidden">{prices.length ? `From ${rupees(Math.min(...prices))}` : "Free to start"}</span>
                </span>
                <span className="hidden text-lg font-bold sm:block">{prices.length ? `From ${rupees(Math.min(...prices))}` : k === "developer" ? "Written quote" : "Free to start"}</span>
                <span className="adv-go"><ArrowRight className="h-5 w-5" /></span>
              </Link></li>
            ); })}
          </ul>
          <p className="mt-5 text-body">Not sure? <a href="#find" className="font-bold text-primary underline underline-offset-4">Find the right package</a></p>
        </div>
      </section>

      <section className="pb-14 md:pb-24"><div className={wrap}><H2>How it works</H2><Journey /></div></section>

      <section className="overflow-hidden bg-[#F3F4F8]">
        <div className={`${wrap} grid grid-cols-1 gap-x-12 lg:grid-cols-[minmax(0,1fr)_300px]`}>
          <div className="pb-12 pt-12 md:pb-20 md:pt-20">
            <H2 text="Call, add a note, set the next follow-up or book a visit. You can also download your leads as a spreadsheet.">All your leads on one board</H2>
            <LeadBoard />
          </div>
          <Stage className="adv-agent hidden self-end lg:block"><img src="/advertise/agent-460.webp" width="460" height="1510" loading="lazy" alt="A broker holding a tablet" /></Stage>
        </div>
      </section>

      <section className="pt-12 md:pt-24"><div className={wrap}><H2 text="See which days people look, and where each lead has reached.">Numbers you can check</H2><Numbers /></div></section>

      <section className="py-12 md:py-24">
        <div className={wrap}>
          <H2 text="Use one, or start free and add more later.">Ways to advertise</H2>
          <Stage as="ul" className="adv-ways mt-7 grid gap-3 sm:grid-cols-2 sm:gap-5 md:mt-10">
            {WAYS.map(([t, d, who, tint, art]) => (
              <li key={t} className={`adv-way group ${tint}`}>
                <div className="min-w-0 flex-1"><h3 className="text-lg font-extrabold leading-tight tracking-[-0.01em] text-heading sm:text-2xl">{t}</h3><p className="mt-1.5 text-sm leading-6 text-slate-700 sm:text-base">{d}</p><p className="mt-2 text-sm font-bold text-heading">For {who.toLowerCase()}</p></div>
                <span aria-hidden="true" className="adv-art">{art}</span>
              </li>
            ))}
          </Stage>
        </div>
      </section>

      <section id="prices" className="scroll-mt-20 pb-12 md:pb-24">
        <div className={wrap}>
          <H2 text={tables.length ? "One payment. The price you see is the final price." : undefined}>{tables.length ? "Prices at a glance" : "What you get with every listing"}</H2>
          <div className={`mt-7 grid grid-cols-1 items-start gap-4 md:mt-10 ${tables.length ? "lg:grid-cols-3" : ""}`}>
            <div className="rounded-[1.75rem] bg-brand-deep p-6 text-white">
              <h3 className="text-lg font-bold !text-white">Every listing</h3>
              <p className="mt-1 text-4xl font-extrabold tracking-[-0.03em]">Free</p>
              <ul className={`mt-5 grid gap-3 ${tables.length ? "" : "sm:grid-cols-2 lg:grid-cols-3"}`}>{BENEFITS.map(([t, d]) => <li key={t} className="flex gap-3"><Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#C9C2FF]" strokeWidth={3} /><div><p className="font-bold leading-6">{t}</p><p className="hidden text-sm leading-5 text-white/75 sm:block">{d}</p></div></li>)}</ul>
              <Link href="/post-property" className="mt-6 flex min-h-[3rem] items-center justify-center gap-2 rounded-xl bg-white font-bold text-brand-deep transition hover:bg-[#F1F2F8]">Post free</Link>
            </div>
            {tables.map(([k, title, list]) => (
              <div key={k} className="rounded-[1.75rem] border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-heading">{title}</h3>
                <ul className="mt-3 divide-y divide-slate-200">{list.map((p) => <li key={p.code} className="flex items-center justify-between gap-4 py-3.5"><div><p className="font-bold text-heading">{p.name}</p><p className="text-sm text-body">{p.durationDays} days{p.leads ? `, ${p.leads} leads` : ""}</p></div><p className="text-xl font-extrabold tracking-tight text-heading">{rupees(p.price)}</p></li>)}</ul>
                <Link href={`${packagePath(k)}#packages`} className="mt-4 flex min-h-[3rem] items-center justify-center rounded-xl bg-[#F1F2F8] font-bold text-brand-deep transition hover:bg-brand-deep hover:text-white">See what is included</Link>
              </div>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-1 items-center gap-7 md:mt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
            <Stage className="adv-team"><img src="/advertise/team-1200.webp" srcSet="/advertise/team-700.webp 700w, /advertise/team-1200.webp 1200w" sizes="(max-width: 1023px) 92vw, 600px" width="1200" height="800" loading="lazy" alt="A property team looking at listings on a laptop" /></Stage>
            <div>
              <H2>Why choose HomiqueGuide</H2>
              <dl className="mt-5 divide-y divide-slate-200">{WHY.map(([t, d]) => <div key={t} className="py-3.5"><dt className="text-lg font-extrabold leading-snug text-heading">{t}</dt><dd className="mt-0.5 leading-6 text-body">{d}</dd></div>)}</dl>
            </div>
          </div>
        </div>
      </section>

      <section className="adv-ask relative">
        <span id="callback" className="absolute top-0 scroll-mt-16" /><span id="find" className="absolute top-0 scroll-mt-16" />
        <img src="/advertise/homes-1672.webp" srcSet="/advertise/homes-900.webp 900w, /advertise/homes-1672.webp 1672w" sizes="100vw" alt="" loading="lazy" className="adv-ask-photo" />
        <div className={`${wrap} relative`}>
          <div className="adv-ask-card">
            <h2 className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.025em] text-heading sm:text-4xl">Tell us what you need</h2>
            <p className="mb-5 mt-2 text-body">We help owners, brokers and builders.</p>
            <EnquiryTabs plans={plans.map(({ code, audience, name, price, durationDays, leads, leadMin, features, canBuy }) => ({ code, audience, name, price, durationDays, leads, leadMin, features, canBuy }))} />
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={FAQS} className="bg-slate-50" />
    </div>
  );
}
