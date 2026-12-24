"use client";

import { useEffect, useState } from "react";
import { ArrowRight, LogIn, Plus, UserPlus } from "lucide-react";
import { siteFetch, DASHBOARD_URL } from "@/lib/account";
import { openPostProperty } from "./PostPropertyLinks";

// Buttons for the post property page. A signed-in person gets one button to
// the form; anyone else can create an account or log in, then the form opens.
export default function PostPropertyGate() {
  const [name, setName] = useState(null); // null = not signed in
  useEffect(() => { siteFetch("/account/me").then((r) => r.data && setName(String(r.data.name || "").split(" ")[0])).catch(() => {}); }, []);
  const main = "btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-bold text-white hover:bg-primary-hover";
  if (name !== null) return <button type="button" onClick={openPostProperty} className={main}><Plus className="h-5 w-5" /> {name ? `${name}, add your property` : "Add your property"} <ArrowRight className="h-5 w-5" /></button>;
  const next = `next=${encodeURIComponent("/properties/new")}`;
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a href={`${DASHBOARD_URL}/register?type=owner&${next}`} className={main}><UserPlus className="h-5 w-5" /> Create free account</a>
      <a href={`${DASHBOARD_URL}/login?${next}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 px-6 py-3.5 text-base backdrop-blur-md font-bold text-white ring-1 ring-white/30 hover:bg-white/25"><LogIn className="h-5 w-5" /> I have an account</a>
    </div>
  );
}
