import Link from "next/link";
import { ArrowRight, Calculator, IndianRupee } from "lucide-react";
import { JsonLd, breadcrumbLd, itemListLd, withSeo } from "@/lib/seo";
import ToolHero from "@/components/smart/ToolHero";
import RelatedContent from "@/components/related/RelatedContent";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { calculators } from "@/data/calculators";
import { CALC_FALLBACK, CALC_GROUPS, CALC_ICON } from "@/data/calculatorMeta";
import { indexFaqs } from "@/data/pageFaqs";

export const revalidate = 600;
export const metadata = withSeo("/calculators", {
  title: "Property Calculators: EMI, Stamp Duty, Rent and More",
  description: "Free property calculators for India: home loan EMI, home budget, loan eligibility, stamp duty by state, total cost, rent vs buy, rental yield, ROI and area conversion.",
});

const groups = CALC_GROUPS.map((g) => ({ ...g, items: g.slugs.map((s) => calculators.find((c) => c.slug === s)).filter(Boolean) }));
// A calculator added later without a group still shows up.
const rest = calculators.filter((c) => !CALC_GROUPS.some((g) => g.slugs.includes(c.slug)));
if (rest.length) groups.push({ title: "More tools", text: "Other free calculators.", tone: "from-slate-500 to-slate-700", soft: "bg-slate-50", items: rest });

export default function CalculatorsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Calculators", "/calculators"]]), itemListLd(calculators.map((c) => [c.name, `/calculators/${c.slug}`]))]} />
      <ToolHero crumb="Calculators" Icon={Calculator} eyebrow={`${calculators.length} free tools, no sign-up`} before="Know your numbers" highlight="before you pay a rupee" lead="Work out the EMI, the government charges, the rent and the return. Each tool uses plain inputs and shows how the answer is made." action={<div className="flex flex-wrap gap-3"><Link href="/calculators/home-loan-emi" className="btn-shine inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary">Start with EMI <ArrowRight className="h-4 w-4" /></Link><Link href="/calculators/home-buying-budget" className="inline-flex rounded-xl bg-white/15 px-5 py-3 text-sm font-bold ring-1 ring-white/30 hover:bg-white/25">What can I afford?</Link></div>}>
        <p className="text-sm font-bold text-white">What do you want to know?</p>
        <ul className="mt-3 space-y-2">{[["My monthly EMI", "home-loan-emi"], ["Stamp duty in my state", "stamp-duty"], ["Money needed to move in", "rent-cost"], ["Rent or buy", "rent-vs-buy"]].map(([t, s]) => { const Icon = CALC_ICON[s]; return <li key={s}><Link href={`/calculators/${s}`} className="flex items-center gap-3 rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/25"><Icon className="h-5 w-5" /> {t} <ArrowRight className="ml-auto h-4 w-4" /></Link></li>; })}</ul>
      </ToolHero>

      <div className="bg-slate-50/70 py-12 md:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {groups.map((g) => (
            <section key={g.title} aria-label={g.title}>
              <h2 className="text-2xl font-extrabold tracking-tight text-heading">{g.title}</h2>
              <p className="mt-1 text-sm text-body">{g.text}</p>
              <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((c) => { const Icon = CALC_ICON[c.slug] || CALC_FALLBACK; return (
                  <li key={c.slug}>
                    <Link href={`/calculators/${c.slug}`} className="group relative flex h-full gap-4 overflow-hidden rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
                      <span aria-hidden="true" className={`absolute -right-8 -top-8 h-24 w-24 rounded-full ${g.soft} transition duration-500 group-hover:scale-150`} />
                      <span className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${g.tone} text-white shadow-lg transition duration-300 group-hover:-rotate-6 group-hover:scale-110`}><Icon className="h-7 w-7" /></span>
                      <span className="relative flex min-w-0 flex-col"><span className="font-bold leading-snug text-heading group-hover:text-primary">{c.name}</span><span className="mt-1 text-sm leading-6 text-body">{c.description}</span><span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-bold text-primary">Calculate <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></span>
                    </Link>
                  </li>
                ); })}
              </ul>
            </section>
          ))}
          <p className="flex items-start gap-2 rounded-2xl bg-white p-4 text-sm text-body ring-1 ring-slate-100"><IndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> All results are estimates from the numbers you enter. Confirm the final amount with your bank, builder or the sub-registrar.</p>
        </div>
      </div>
      <RelatedContent blog={["home-loans", "buying"]} showTools={false} />
      <FaqWithGuide faqs={indexFaqs.calculators()} />
    </>
  );
}
