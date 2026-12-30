"use client";

import { useEffect, useState } from "react";
import { Heart, Flag, Share2, X, Loader2 } from "lucide-react";
import { siteFetch, loginUrl } from "@/lib/account";

const REASONS = [
  ["wrong_details", "Wrong details"],
  ["already_sold", "Already sold / rented"],
  ["wrong_price", "Wrong price"],
  ["fake_listing", "Fake or fraud listing"],
  ["spam", "Spam"],
  ["other", "Something else"],
];

// Save, share and report buttons, plus a once-a-day view count for the listing.
// variant "overlay": round save + share buttons over the photo (counts the view);
// variant "report": only the report link.
export default function PropertyActions({ region, slug, propertyId, title, variant = "row" }) {
  const [saved, setSaved] = useState(false);
  const [signedIn, setSignedIn] = useState(null);
  const [reporting, setReporting] = useState(false);
  const [reason, setReason] = useState("wrong_details");
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [shareMsg, setShareMsg] = useState("");

  useEffect(() => {
    if (variant === "report") return;
    siteFetch(`/public/${region}/properties/${slug}/view`, { method: "POST" }).catch(() => {});
    siteFetch("/app/saved/ids")
      .then((r) => {
        setSignedIn(true);
        setSaved(r.data.includes(propertyId));
      })
      .catch(() => setSignedIn(false));
  }, [region, slug, propertyId, variant]);

  const toggleSave = async () => {
    if (!signedIn) {
      window.location.href = loginUrl("/saved");
      return;
    }
    const next = !saved;
    setSaved(next);
    try {
      if (next) await siteFetch("/app/saved", { method: "POST", body: { propertyId } });
      else await siteFetch(`/app/saved/${propertyId}`, { method: "DELETE" });
    } catch {
      setSaved(!next);
    }
  };

  const share = async () => {
    const url = window.location.href;
    // Counted once per visitor per day, so the lister sees how often it was shared.
    siteFetch(`/public/${region}/properties/${slug}/share`, { method: "POST" }).catch(() => {});
    if (navigator.share) {
      navigator.share({ title, url }).catch(() => {});
    } else {
      try {
        await navigator.clipboard?.writeText(url);
        setShareMsg("Link copied");
      } catch {
        window.prompt("Copy this link", url);
      }
      setTimeout(() => setShareMsg(""), 2000);
    }
  };

  const report = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await siteFetch(`/public/${region}/properties/${slug}/report`, { method: "POST", body: { reason, details } });
      setMsg(r.message);
    } catch (err) {
      setMsg(err.message);
    } finally {
      setBusy(false);
    }
  };

  const btn = "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-heading transition hover:border-primary/40 hover:text-primary";
  const round = "flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-heading shadow-md backdrop-blur transition hover:scale-105 active:scale-95";
  const top =
    variant === "overlay" ? (
      <>
        <button type="button" onClick={toggleSave} className={round} aria-pressed={saved} aria-label={saved ? "Remove from saved" : "Save property"}>
          <Heart className={`h-5 w-5 transition ${saved ? "scale-110 fill-red-500 text-red-500" : ""}`} />
        </button>
        <button type="button" onClick={share} className={round} aria-label="Share property">
          <Share2 className="h-5 w-5" />
        </button>
        {shareMsg && <span className="absolute right-0 top-12 rounded-full bg-black/70 px-3 py-1 text-xs text-white">{shareMsg}</span>}
      </>
    ) : variant === "report" ? (
      <button type="button" onClick={() => { setReporting(true); setMsg(""); }} className="inline-flex items-center gap-1.5 py-2 text-sm text-muted hover:text-red-600">
        <Flag className="h-4 w-4" /> Report this listing
      </button>
    ) : null;
  return (
    <>
      {top || <div className="flex flex-wrap gap-2">
        <button type="button" onClick={toggleSave} className={btn} aria-pressed={saved}>
          <Heart className={`h-4 w-4 ${saved ? "fill-red-500 text-red-500" : ""}`} /> {saved ? "Saved" : "Save"}
        </button>
        <button type="button" onClick={share} className={btn}><Share2 className="h-4 w-4" /> {shareMsg || "Share"}</button>
        <button type="button" onClick={() => { setReporting(true); setMsg(""); }} className={btn}><Flag className="h-4 w-4" /> Report</button>
      </div>}
      {reporting && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="report-title">
          <form onSubmit={report} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 id="report-title" className="text-lg font-semibold text-heading">Report this listing</h2>
              <button type="button" onClick={() => setReporting(false)} aria-label="Close"><X className="h-5 w-5 text-muted" /></button>
            </div>
            {msg ? (
              <p className="text-sm text-body">{msg}</p>
            ) : (
              <div className="space-y-3">
                {REASONS.map(([value, label]) => (
                  <label key={value} className="flex items-center gap-2 text-sm text-body">
                    <input type="radio" name="reason" value={value} checked={reason === value} onChange={() => setReason(value)} className="accent-[#6633EC]" /> {label}
                  </label>
                ))}
                <textarea className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="Details (optional)" value={details} onChange={(e) => setDetails(e.target.value)} maxLength={1000} aria-label="Details" />
                <button type="submit" disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
                  {busy && <Loader2 className="h-4 w-4 animate-spin" />} Send report
                </button>
              </div>
            )}
          </form>
        </div>
      )}
    </>
  );
}
