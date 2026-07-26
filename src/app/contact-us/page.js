import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with HomiqueGuide India for property inquiries, partnerships, or general questions.",
};

export default function ContactPage() {
  return (
    <>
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
                  <dd className="text-body">hello@homiqueguide.in</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-heading">Phone</dt>
                  <dd className="text-body">+91 98765 43210</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-heading">Office</dt>
                  <dd className="text-body">
                    Mumbai, Maharashtra, India
                  </dd>
                </div>
              </dl>
            </div>
            <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
