import Link from "next/link";
import { BadgeCheck, BriefcaseBusiness, Building2, ImagePlus, LayoutDashboard, MapPinned, MessageSquareText, ShieldCheck, UserRound, Users } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import ToolHero from "@/components/smart/ToolHero";
import ContactForm from "@/components/forms/ContactForm";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";

export const revalidate = 600;
export const metadata = pageMeta("/for-dealers-builders", {
  title: "For Property Dealers and Builders: List and Get Leads",
  description: "Property dealers, brokers, agents and builders can post listings and projects free on HomiqueGuide, show approvals and RERA, and handle every lead in one dashboard.",
});

const GET = [
  { Icon: BriefcaseBusiness, title: "An account in your firm's name", text: "Add your company name, logo and photo. They appear with your listings." },
  { Icon: Building2, title: "Resale, rent, plots and projects", text: "Post flats, shops, land, or a full project with unit types, price range and floor plans." },
  { Icon: ShieldCheck, title: "Approvals shown as badges", text: "NMRDA, NIT, PMRDA, BDA, HMDA, LDA and others, offered for the city you choose, with the RERA number." },
  { Icon: MapPinned, title: "On the map and in city pages", text: "Buyers who search in your area see your listings with the distance." },
  { Icon: MessageSquareText, title: "Every lead in one place", text: "Enquiries, calls and visit requests stay in your dashboard with their status." },
  { Icon: LayoutDashboard, title: "Edit any time", text: "Change the price, add photos, pause or delete a listing on your own." },
];
const STEPS = [[UserRound, "Create your account", "Choose dealer, agent or builder and verify your mobile number."], [ImagePlus, "Post your listings", "Add photos, price, approvals and location in a few steps."], [Users, "Answer your leads", "We review each listing, then buyers and tenants contact you."]];
const FAQS = [
  { q: "Is posting free for dealers and builders?", a: "Yes. You can post listings and projects without a fee. Paid packages are optional and give more visibility." },
  { q: "Can I post a new project?", a: "Yes. Choose New project in the form, then add unit types, price range, possession date, RERA number and floor plans." },
  { q: "How do I show NMRDA or another approval?", a: "Choose your city in the form. The approvals used in that city appear, and you select the ones you have papers for. They show as badges on your listing." },
  { q: "Can my team use the same account?", a: "Create a company profile in the dashboard and invite your team members to it." },
  { q: "When does a listing go live?", a: "After our team has reviewed it. You can see its status in the dashboard." },
];

export default function DealersPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["For Dealers and Builders", "/for-dealers-builders"]])} />
      <ToolHero crumb="For dealers / builders" Icon={BadgeCheck} eyebrow="Free to start" before="More buyers for your listings." highlight="Less running around." lead="Post properties and projects under your own name and logo, show your approvals, and answer every lead from one dashboard." action={<div className="flex flex-wrap gap-3"><Link href="/post-property" className="btn-shine inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary">Post property free</Link><Link href="/seller-packages" className="inline-flex rounded-xl bg-white/15 px-5 py-3 text-sm font-bold ring-1 ring-white/30 hover:bg-white/25">See packages</Link></div>}>
        <ol className="space-y-3">{STEPS.map(([Icon, t, d], i) => <li key={t} className="flex gap-4 rounded-2xl bg-white/15 p-4 ring-1 ring-white/15"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary"><Icon className="h-5 w-5" /></span><span><span className="block font-bold text-white">{i + 1}. {t}</span><span className="block text-sm text-white/80">{d}</span></span></li>)}</ol>
      </ToolHero>
      <section className="py-14 md:py-20"><div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">What you get</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{GET.map(({ Icon, title, text }) => <li key={title} className="group rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white"><Icon className="h-6 w-6" /></span><h3 className="mt-4 text-lg font-bold text-heading">{title}</h3><p className="mt-1.5 text-sm leading-6 text-body">{text}</p></li>)}</ul>
      </div></section>
      <section id="talk" className="scroll-mt-20 bg-slate-50 py-14 md:py-20"><div className="mx-auto max-w-3xl px-4 sm:px-6"><div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8"><h2 className="text-2xl font-extrabold text-heading">Have many listings? Talk to us</h2><p className="mb-6 mt-1 text-sm text-body">Tell us your city and what you sell. We will help you get started.</p><ContactForm source="dealers" topics={["Property dealer", "Agent or broker", "Builder or developer"]} /></div></div></section>
      <RelatedContent blog={["rera", "buying"]} />
      <FaqWithGuide faqs={FAQS} />
    </>
  );
}
