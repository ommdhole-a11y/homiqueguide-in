"use client";
// Cookie consent with Google Consent Mode v2.
// The default state is set in the <head> by CONSENT_DEFAULT_SCRIPT (lib/analytics.js):
// denied for visitors in the UK, EEA and Switzerland, granted elsewhere, and any
// saved choice is applied before Google Analytics loads. This banner records the
// visitor's choice in the "hq_consent" cookie, shared by homiqueguide.com,
// uk.homiqueguide.com and us.homiqueguide.com, so one choice covers all three sites.
import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

const NAME = "hq_consent";
const MAX_AGE = 60 * 60 * 24 * 400; // the longest browsers allow; renewed on visits, so one answer is enough
const DAY = 24 * 60 * 60 * 1000;
const OPEN_EVENT = "hq:cookie-settings";

function readChoice() {
  const m = document.cookie.match(/(?:^|; )hq_consent=([^;]+)/);
  try {
    if (m) return JSON.parse(decodeURIComponent(m[1]));
  } catch {
    // fall through to the copy below
  }
  // The browser may have dropped the cookie: use the copy and save it again.
  try {
    const c = JSON.parse(localStorage.getItem(NAME));
    return c ? { ...c, t: 0 } : null;
  } catch {
    return null;
  }
}

const sharedDomain = () => (/(^|\.)homiqueguide\.com$/.test(location.hostname) ? "; domain=.homiqueguide.com" : "");

// Removes Google Analytics cookies when analytics consent is withdrawn.
function clearAnalyticsCookies() {
  const hosts = ["", "; domain=" + location.hostname, "; domain=.homiqueguide.com"];
  document.cookie.split("; ").forEach((c) => {
    const name = c.split("=")[0];
    if (name === "_ga" || name.startsWith("_ga_") || name === "_gid" || name === "_gat") {
      hosts.forEach((h) => (document.cookie = name + "=; max-age=0; path=/" + h));
    }
  });
}

function saveChoice({ analytics, marketing }) {
  const value = { v: 1, analytics: !!analytics, marketing: !!marketing, t: Date.now() };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = NAME + "=" + encodeURIComponent(JSON.stringify(value)) + "; max-age=" + MAX_AGE + "; path=/; SameSite=Lax" + secure + sharedDomain();
  try {
    localStorage.setItem(NAME, JSON.stringify(value));
  } catch {
    // storage can be off
  }
  fetch("/consent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ analytics: value.analytics, marketing: value.marketing }), keepalive: true }).catch(() => {});
  if (typeof window.gtag === "function") {
    const g = (on) => (on ? "granted" : "denied");
    window.gtag("consent", "update", {
      analytics_storage: g(value.analytics),
      ad_storage: g(value.marketing),
      ad_user_data: g(value.marketing),
      ad_personalization: g(value.marketing),
    });
  }
  if (!value.analytics) clearAnalyticsCookies();
}

// Opens the banner again (footer "Cookie settings" link).
export function CookieSettingsButton({ className = "" }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className}>
      Cookie settings
    </button>
  );
}

function Toggle({ checked, onChange, disabled, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${checked ? "bg-primary" : "bg-slate-300"} ${disabled ? "opacity-60" : ""}`}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`} />
    </button>
  );
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const saved = readChoice();
    if (!saved) setOpen(true);
    else if (!(Date.now() - saved.t < DAY)) saveChoice(saved);
    const reopen = () => {
      const c = readChoice();
      setAnalytics(!!c?.analytics);
      setMarketing(!!c?.marketing);
      setDetails(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const done = (choice) => {
    saveChoice(choice);
    setOpen(false);
    setDetails(false);
  };

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="cookie-title" className="fixed inset-x-3 bottom-3 z-[100] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[420px]">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm shadow-[0_24px_60px_-20px_rgba(15,23,42,0.45)]">
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Cookie className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="cookie-title" className="text-base font-bold text-heading">We value your privacy</h2>
            <p className="mt-1 leading-6 text-muted">
              We use necessary cookies to run this site. With your permission we also use Google Analytics cookies to understand how the site is used. Read our{" "}
              <Link href="/privacy-policy" className="font-semibold text-primary underline-offset-2 hover:underline">privacy policy</Link>.
            </p>
          </div>
          {details && (
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="text-muted hover:text-heading">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {details && (
          <ul className="mt-4 space-y-3 border-t border-slate-100 pt-4">
            <li className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-heading">Necessary</p>
                <p className="text-xs leading-5 text-muted">Security, your cookie choice and basic site functions. Always on.</p>
              </div>
              <Toggle checked disabled onChange={() => {}} label="Necessary cookies (always on)" />
            </li>
            <li className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-heading">Analytics</p>
                <p className="text-xs leading-5 text-muted">Google Analytics: pages visited and how the site is used, in aggregate.</p>
              </div>
              <Toggle checked={analytics} onChange={setAnalytics} label="Analytics cookies" />
            </li>
            <li className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-heading">Marketing</p>
                <p className="text-xs leading-5 text-muted">Lets Google measure ads and personalise advertising.</p>
              </div>
              <Toggle checked={marketing} onChange={setMarketing} label="Marketing cookies" />
            </li>
          </ul>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => done({ analytics: false, marketing: false })} className="rounded-xl border border-slate-300 px-3 py-2.5 font-semibold text-heading hover:bg-slate-50">
            Reject all
          </button>
          <button type="button" onClick={() => done({ analytics: true, marketing: true })} className="rounded-xl bg-primary px-3 py-2.5 font-semibold text-white hover:opacity-90">
            Accept all
          </button>
          {details ? (
            <button type="button" onClick={() => done({ analytics, marketing })} className="col-span-2 rounded-xl border border-primary px-3 py-2.5 font-semibold text-primary hover:bg-primary/5">
              Save my choices
            </button>
          ) : (
            <button type="button" onClick={() => setDetails(true)} className="col-span-2 py-1 text-xs font-semibold text-muted underline underline-offset-2 hover:text-heading">
              Manage preferences
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
