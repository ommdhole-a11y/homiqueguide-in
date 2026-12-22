// Saves the cookie choice from the server. Safari and Brave delete cookies made
// by page scripts after 7 days, which made the banner come back; cookies set by
// the server are kept for their full time.
export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (typeof body?.analytics !== "boolean" || typeof body?.marketing !== "boolean") return new Response(null, { status: 400 });
  const value = encodeURIComponent(JSON.stringify({ v: 1, analytics: body.analytics, marketing: body.marketing, t: Date.now() }));
  const host = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").split(":")[0];
  const live = /(^|\.)homiqueguide\.com$/.test(host);
  return new Response(null, {
    status: 204,
    headers: { "Set-Cookie": `hq_consent=${value}; Max-Age=34560000; Path=/; SameSite=Lax${live ? "; Secure; Domain=.homiqueguide.com" : ""}`, "Cache-Control": "no-store" },
  });
}
