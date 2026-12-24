export default function CalculatorShell({ title, description, children }) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_24px_60px_-20px_rgba(27,20,102,0.25)] sm:p-8">
      <h2 className="text-xl font-extrabold text-heading">{title}</h2>
      {description && (
        <p className="mt-2 text-sm text-body">{description}</p>
      )}
      <div className="mt-6">{children}</div>
    </div>
  );
}
