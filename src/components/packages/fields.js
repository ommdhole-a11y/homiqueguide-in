"use client";

export const inputCls = "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-heading outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10";

export function Field({ id, k, label, optional, error, as: Tag = "input", children, dark, ...p }) {
  return (
    <div>
      <label htmlFor={`${id}-${k}`} className={`text-sm font-semibold ${dark ? "text-white" : "text-heading"}`}>{label}{optional && <span className="font-normal opacity-70"> (optional)</span>}</label>
      <Tag id={`${id}-${k}`} name={k} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-${k}-e` : undefined} className={`${inputCls} ${error ? "border-red-400" : "border-slate-200"}`} {...p}>{children}</Tag>
      {error && <p id={`${id}-${k}-e`} className={`mt-1 text-xs font-medium ${dark ? "text-amber-200" : "text-red-600"}`}>{error}</p>}
    </div>
  );
}
// What the visitor told us on /advertise-with-us. Kept in this tab only and
// never put in a page address.
const KEY = "hq_advertise";
export function readChoice() {
  try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch { return {}; }
}
export function saveChoice(v) {
  try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private mode */ }
}
export const mobile = (v) => String(v || "").replace(/[\s-]/g, "").replace(/^(\+91|0)/, "");
export function checkPerson(f) {
  const bad = {};
  if (String(f.name || "").trim().length < 2) bad.name = "Enter your name.";
  if (!/^[6-9]\d{9}$/.test(mobile(f.phone))) bad.phone = "Enter a 10 digit mobile number.";
  if (!/^\S+@\S+\.\S{2,}$/.test(String(f.email || "").trim())) bad.email = "Enter a valid email address.";
  if (String(f.city || "").trim().length < 2) bad.city = "Enter your city.";
  return bad;
}
