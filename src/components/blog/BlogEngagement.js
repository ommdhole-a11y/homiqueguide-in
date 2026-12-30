"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { Eye, Heart, MessageCircle, Link2, Check, Loader2, Trash2, Send } from "lucide-react";
import { siteFetch, loginUrl } from "@/lib/account";

// Views, likes, share buttons and comments for a blog post. Numbers come from the
// API (real counts only). Both parts on the page share one request.
const cache = {};
const listeners = {};
function useBlogData(region, category, slug) {
  const key = `${region}/${category}/${slug}`;
  const [data, setData] = useState(cache[key] || null);
  useEffect(() => {
    (listeners[key] ||= new Set()).add(setData);
    if (!cache[key]) {
      cache[key] = { loading: true };
      const base = `/public/${region}/blog/${category}/${slug}`;
      siteFetch(`${base}/view`, { method: "POST" })
        .catch(() => {})
        .then(() => siteFetch(base))
        .then((r) => update(key, r.data))
        .catch(() => update(key, { failed: true }));
    }
    return () => listeners[key].delete(setData);
  }, [key, region, category, slug]);
  return [data, (next) => update(key, { ...cache[key], ...next })];
}
function update(key, value) {
  cache[key] = value;
  listeners[key]?.forEach((fn) => fn(value));
}

const n = (v) => (v >= 1000 ? `${+(v / 1000).toFixed(1)}k` : String(v || 0));

const SHARES = [
  ["WhatsApp", "bg-[#25D366]", (u, t) => `https://wa.me/?text=${encodeURIComponent(`${t} ${u}`)}`, "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.2Z"],
  ["Facebook", "bg-[#1877F2]", (u) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}`, "M14 8h3V4h-3c-2.8 0-4 1.7-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.7-.6Z"],
  ["X", "bg-black", (u, t) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(u)}&text=${encodeURIComponent(t)}`, "M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"],
  ["LinkedIn", "bg-[#0A66C2]", (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(u)}`, "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9.5Z"],
];

function ShareButtons({ title, size = "md" }) {
  const [copied, setCopied] = useState(false);
  // Read the address after mount: the server render has no window, and hydration keeps its links.
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(window.location.href.split("#")[0].split("?")[0]), []);
  const box = size === "sm" ? "h-9 w-9" : "h-10 w-10";
  const copy = async () => {
    await navigator.clipboard?.writeText(url);
    trackEvent("share", { method: "copy_link", content_type: "article" });
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      {SHARES.map(([name, bg, href, path]) => (
        <a
          key={name}
          href={url ? href(url, title) : "#"}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("share", { method: name, content_type: "article" })}
          aria-label={`Share on ${name}`}
          className={`${box} ${bg} inline-flex items-center justify-center rounded-full text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true"><path d={path} /></svg>
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="Copy link" className={`${box} inline-flex items-center justify-center rounded-full bg-slate-100 text-heading transition hover:bg-primary hover:text-white`}>
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
      </button>
      {copied && <span className="text-xs font-semibold text-primary">Link copied</span>}
    </div>
  );
}

function LikeButton({ data, set, region, category, slug, big = false }) {
  const [busy, setBusy] = useState(false);
  const like = async () => {
    if (busy || !data || data.loading || data.failed) return;
    setBusy(true);
    trackEvent(data.liked ? "blog_unlike" : "blog_like", { content_type: "article" });
    const before = { liked: data.liked, likes: data.likes };
    set({ liked: !data.liked, likes: data.likes + (data.liked ? -1 : 1) });
    try {
      const r = await siteFetch(`/public/${region}/blog/${category}/${slug}/like`, { method: "POST" });
      set(r.data);
    } catch {
      set(before);
    }
    setBusy(false);
  };
  const liked = !!data?.liked;
  return (
    <button
      type="button"
      onClick={like}
      aria-pressed={liked}
      className={`inline-flex items-center gap-2 rounded-full font-bold transition ${big ? "px-5 py-2.5 text-sm" : "px-3.5 py-1.5 text-xs"} ${liked ? "bg-rose-500 text-white shadow-md shadow-rose-500/30" : "bg-rose-50 text-rose-600 hover:bg-rose-100"}`}
    >
      <Heart className={`${big ? "h-4 w-4" : "h-3.5 w-3.5"} ${liked ? "fill-current motion-safe:animate-pop-in" : ""}`} />
      {liked ? "Liked" : "Like"} · {n(data?.likes)}
    </button>
  );
}

