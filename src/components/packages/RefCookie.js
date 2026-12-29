"use client";

import { useEffect } from "react";

// ?ref=CODE from a channel partner's link is remembered for 30 days, so a later
// sign-up or order can be traced to that partner. Shared with my.homiqueguide.com.
export default function RefCookie() {
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("ref");
    if (!/^HG[A-Z0-9]{7}$/.test(code || "")) return;
    const domain = /(^|\.)homiqueguide\.com$/.test(window.location.hostname) ? "; domain=.homiqueguide.com; secure" : "";
    document.cookie = `hq_ref=${code}; path=/; max-age=${30 * 86400}; samesite=lax${domain}`;
  }, []);
  return null;
}
