import { Building2, Home, KeyRound, MapPin } from "lucide-react";

const ICONS = [[Home, "-left-3 top-10"], [KeyRound, "-right-3 top-24"], [MapPin, "-left-4 bottom-24"], [Building2, "-right-2 bottom-8"]];

// White card of a lister page: a light runs round its edge and small icons float beside it.
export default function HeroCard({ children }) {
  return (
    <div className="relative mx-auto w-full max-w-md px-2 lg:mr-0">
      <div className="lp-glow relative overflow-hidden rounded-[1.75rem] p-[3px] shadow-2xl shadow-black/25">
        <div className="relative rounded-[1.6rem] bg-white p-6 text-center text-body sm:p-8">{children}</div>
      </div>
      {ICONS.map(([Icon, at], i) => (
        <span key={at} aria-hidden="true" className={`vh-float pointer-events-none absolute flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary shadow-xl ring-1 ring-black/5 ${at}`} style={{ animationDelay: `${i * -1.7}s`, animationDuration: `${5 + i}s` }}><Icon className="h-5 w-5" /></span>
      ))}
    </div>
  );
}
