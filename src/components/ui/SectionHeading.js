import { cn } from "@/lib/utils";

export default function SectionHeading({
  title,
  subtitle,
  align = "left",
  className,
}) {
  return (
    <div
      className={cn(
        "mb-10",
        align === "center" && "text-center mx-auto max-w-2xl",
        className
      )}
    >
      <h2 className="font-display text-2xl font-semibold text-heading md:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-body leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
