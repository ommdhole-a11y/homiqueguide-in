import { Download } from "lucide-react";
import { API_BASE } from "@/lib/api";

// Small QR code of a public page with its card to download.
// type: "builders", "dealers" or "properties" (opens everything that lister has).
export default function PageQr({ type, slug, name, text, title = "Scan to open this page", stamp = "", className = "" }) {
  const file = `${API_BASE}/public/india/${type}/${slug}/qr`;
  const v = encodeURIComponent(stamp);
  return (
    <div className={`flex items-center gap-4 text-left ${className}`}>
      <span className="lp-scan relative block h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <img src={`${file}-code.png?v=${v}`} width="112" height="112" loading="lazy" alt={`QR code of the page: ${name}`} className="h-full w-full" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-bold text-heading">{title}</p>
        <p className="mt-0.5 text-xs leading-5 text-muted">{text}</p>
        <a href={`${file}.png?download=1&v=${v}`} className="mt-1 inline-flex min-h-9 items-center gap-1.5 rounded text-sm font-bold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><Download aria-hidden="true" className="h-4 w-4" /> Download QR card</a>
      </div>
    </div>
  );
}
