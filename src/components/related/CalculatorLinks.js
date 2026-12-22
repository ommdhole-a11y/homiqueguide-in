import Link from "next/link";
import { ArrowRight, BadgeIndianRupee, Calculator, ReceiptText, Scale, Coins, FileText, KeyRound, Landmark, LineChart, Ruler, TrendingUp, Wallet } from "lucide-react";
import { calculators } from "@/data/calculators";

// Card grid linking to every property calculator (except the one on screen).
const ICON = {
  "home-loan-emi": Landmark,
  "total-cost": ReceiptText,
  "loan-eligibility": BadgeIndianRupee,
  "rent-vs-buy": Scale,
  sip: TrendingUp,
  "stamp-duty": FileText,
  "rental-yield": LineChart,
  "rent-cost": KeyRound,
  "home-buying-budget": Wallet,
  "area-converter": Ruler,
  roi: Coins,
};

export default function CalculatorLinks({ current = "", title = "More property calculators", intro = "Free tools to plan your budget before you buy, rent or invest." }) {
  const list = calculators.filter((c) => c.slug !== current);
  if (!list.length) return null;
  return (
    <section aria-labelledby="calc-links-title" className="mx-auto max-w-6xl">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Free tools</span>
          <h2 id="calc-links-title" className="mt-2 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">{title}</h2>
          <p className="mt-1 text-sm text-body">{intro}</p>
        </div>
        <Link href="/calculators" className="hidden shrink-0 items-center gap-1 text-sm font-bold text-primary hover:gap-2 sm:inline-flex">
          All calculators <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((c) => {
          const Icon = ICON[c.slug] || Calculator;
          return (
            <li key={c.slug}>
              <Link
                href={`/calculators/${c.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/10"
              >
                <span className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary-light transition duration-500 group-hover:scale-[2.2]" />
                <span className="relative inline-flex w-fit rounded-xl bg-gradient-to-br from-primary to-secondary p-2.5 text-white shadow-md shadow-primary/25 transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="relative mt-4 text-[15px] font-bold text-heading transition group-hover:text-primary">{c.name}</span>
                <span className="relative mt-1.5 line-clamp-2 text-xs leading-5 text-muted">{c.description}</span>
                <span className="relative mt-auto inline-flex items-center gap-1 pt-4 text-xs font-bold text-primary">
                  Calculate now <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
