import Link from "next/link";
import { newsUrl } from "@/lib/news";
import { styleOf } from "@/components/news/NewsParts";

// Scrolling headline bar. The list is drawn twice so the loop has no gap;
// it pauses on hover or keyboard focus, and stops for reduced motion.
export default function NewsTicker({ stories }) {
  if (!stories.length) return null;
  const ordered = [...stories.filter((n) => n.breaking), ...stories.filter((n) => !n.breaking)];
  const hasBreaking = ordered[0]?.breaking;
  const speed = `${Math.max(35, ordered.length * 9)}s`;
  const Item = ({ n, hidden }) => {
    const Icon = styleOf(n.category).icon;
    return (
      <Link href={newsUrl(n)} tabIndex={hidden ? -1 : undefined} className="group inline-flex shrink-0 items-center gap-2.5 px-6 text-sm font-semibold text-heading hover:text-primary">
        <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
        {n.breaking && <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">Breaking</span>}
        <span className="group-hover:underline group-hover:underline-offset-4">{n.title}</span>
        <span className="pl-4 text-slate-300" aria-hidden="true">◆</span>
      </Link>
    );
  };
  return (
    <div className="relative z-10 border-y border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-stretch">
        <p className={`flex shrink-0 items-center gap-2 px-4 py-3 text-xs font-extrabold uppercase tracking-[0.2em] text-white sm:px-5 ${hasBreaking ? "bg-red-600" : "bg-gradient-to-r from-primary to-secondary"}`}>
          <span className="news-live text-white" aria-hidden="true" />
          {hasBreaking ? "Breaking" : "Latest"}
        </p>
        <div className="news-ticker news-ticker-fade relative min-w-0 flex-1 overflow-hidden py-3" aria-label="Latest headlines">
          <div className="news-ticker-track" style={{ "--ticker-speed": speed }}>
            <div className="flex">{ordered.map((n) => <Item key={n.slug} n={n} />)}</div>
            <div className="flex" aria-hidden="true">{ordered.map((n) => <Item key={n.slug} n={n} hidden />)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
