import { cn } from "@/lib/utils";

export default function FeatureGrid({ items, columns = 3, className }) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div
      className={cn(
        "grid gap-6",
        gridCols[columns] || gridCols[3],
        className
      )}
    >
      {items.map((item) => (
        <div
          key={item.title}
          className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
        >
          {item.icon && (
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary-light text-primary">
              {item.icon}
            </div>
          )}
          <h3 className="font-semibold text-heading">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-body">{item.description}</p>
          {item.href && item.linkLabel && (
            <a
              href={item.href}
              className="mt-4 inline-block text-sm font-medium text-primary hover:text-primary-hover"
            >
              {item.linkLabel} →
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
