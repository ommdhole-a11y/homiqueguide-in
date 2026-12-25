"use client";

import { API_BASE } from "@/lib/api";

// The dashboard (my.homiqueguide.com) owns sign-in. The session cookie is
// shared across *.homiqueguide.com, so the site can call the API with it.
export const DASHBOARD_URL = (process.env.NEXT_PUBLIC_DASHBOARD_URL || "https://my.homiqueguide.com").replace(/\/$/, "");

export async function siteFetch(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      signal: AbortSignal.timeout(20_000),
      credentials: "include",
      headers: { "Content-Type": "application/json", "X-HQ-Client": "1" },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    const err = new Error("Could not reach HomiqueGuide. Check your internet connection and try again.");
    err.status = 0;
    throw err;
  }
  const payload = await res.json().catch(() => null);
  if (!res.ok) {
    const err = new Error(payload?.error || "Something went wrong. Please try again.");
    err.status = res.status;
    err.fields = payload?.fields || {};
    throw err;
  }
  return payload;
}

export const loginUrl = (back) => `${DASHBOARD_URL}/login${back ? `?next=${encodeURIComponent(back)}` : ""}`;
