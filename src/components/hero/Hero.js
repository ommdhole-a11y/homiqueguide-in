import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";

// The heroes of every page except Home, the calculators, the blog and news.
//   PhotoHero: one big photo in a rounded card, a glass strip of steps or links at its foot.
//   DuoHero:   white page, big heading, two overlapping photos.
//   ReelHero:  white page, two columns of photos that move slowly.
// Photos live in public/hero (name.webp for large screens, name-s.webp for phones).
// All come from Unsplash under its free licence; see data/heroPhotos.js.
export const heroMain = "btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-[15px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-primary-hover";
export const heroSide = "inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-6 py-3.5 text-[15px] font-bold text-heading transition hover:bg-primary-light hover:text-primary";
export const heroGlass = "inline-flex items-center justify-center gap-2 rounded-full bg-white/15 px-6 py-3.5 text-[15px] font-bold text-white ring-1 ring-white/35 backdrop-blur-md transition hover:bg-white/25";
export const heroCard = "rounded-2xl bg-white p-4 ring-1 ring-slate-200/80";

const set = (name) => ({ src: `/hero/${name}.webp`, srcSet: `/hero/${name}-s.webp 760w, /hero/${name}.webp 1700w` });

function Crumbs({ crumb, parents = [], dark }) {
  const link = dark ? "text-white/75 hover:text-white" : "text-muted hover:text-primary";
  const sep = <ChevronRight className={`h-3.5 w-3.5 ${dark ? "text-white/60" : "text-slate-400"}`} />;
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs sm:text-sm">
      <Link href="/" className={link}>Home</Link>
      {parents.map(([label, href]) => <span key={href} className="flex items-center gap-1">{sep}<Link href={href} className={link}>{label}</Link></span>)}
      {sep}<span className={`font-semibold ${dark ? "text-white" : "text-heading"}`}>{crumb}</span>
    </nav>
  );
}

const Eyebrow = ({ Icon, children, dark }) => <p className={`flex items-center gap-2 text-sm font-bold sm:text-[15px] ${dark ? "text-violet-200" : "text-primary"}`}>{Icon && <Icon className="h-4 w-4 shrink-0" />}{children}</p>;
const H1 = "font-bold leading-[1.06] tracking-[-0.035em] text-balance";

