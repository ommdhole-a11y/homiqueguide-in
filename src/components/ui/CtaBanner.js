import Button from "@/components/ui/Button";

export default function CtaBanner({
  title = "Ready to find your next home?",
  subtitle = "Explore properties, use our calculators, or speak with our advisor team.",
  primaryLabel = "Browse Properties",
  primaryHref = "/properties",
  secondaryLabel = "Contact Us",
  secondaryHref = "/contact-us",
}) {
  return (
    <section className="bg-heading py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">
              {title}
            </h2>
            <p className="mt-2 max-w-xl text-slate-300">{subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={primaryHref} size="lg">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} variant="secondary" size="lg">
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
