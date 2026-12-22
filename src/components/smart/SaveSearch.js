"use client";

import { useState } from "react";
import { BellRing, Loader2 } from "lucide-react";
import { siteFetch, loginUrl, DASHBOARD_URL } from "@/lib/account";

export default function SaveSearch({ filters }) {
  const [state, setState] = useState("");
  const [err, setErr] = useState("");
  const save = async () => {
    setState("busy");
    setErr("");
    try {
      await siteFetch("/app/searches", { method: "POST", body: { filters } });
      setState("done");
    } catch (e) {
      if (e.status === 401) window.location.href = loginUrl(window.location.href);
      setErr(e.message);
      setState("");
    }
  };
  if (state === "done") return <p role="status" className="text-sm font-semibold text-emerald-700">Saved. We will tell you about new matches. <a className="underline" href={`${DASHBOARD_URL}/searches`}>Manage</a></p>;
  return (
    <div>
      <button type="button" onClick={save} disabled={state === "busy"} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-hover disabled:opacity-60">{state === "busy" ? <Loader2 className="h-4 w-4 animate-spin" /> : <BellRing className="h-4 w-4" />} Alert me</button>
      {err && <p role="alert" className="mt-1 text-xs text-red-600">{err}</p>}
    </div>
  );
}
