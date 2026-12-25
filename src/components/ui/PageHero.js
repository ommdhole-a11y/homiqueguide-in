import { cn } from "@/lib/utils";

export default function PageHero({
  title,
  subtitle,
  eyebrow,
  children,
  className,
  compact = false,
}) {
  return (
    <section
      className={cn(
        "gradient-hero border-b border-slate-100",
        compact ? "py-12 md:py-16" : "py-16 md:py-24",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-3xl font-semibold tracking-tight text-heading md:text-4xl lg:text-5xl text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-lg text-body text-balance">{subtitle}</p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
