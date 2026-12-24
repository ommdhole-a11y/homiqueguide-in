// What our review covers, what it does not, and how to reach a person.
import Link from "next/link";
import { ArrowRight, ClipboardCheck, FileSearch, Flag, MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/lib/seo";

const STEPS = [
  { Icon: ClipboardCheck, title: "We review it first", text: "Our team looks at every listing before it goes live. Unclear or repeated ones are sent back." },
  { Icon: FileSearch, title: "You see what was given", text: "RERA numbers and approvals shared by the lister are on the page, so you can look them up yourself." },
  { Icon: Flag, title: "Report anything wrong", text: "Every listing has a report button, and our team reads the reports." },
];

export default function HowWeCheck() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <div className="grid gap-8 rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-100 sm:p-8 lg:grid-cols-[1fr_320px] lg:gap-12 lg:p-10">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">How we check listings</h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-3">
            {STEPS.map(({ Icon, title, text }) => (
              <li key={title} className="flex gap-4 sm:block">
                <Icon className="h-7 w-7 shrink-0 text-primary" strokeWidth={1.8} />
                <div>
                  <h3 className="font-bold text-heading sm:mt-3">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-body">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-6 text-body">
            Our review is not a legal check. Before you pay a token, have the ownership papers checked.{" "}
            <Link href="/safety-guide" className="inline-flex items-center gap-1 font-bold text-primary hover:underline">Read the safety guide <ArrowRight className="h-4 w-4" /></Link>
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-100">
          <h3 className="text-lg font-extrabold text-heading">Talk to our team</h3>
          <p className="mt-1 text-sm leading-6 text-body">Ask about a home, a listing or your papers. We do not sell your number.</p>
          <div className="mt-4 grid gap-3">
            <a href={`https://wa.me/${BRAND.tel.slice(1)}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 text-sm font-bold text-white transition hover:bg-emerald-800"><MessageCircle className="h-5 w-5" /> WhatsApp us</a>
            <a href={`tel:${BRAND.tel}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold text-heading ring-1 ring-slate-200 transition hover:ring-primary"><Phone className="h-4 w-4" /> {BRAND.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
