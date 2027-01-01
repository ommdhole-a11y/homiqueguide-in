import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { getPackages } from "@/lib/packages";
import { DASHBOARD_URL } from "@/lib/dashboard";
import { AUDIENCE, AUDIENCES, bySlug, packagePath } from "@/data/packages";
import PlanCards from "@/components/packages/PlanCards";
import PlanCompare from "@/components/packages/PlanCompare";
import PackageForm from "@/components/packages/PackageForm";
import YourChoice from "@/components/packages/YourChoice";
import { LeadRules } from "@/components/packages/Sections";
import { ICONS } from "@/components/packages/icons";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import LeadBoard from "@/components/advertise/LeadBoard";
import Numbers from "@/components/advertise/Numbers";
import PlanScale from "@/components/advertise/PlanScale";
import Stage from "@/components/advertise/Stage";
import { H2, wrap } from "@/components/advertise/ui";
import OwnerSign from "@/components/landing/OwnerHero";
import BrokerDay from "@/components/landing/BrokerHero";
import BuilderTowers from "@/components/landing/BuilderHero";
import "@/components/landing/landing.css";

export const dynamic = "force-dynamic";
export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const k = bySlug(params.category);
  return k ? pageMeta(packagePath(k), { title: AUDIENCE[k].meta[0], description: AUDIENCE[k].meta[1] }) : {};
}
const TALK = {
  owner: ["Not sure? Ask for a call", "Tell us about the property and we will explain your options."],
  agent: ["Talk to us before you choose", "Ask about leads in your city, payment or setup."],
  developer: ["Talk to us about your project", "Ask about a package, or tell us if you need something larger. We reply with the scope and price in writing."],
};
// What differs between the three pages: the hero scene, its button colours, the
// photo beside the benefits and the words over the example charts.
const LOOK = {
  owner: { Scene: OwnerSign, main: "bg-primary text-white hover:bg-primary-hover", other: "border-2 border-brand-deep/70 text-brand-deep hover:bg-brand-deep hover:text-white", photo: ["/advertise/guide-circle.webp", 820, 820, "HomiqueGuide open on a phone, with a team member pointing to it"], benefits: "Why owners list here", numbers: ["See who is looking", "Views and enquiries for every listing, day by day."] },
  agent: { Scene: BrokerDay, main: "bg-primary text-white hover:bg-primary-hover", other: "border-2 border-brand-deep/70 text-brand-deep hover:bg-brand-deep hover:text-white", photo: ["/advertise/guide-phone.webp", 720, 966, "The HomiqueGuide site on a phone, where buyers search"], benefits: "What helps a broker every day", numbers: ["Know your numbers", "Views, leads and the stage each one is at."] },
  developer: { Scene: BuilderTowers, main: "bg-white text-brand-deep hover:bg-[#F1F2F8]", other: "border-2 border-white/60 text-white hover:bg-white hover:text-brand-deep", photo: ["/advertise/team-1200.webp", 1200, 800, "A builder's sales team looking at a project on a laptop"], benefits: "What your sales team gets", numbers: ["See how each project is doing", "Views and enquiries, by day and by project."] },
};

