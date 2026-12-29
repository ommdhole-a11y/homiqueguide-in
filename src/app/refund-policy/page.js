import Link from "next/link";
import { Undo2 } from "lucide-react";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { getPackages } from "@/lib/packages";
import ToolHero from "@/components/smart/ToolHero";
import { Heading, Wrap, whiteBtn } from "@/components/packages/Sections";

export const dynamic = "force-dynamic";
// The rules are typed in the admin panel, per package. Until they are written
// nothing can be bought online, and this page stays out of search.
const withRules = async () => (await getPackages()).plans.filter((p) => p.price > 0 && p.refundPolicy);
export async function generateMetadata() {
  return pageMeta("/refund-policy", { title: "Refund Policy for Packages", description: "HomiqueGuide package payments are final. Read when money is returned: a failed payment, a double charge, a wrong amount or a package that did not start.", noindex: !(await withRules()).length });
}
export default async function RefundPage() {
  const plans = await withRules();
  const groups = [...new Set(plans.map((p) => p.refundPolicy))].map((text) => [text, plans.filter((p) => p.refundPolicy === text).map((p) => p.name)]);
  return (
    <>
      <JsonLd data={breadcrumbLd([["Refund policy", "/refund-policy"]])} />
      <ToolHero crumb="Refund policy" Icon={Undo2} eyebrow="Before you pay" before="Package payments" highlight="are final." lead="Check the price, days and features before you pay. The same rule is shown at checkout and saved with your order." action={<Link href="/contact-us" className={whiteBtn}>Report a payment problem</Link>} />
      <Wrap><div className="max-w-3xl space-y-10">
        <div><Heading title="Refund rules by package" />{groups.length ? groups.map(([text, names]) => <div key={text} className="mt-6 border-l-4 border-primary pl-5"><h3 className="font-extrabold text-heading">{names.join(", ")}</h3><p className="mt-1 whitespace-pre-line leading-7 text-body">{text}</p></div>) : <p className="mt-4 leading-7 text-body">The refund rules are being finalised. Packages cannot be bought online until they are published here. For an earlier payment, <Link href="/contact-us" className="font-bold text-primary underline">contact us</Link>.</p>}</div>
        <div><Heading title="Payment problems" /><ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-body"><li>If a payment fails, no package starts. Money that left your account is returned by your bank or the payment company.</li><li>If you were charged twice for one order, we refund the second payment.</li><li>If the amount received does not match the order, the package does not start and we contact you.</li></ul></div>
        <div><Heading title="How to report a payment problem" /><p className="mt-4 leading-7 text-body">Send us the order number from Billing in your dashboard and tell us what went wrong. Money we return goes back to the way you paid, and your order shows the status.</p></div>
      </div></Wrap>
    </>
  );
}
