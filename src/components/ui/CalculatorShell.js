export default function CalculatorShell({ title, description, children }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
      <h2 className="text-xl font-semibold text-heading">{title}</h2>
      {description && (
        <p className="mt-2 text-sm text-body">{description}</p>
      )}
      <div className="mt-6">{children}</div>
    </div>
  );
}