// Top bar: views, likes, comments and share.
export function BlogStatsBar({ region, category, slug, title }) {
  const [data, set] = useBlogData(region, category, slug);
  const ready = data && !data.loading && !data.failed;
  return (
    <div className="flex flex-col gap-4 border-y border-slate-100 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-body">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5"><Eye className="h-3.5 w-3.5 text-primary" /> <span className="inline-block min-w-[1ch]">{ready ? n(data.views) : "–"}</span> {data?.views === 1 ? "view" : "views"}</span>
        <a href="#comments" className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 hover:text-primary">
          <MessageCircle className="h-3.5 w-3.5 text-primary" /> {ready ? data.comments.length : "–"} {data?.comments?.length === 1 ? "comment" : "comments"}
        </a>
        <LikeButton data={data} set={set} region={region} category={category} slug={slug} />
      </div>
      <ShareButtons title={title} size="sm" />
    </div>
  );
}

// Bottom: like + share again, then comments.
export function BlogComments({ region, category, slug, title }) {
  const [data, set] = useBlogData(region, category, slug);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const base = `/public/${region}/blog/${category}/${slug}/comments`;
  const ready = data && !data.loading && !data.failed;

  const post = async (e) => {
    e.preventDefault();
    if (text.trim().length < 2) return setErr("Write a comment first.");
    trackEvent("blog_comment", { content_type: "article" });
    setBusy(true);
    setErr("");
    try {
      const r = await siteFetch(base, { method: "POST", body: { body: text } });
      set({ comments: [r.data, ...data.comments] });
      setText("");
    } catch (x) {
      setErr(x.message || "Could not post your comment. Try again.");
    }
    setBusy(false);
  };
  const remove = async (id) => {
    try {
      await siteFetch(`${base}/${id}`, { method: "DELETE" });
      set({ comments: data.comments.filter((c) => c.id !== id) });
    } catch {
      /* keep it */
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-primary-light via-white to-secondary-light p-5 ring-1 ring-primary/10 sm:flex-row sm:items-center">
        <div>
          <p className="font-bold text-heading">Found this guide useful?</p>
          <p className="text-sm text-body">Like it and share it with someone who is planning to buy or rent.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <LikeButton data={data} set={set} region={region} category={category} slug={slug} big />
          <ShareButtons title={title} />
        </div>
      </div>

      <section id="comments" className="scroll-mt-28">
        <h2 className="flex items-center gap-2 text-xl font-extrabold text-heading">
          <MessageCircle className="h-5 w-5 text-primary" /> Comments {ready ? `(${data.comments.length})` : ""}
        </h2>

        {ready && data.signedIn ? (
          <form onSubmit={post} className="mt-4">
            <label htmlFor="blog-comment" className="sr-only">Your comment</label>
            <textarea
              id="blog-comment"
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, 1000))}
              rows={3}
              placeholder="Share your experience or ask a question…"
              className="w-full resize-y rounded-2xl border border-slate-200 p-4 text-sm text-heading outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="text-xs text-muted">{err ? <span className="text-rose-600">{err}</span> : `${text.length}/1000`}</span>
              <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:bg-primary-hover disabled:opacity-60">
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Post comment
              </button>
            </div>
          </form>
        ) : ready ? (
          <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center">
            <p className="text-sm text-body">Log in to join the conversation. It keeps comments real and spam-free.</p>
            <a href={loginUrl()} className="inline-flex shrink-0 items-center rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:bg-primary-hover">Log in to comment</a>
          </div>
        ) : data?.failed ? (
          <p className="mt-4 text-sm text-muted">Comments could not load right now.</p>
        ) : (
          <div className="mt-4 h-[154px] animate-pulse rounded-2xl bg-slate-50 sm:h-[82px]" />
        )}

        {ready && (
          <ul className="mt-6 space-y-4">
            {data.comments.length === 0 && <li className="text-sm text-muted">No comments yet. Be the first to share your thoughts.</li>}
            {data.comments.map((c) => (
              <li key={c.id} className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-bold text-white">
                  {c.name.trim().charAt(0).toUpperCase() || "R"}
                </span>
                <div className="min-w-0 flex-1 rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-heading">{c.name}</p>
                    <div className="flex items-center gap-2">
                      <time className="text-xs text-muted" dateTime={c.createdAt}>
                        {new Date(`${c.createdAt.replace(" ", "T")}Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </time>
                      {c.mine && (
                        <button type="button" onClick={() => remove(c.id)} aria-label="Delete your comment" className="rounded-full p-1 text-muted hover:bg-rose-50 hover:text-rose-600">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="mt-1.5 whitespace-pre-line break-words text-sm leading-6 text-body">{c.body}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
