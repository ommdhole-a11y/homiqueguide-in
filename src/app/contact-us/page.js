import { withSeo, BRAND, JsonLd, breadcrumbLd } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/contact-us", {
  title: "Contact Us",
  description:
    "Contact HomiqueGuide by phone at +91 8878025649 or email contact@homiqueguide.com for property questions, listing help, partnerships or feedback.",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[{ "@type": "ContactPage", name: "Contact HomiqueGuide", url: "https://homiqueguide.com/contact-us", about: { "@id": "https://homiqueguide.com/#organization" } }, breadcrumbLd([["Contact Us", "/contact-us"]])]} />
      <PageHero
        title="Contact Us"
        subtitle="Have a question about properties, calculators, or partnerships? We'd love to hear from you."
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold text-heading">Get in Touch</h2>
              <p className="mt-3 leading-relaxed text-body">
                Fill out the form and our team will respond within 24 hours. For
                urgent property inquiries, mention your preferred city and budget.
              </p>
              <dl className="mt-8 space-y-4">
                <div>
                  <dt className="text-sm font-medium text-heading">Email</dt>
                  <dd><a href={`mailto:${BRAND.email}`} className="text-body hover:text-primary">{BRAND.email}</a></dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-heading">Phone</dt>
                  <dd><a href={`tel:${BRAND.tel}`} className="text-body hover:text-primary">{BRAND.phone}</a></dd>
                </div>
              </dl>
            </div>
            <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={pageFaqs.contact} />
    </>
  );
}
