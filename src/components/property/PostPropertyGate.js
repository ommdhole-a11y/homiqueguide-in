"use client";

import { useEffect, useState } from "react";
import { ArrowRight, LogIn, UserPlus, Loader2, UserCog } from "lucide-react";
import { siteFetch, DASHBOARD_URL } from "@/lib/account";

const FORM = `${DASHBOARD_URL}/properties/new`;
const LISTING_ROLES = ["owner", "agent", "broker", "agency", "developer"];
const canList = (a) => LISTING_ROLES.includes(a.activeRole) || (a.organizations?.length > 0 && a.activeRole !== "channel_partner" && !["buyer", "tenant"].includes(a.activeRole));

// Logged in with a listing account: straight to the form.
// Logged out: log in or sign up, then the form opens.
export default function PostPropertyGate() {
  const [state, setState] = useState("checking"); // checking | guest | seeker | going
  const [name, setName] = useState("");

  useEffect(() => {
    siteFetch("/account/me")
      .then((r) => {
        const a = r.data;
        setName(String(a?.name || "").split(" ")[0]);
        if (a && canList(a)) {
          setState("going");
          window.location.replace(FORM);
        } else setState(a ? "seeker" : "guest");
      })
      .catch(() => setState("guest"));
  }, []);

  const btn = "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold transition";

  if (state === "checking" || state === "going") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm" aria-live="polite">
        <Loader2 className="h-7 w-7 animate-spin text-primary" />
        <p className="font-semibold text-heading">{state === "going" ? `Opening the listing form${name ? ` for ${name}` : ""}…` : "Checking your account…"}</p>
        {state === "going" && <a href={FORM} className="text-sm font-semibold text-primary hover:underline">Open it now</a>}
      </div>
    );
  }

  if (state === "seeker") {
    return (
      <div className="rounded-3xl border border-slate-100 bg-white p-6 text-center shadow-sm sm:p-8">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-light text-primary"><UserCog className="h-6 w-6" /></span>
        <h2 className="mt-4 text-xl font-extrabold text-heading">Hi{name ? ` ${name}` : ""}, add the Owner role to post</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-body">Your account is set up to find homes. Add <strong>Owner / Seller</strong> (or Agent) in your profile, switch to it, and the listing form opens.</p>
        <a href={`${DASHBOARD_URL}/profile`} className={`${btn} mt-6 bg-primary text-white hover:bg-primary-hover`}>Add a role in my profile <ArrowRight className="h-4 w-4" /></a>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 text-center shadow-sm sm:p-8">
      <h2 className="text-xl font-extrabold text-heading sm:text-2xl">Post your property free</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-body">Log in or create a free account. The listing form opens right after.</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <a href={`${DASHBOARD_URL}/register?type=owner&next=${encodeURIComponent("/properties/new")}`} className={`${btn} bg-primary text-white shadow-md shadow-primary/20 hover:bg-primary-hover`}>
          <UserPlus className="h-5 w-5" /> Sign up free
        </a>
        <a href={`${DASHBOARD_URL}/login?next=${encodeURIComponent("/properties/new")}`} className={`${btn} border border-slate-200 text-heading hover:border-primary hover:text-primary`}>
          <LogIn className="h-5 w-5" /> Log in
        </a>
      </div>
      <p className="mt-4 text-xs text-muted">Owners, agents and builders. No listing fees.</p>
    </div>
  );
}