export function PhotoHero({ crumb, parents, eyebrow, Icon, before, highlight, lead, action, photo, items = [], aside }) {
  return (
    <section className="p-2 sm:p-3.5">
      <div className="relative isolate flex min-h-[540px] flex-col justify-between overflow-hidden rounded-[1.6rem] bg-brand-deep text-white sm:rounded-[2.1rem] lg:min-h-[600px]">
        <img {...set(photo)} sizes="100vw" alt="" width="1700" height="1062" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(10,8,34,.88),rgba(10,8,34,.62))] lg:bg-[linear-gradient(90deg,rgba(10,8,34,.9),rgba(10,8,34,.66)_44%,rgba(10,8,34,.08)_80%),linear-gradient(0deg,rgba(10,8,34,.6),transparent_42%)]" />
        <div className="mx-auto w-full max-w-[88rem] px-5 pb-8 pt-6 sm:px-10 sm:pt-8 lg:px-14">
          <Crumbs crumb={crumb} parents={parents} dark />
          <div className={aside ? "grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_400px]" : ""}>
            <div className="mt-8 max-w-[46rem] motion-safe:animate-[fadeUp_.6s_ease-out_both] lg:mt-12">
              <Eyebrow Icon={Icon} dark>{eyebrow}</Eyebrow>
              <h1 className={`mt-3 text-[2.15rem] !text-white sm:text-5xl lg:text-[3.9rem] ${H1}`}>{before} {highlight}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">{lead}</p>
              {action && <div className="mt-7">{action}</div>}
            </div>
            {aside}
          </div>
        </div>
        {items.length > 0 && (
          <ul className={`relative m-3 grid rounded-2xl bg-white/15 p-1.5 ring-1 ring-white/25 backdrop-blur-xl sm:m-6 sm:rounded-[1.4rem] ${items.length > 4 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : items.length === 4 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-3"}`}>
            {items.map(([lead2, title, text, href], i) => {
              const Mark = typeof lead2 === "string" || typeof lead2 === "number" ? null : lead2;
              const body = <><span className="flex h-10 min-w-10 shrink-0 items-center justify-center rounded-full bg-white px-2.5 text-base font-extrabold text-primary">{Mark ? <Mark className="h-5 w-5" /> : lead2}</span><span className="min-w-0"><span className="block text-[15px] font-bold leading-snug">{title}</span>{text && <span className="block text-[13px] leading-snug text-white/85">{text}</span>}</span></>;
              const cls = "flex h-full items-center gap-3 rounded-2xl px-3.5 py-3";
              return <li key={title + i} className={items.length > 4 && i === items.length - 1 && items.length % 2 ? "col-span-2 sm:col-span-1" : ""}>{href ? <Link href={href} className={`${cls} transition hover:bg-white/15`}>{body}</Link> : <div className={cls}>{body}</div>}</li>;
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

function Split({ crumb, parents, eyebrow, Icon, before, highlight, lead, action, points = [], children, art, tint }) {
  return (
    <section className={`overflow-hidden border-b border-slate-100 ${tint ? "bg-[#f8f7ff]" : "bg-white"}`}>
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8">
        <Crumbs crumb={crumb} parents={parents} />
        <div className="mt-6 grid grid-cols-1 items-center gap-9 lg:mt-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-16">
          <div className="min-w-0 motion-safe:animate-[fadeUp_.6s_ease-out_both]">
            <Eyebrow Icon={Icon}>{eyebrow}</Eyebrow>
            <h1 className={`mt-3 text-[2.15rem] text-heading sm:text-5xl lg:text-[3.6rem] ${H1}`}>{before} <span className="text-primary">{highlight}</span></h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg">{lead}</p>
            {action && <div className="mt-7">{action}</div>}
            {points.length > 0 && <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-heading">{points.map((t) => <li key={t} className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-600" />{t}</li>)}</ul>}
          </div>
          {art}
        </div>
        {children && <div className="mt-12">{children}</div>}
      </div>
    </section>
  );
}

// photo and photo2 are names in public/hero; `main` replaces the big one with
// any { src, alt }; `credit` is the line under it.
export function DuoHero({ photo, photo2, main, credit, card, ...rest }) {
  const big = main ? { src: main.src } : set(photo);
  return (
    <Split {...rest} art={(
      <div className="min-w-0">
        <div className="relative h-[300px] sm:h-[420px] lg:h-[480px]">
          <img {...big} sizes="(min-width: 1024px) 600px, 92vw" alt={main?.alt || ""} width="1000" height="800" fetchPriority="high" className={`absolute right-0 top-0 object-cover ${photo2 ? "h-[88%] w-[88%]" : "h-full w-full"} rounded-[1.6rem] sm:rounded-[2rem]`} />
          {photo2 && <img src={`/hero/${photo2}-s.webp`} alt="" width="760" height="475" className="absolute bottom-0 left-0 h-[40%] w-[44%] rounded-[1.4rem] border-[6px] border-white object-cover sm:border-8" />}
          {card && (
            <div className="absolute bottom-2 right-2 flex max-w-[64%] items-center gap-3 rounded-2xl bg-white py-3 pl-3 pr-4 shadow-xl shadow-slate-900/20 sm:bottom-6 sm:right-6 sm:max-w-[54%] sm:pr-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white sm:h-10 sm:w-10"><Check className="h-5 w-5" /></span>
              <span className="min-w-0"><span className="block text-sm font-bold leading-tight text-heading sm:text-[15px]">{card[0]}</span><span className="block text-xs leading-snug text-muted sm:text-[13px]">{card[1]}</span></span>
            </div>
          )}
        </div>
        {credit && <p className="mt-3 text-xs text-muted">{credit}</p>}
      </div>
    )} />
  );
}

// Each column lists image addresses. They are drawn twice so the loop has no seam.
export function ReelHero({ left, right, artOnPhone = true, ...rest }) {
  const col = (list, cls) => (
    <div className={`flex h-max flex-col ${cls}`}>
      {[...list, ...list].map((src, i) => <img key={i} src={src} alt="" width="760" height="475" loading={i < 2 ? "eager" : "lazy"} decoding="async" className="mb-3 h-40 w-full shrink-0 rounded-[1.3rem] object-cover sm:mb-4 sm:h-56 lg:h-64 lg:rounded-[1.6rem]" />)}
    </div>
  );
  return (
    <Split {...rest} tint art={(
      <div aria-hidden="true" className={`group ${artOnPhone ? "grid" : "hidden lg:grid"} h-[320px] min-w-0 grid-cols-2 gap-3 overflow-hidden [mask-image:linear-gradient(transparent,#000_12%,#000_88%,transparent)] sm:h-[440px] sm:gap-4 lg:h-[560px]`}>
        {col(left, "hero-reel group-hover:[animation-play-state:paused]")}
        {col(right, "hero-reel [animation-direction:reverse] group-hover:[animation-play-state:paused]")}
      </div>
    )} />
  );
}

export const heroSrc = (name) => `/hero/${name}-s.webp`;