export default async function CategoryPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const k = bySlug(params.category);
  if (!k) notFound();
  const a = AUDIENCE[k];
  const { Scene, main, other, photo, benefits, numbers } = LOOK[k];
  const { plans, leadRules, failed } = await getPackages();
  const mine = plans.filter((p) => p.audience === k);
  const paid = mine.some((p) => p.price > 0);
  const dark = k === "developer";
  return (
    <div className="adv">
      <JsonLd data={breadcrumbLd([["Packages", "/packages"], [a.label, packagePath(k)]])} />
      <noscript><style dangerouslySetInnerHTML={{ __html: `.adv [class*="opacity-0"],.adv .faq-hello{opacity:1!important;transform:none!important;grid-template-rows:1fr!important}` }} /></noscript>

      <section className={`lh lh-${k}-bg`}>
        <div className={`${wrap} grid grid-cols-1 gap-x-10 pt-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]`}>
          <div className="lg:pb-20">
            <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1 text-sm ${dark ? "text-white/80" : "text-slate-800"}`}><Link href="/" className="hover:underline">Home</Link><ChevronRight className="h-3.5 w-3.5" /><Link href="/packages" className="hover:underline">Packages</Link><ChevronRight className="h-3.5 w-3.5" /><span className="font-semibold">{a.label}</span></nav>
            <h1 className={`mt-4 text-balance text-[2.3rem] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:mt-16 lg:text-[3.6rem] ${dark ? "!text-white" : "!text-brand-deep"}`}><span className="block">{a.hero[0]}</span>{" "}<span className="lh-hl block">{a.hero[1]}</span></h1>
            <p className={`mt-4 max-w-md text-base leading-7 sm:text-lg ${dark ? "text-white/90" : "text-slate-800"}`}>{a.hero[2]}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {k === "owner" ? <Link href="/post-property" className={`lh-btn ${main}`}>Post free <ArrowRight className="h-5 w-5" /></Link> : <a href="#packages" className={`lh-btn ${main}`}>See packages</a>}
              {k === "owner" ? <a href="#talk" className={`lh-btn ${other}`}>Ask for a call</a> : <Link href="/post-property" className={`lh-btn ${other}`}>Post free</Link>}
            </div>
          </div>
          <div className="min-w-0 self-end"><Scene /></div>
        </div>
      </section>

      <section id="packages" className="scroll-mt-16 bg-slate-50 py-12 md:py-20">
        <div className={wrap}>
          <H2 text={k === "agent" ? "One payment, no auto-renewal. Pick by the number of leads you can follow up." : k === "developer" ? "One payment, no auto-renewal. Pick by the number of projects you want to promote." : "Your listing is free for as long as it is live."}>{`Packages for ${a.noun}`}</H2>
          <YourChoice audience={k} />
          {!mine.length ? <p className="mt-8 rounded-[1.5rem] bg-white p-10 text-center text-body">{failed ? "Packages could not be loaded." : "No package is open here right now."} <a href="#talk" className="font-bold text-primary underline">Ask our team</a></p> : <PlanCards plans={mine} audience={k} finder={a.finder} dashboardUrl={DASHBOARD_URL} />}
          {k === "owner" && !paid && mine.length > 0 && <p className="mt-6 max-w-2xl leading-7 text-body">Paid promotion for owners is not open yet. <a href="#talk" className="font-bold text-primary underline">Leave your number</a> and we will tell you when it is.</p>}
          {paid && mine.length > 1 && <><h3 className="mt-12 text-2xl font-extrabold tracking-[-0.02em] text-heading">How the packages grow</h3><PlanScale plans={mine} /></>}
          {mine.length > 1 && <details className="group mt-4 rounded-[1.5rem] bg-white ring-1 ring-slate-200"><summary className="flex min-h-[3.75rem] cursor-pointer list-none items-center justify-between gap-4 px-6 font-bold text-heading hover:text-primary [&::-webkit-details-marker]:hidden">Compare every feature side by side <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" /></summary><div className="px-3 pb-3 sm:px-6 sm:pb-6 [&>div]:mt-0"><PlanCompare plans={mine} title={`Packages for ${a.noun} compared`} /></div></details>}
          {k === "agent" && <LeadRules rules={leadRules} />}
          {paid && <p className="mt-6 text-body">See the <Link href="/refund-policy" className="font-bold text-primary underline">refund policy</Link> and <Link href="/how-it-works" className="font-bold text-primary underline">how buying works</Link>.</p>}
        </div>
      </section>

      {k === "agent" && <section className="bg-[#F3F4F8] py-12 md:py-20"><div className={wrap}><H2 text="Package leads and enquiries from your own listings land here. Get a reminder on the day of a follow-up.">Every lead moves forward, or you know why</H2><LeadBoard /></div></section>}

      <section className="overflow-hidden py-12 md:py-24">
        <div className={`${wrap} grid grid-cols-1 items-center gap-8 lg:gap-16 ${dark ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]"}`}>
          <img src={photo[0]} srcSet={dark ? "/advertise/team-700.webp 700w, /advertise/team-1200.webp 1200w" : undefined} sizes={dark ? "(max-width: 1023px) 92vw, 560px" : undefined} width={photo[1]} height={photo[2]} alt={photo[3]} loading="lazy" className={dark ? "h-auto w-full rounded-[1.75rem]" : "mx-auto h-auto w-full max-w-[19rem] sm:max-w-[27rem]"} />
          <div>
            <H2>{benefits}</H2>
            <ul className="mt-6 divide-y divide-slate-200">{a.benefits.map(([icon, t, d]) => { const Icon = ICONS[icon]; return <li key={t} className="flex gap-4 py-3.5"><Icon aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-primary" /><div><h3 className="font-extrabold text-heading">{t}</h3><p className="mt-0.5 text-[15px] leading-6 text-body">{d}</p></div></li>; })}</ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F1F2F8] py-12 md:py-20"><div className={wrap}><H2 text={numbers[1]}>{numbers[0]}</H2><Numbers side={dark ? "projects" : "stages"} /></div></section>

      <section className="py-12 md:py-20"><div className={wrap}><H2>How it works</H2><Stage as="ol" className="lp-path mt-8 md:mt-10">{a.steps.map(([t, d], i) => <li key={t} style={{ "--i": i }}><span>{i + 1}</span><div><h3 className="text-lg font-extrabold leading-snug text-heading">{t}</h3><p className="mt-1 leading-6 text-body">{d}</p></div></li>)}</Stage></div></section>

      <section id="talk" className="scroll-mt-16 pb-12 md:pb-20">
        <div className={wrap}>
          <div className="lp-talk">
            <div className={`lp-talk-photo lp-tint-${k}`}><img src="/advertise/talk.webp" width="560" height="951" alt="A member of the HomiqueGuide team" loading="lazy" /></div>
            <div className="p-5 sm:p-9"><h2 className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.025em] text-heading sm:text-4xl">{TALK[k][0]}</h2><p className="mb-6 mt-2 leading-7 text-body">{TALK[k][1]}</p><PackageForm audience={k} /></div>
          </div>
          <p className="mt-6 text-body">Not {a.one}? See the page for {AUDIENCES.filter((x) => x !== k).map((x, i) => <span key={x}>{i ? " or " : ""}<Link href={packagePath(x)} className="font-bold text-primary underline underline-offset-4">{AUDIENCE[x].label.toLowerCase()}</Link></span>)}.</p>
        </div>
      </section>
      <FaqWithGuide faqs={a.faqs} className="bg-slate-50" />
    </div>
  );
}
