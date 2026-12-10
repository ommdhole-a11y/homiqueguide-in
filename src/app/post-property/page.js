import { UserPlus, ClipboardList, ShieldCheck, Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Post Property",
  description:
    "List your property on HomiqueGuide India and reach buyers and tenants across the country.",
};

const DASHBOARD_URL = (process.env.NEXT_PUBLIC_DASHBOARD_URL || "https://my.homiqueguide.com").replace(/\/$/, "");

const STEPS = [
  { Icon: UserPlus, title: "Create a free account", text: "Sign up as an owner, agent or builder with your mobile number." },
  { Icon: ClipboardList, title: "Add your property", text: "Location, price, photos and details in a few short steps. Save a draft any time." },
  { Icon: ShieldCheck, title: "Quick review", text: "Our team checks every listing before it goes live, so buyers can trust it." },
  { Icon: Users, title: "Get enquiries", text: "Buyer enquiries and site-visit requests reach your dashboard, with calls and WhatsApp a tap away." },
];

export default function PostPropertyPage() {
  return (
    <>
      <PageHero
        title="Post Your Property"
        subtitle="List your property on HomiqueGuide India and reach thousands of potential buyers and tenants."
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ol className="grid gap-4 sm:grid-cols-2">
            {STEPS.map(({ Icon, title, text }, i) => (
              <li key={title} className="flex gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-primary">Step {i + 1}</p>
                  <h2 className="font-semibold text-heading">{title}</h2>
                  <p className="mt-1 text-sm text-body">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center">
            <Button href={`${DASHBOARD_URL}/properties/new`} size="lg">Post your property free</Button>
            <Button href={`${DASHBOARD_URL}/register`} variant="outline" size="lg">Create an account</Button>
          </div>
          <p className="mt-4 text-center text-sm text-muted">Already have an account? You will be asked to log in first.</p>
        </div>
      </section>
    </>
  );
}
