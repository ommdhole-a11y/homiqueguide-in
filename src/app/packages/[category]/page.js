import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Home } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { getPackages } from "@/lib/packages";
import { DASHBOARD_URL } from "@/lib/dashboard";
import { AUDIENCE, bySlug, packagePath } from "@/data/packages";
import ToolHero from "@/components/smart/ToolHero";
import PlanCards from "@/components/packages/PlanCards";
import PlanCompare from "@/components/packages/PlanCompare";
import PackageForm from "@/components/packages/PackageForm";
import YourChoice from "@/components/packages/YourChoice";
import { Benefits, CrmPreview, FinalCta, Heading, LeadRules, Steps, Wrap, glassBtn, whiteBtn } from "@/components/packages/Sections";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";

export const dynamic = "force-dynamic";
export function generateMetadata({ params }) {
  const k = bySlug(params.category);
  return k ? pageMeta(packagePath(k), { title: AUDIENCE[k].meta[0], description: AUDIENCE[k].meta[1] }) : {};
}
const TALK = {
  owner: ["Not sure? Ask for a call", "Tell us about the property and we will explain your options."],
  agent: ["Talk to us before you choose", "Ask about leads in your city, payment or setup."],
  developer: ["Ask for a quote", "Tell us about the project. You get the scope, days and price in writing."],
  partner: ["Apply to join", "It takes two minutes. Our team reviews every application."],
};
const RELATED = { owner: ["selling"], agent: ["selling", "rera"], developer: ["rera", "buying"], partner: ["selling"] };

export default async function CategoryPage({ params }) {
  const k = bySlug(params.category);
  if (!k) notFound();
  const a = AUDIENCE[k];
  const { plans, leadRules, failed } = await getPackages();
  const mine = plans.filter((p) => p.audience === k);
  const paidOwner = k !== "owner" || mine.some((p) => p.price > 0);
  const top = mine.find((p) => p.popular) || mine[0];
  return (
    <>
      <JsonLd data={breadcrumbLd([["Packages", "/packages"], [a.label, packagePath(k)]])} />
      <ToolHero crumb={a.label} parents={[["Packages", "/packages"]]} Icon={Home} eyebrow={`For ${a.label.toLowerCase()}`} before={a.hero[0]} highlight={a.hero[1]} lead={a.hero[2]}
        action={<div className="flex flex-wrap gap-3"><a href={k === "partner" || k === "developer" ? "#talk" : "#packages"} className={whiteBtn}>{TALK[k] && (k === "partner" ? "Apply now" : k === "developer" ? "Ask for a quote" : "See packages")}</a>{k === "partner" ? <a href="#packages" className={glassBtn}>What you get</a> : <Link href="/post-property" className={glassBtn}>Post free</Link>}</div>}>
        {top ? (
          <div>
            <p className="text-sm font-semibold text-white/75">{k === "agent" ? "Our suggestion for most brokers" : k === "owner" ? "Start with" : k === "developer" ? "For an active project" : "Join with"}</p>
            <p className="mt-1 text-2xl font-extrabold text-white">{top.name}</p>
            <div className="mt-4 flex flex-wrap gap-3">{[top.price > 0 ? [`₹${top.price.toLocaleString("en-IN")}`, "GST included"] : [top.price === 0 ? "Free" : "Quote", top.price === 0 ? "no payment" : "in writing"], ...(top.leads ? [[top.leads, "leads"]] : []), ...(top.price > 0 ? [[top.durationDays, "days"]] : [])].map(([n, t]) => <span key={t} className="min-w-24 flex-1 rounded-2xl bg-white/15 px-4 py-3 text-white"><b className="block text-xl">{n}</b><span className="text-xs text-white/75">{t}</span></span>)}</div>
            <ul className="mt-4 space-y-2 text-sm text-white">{top.features.slice(0, 4).map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />{f}</li>)}</ul>
          </div>
        ) : null}
      </ToolHero>

      <Wrap id="packages" className="bg-slate-50">
        <Heading title={k === "partner" ? "What you get when you join" : `Packages for ${a.noun}`} text={k === "agent" ? "One payment, no auto-renewal. Pick by the number of leads you can follow up." : k === "developer" ? "Choose the level that fits. We confirm scope and price in writing." : k === "owner" ? "Your listing is free for as long as it is live." : "Registration is free and open to anyone with contacts in property."} />
        <YourChoice audience={k} />
        {!mine.length ? <p className="mt-8 rounded-3xl bg-white p-10 text-center text-body">{failed ? "Packages could not be loaded." : "No package is open here right now."} <a href="#talk" className="font-bold text-primary underline">Ask our team</a></p> : <PlanCards plans={mine} audience={k} finder={a.finder} dashboardUrl={DASHBOARD_URL} />}
        {!paidOwner && mine.length > 0 && <p className="mt-6 max-w-2xl text-sm leading-6 text-body">Paid promotion for owners is not open yet. <a href="#talk" className="font-bold text-primary underline">Leave your number</a> and we will tell you when it is.</p>}
        {k === "agent" && <LeadRules rules={leadRules} />}
        {mine.some((p) => p.price > 0) && <p className="mt-6 text-sm text-body">See the <Link href="/refund-policy" className="font-bold text-primary underline">refund policy</Link> and <Link href="/how-it-works" className="font-bold text-primary underline">how buying works</Link>.</p>}
      </Wrap>

      <Benefits title={{ owner: "Why owners list here", agent: "What helps a broker every day", developer: "What your sales team gets", partner: "Why partner with HomiqueGuide" }[k]} items={a.benefits} />
      {(k === "agent" || k === "developer") && <CrmPreview />}
      {mine.length > 1 && <Wrap><Heading title="Compare side by side" /><PlanCompare plans={mine} title={`Packages for ${a.noun} compared`} /></Wrap>}
      <Steps title={k === "partner" ? "From application to first referral" : "How it works"} items={a.steps} />

      <Wrap id="talk"><div className="mx-auto max-w-3xl rounded-3xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8"><h2 className="text-2xl font-extrabold text-heading">{TALK[k][0]}</h2><p className="mb-6 mt-1 text-sm text-body">{TALK[k][1]}</p><PackageForm audience={k} /></div></Wrap>
      <RelatedContent blog={RELATED[k]} showTools={k === "owner"} />
      <FaqWithGuide faqs={a.faqs} />
      <FinalCta title={k === "partner" ? "Ready to refer your first client?" : "Start with a free listing today"} text={k === "partner" ? "Apply now and get your link after approval." : "Post now. You can add a package later, or never."}>
        {k === "partner" ? <a href="#talk" className={whiteBtn}>Apply now <ArrowRight className="h-4 w-4" /></a> : <><Link href="/post-property" className={whiteBtn}>Post free <ArrowRight className="h-4 w-4" /></Link><a href="#packages" className={glassBtn}>See packages</a></>}
      </FinalCta>
    </>
  );
}
