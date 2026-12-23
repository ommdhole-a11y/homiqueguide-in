import { NextResponse } from "next/server";

// Old filter addresses (/properties?tab=rent) move for good to the clean pages.
// Done here because next.config redirects would keep the "?tab=" on the end.
const TAB = { buy: "/property-for-sale", rent: "/property-for-rent", "new-launch": "/new-projects", projects: "/new-projects", commercial: "/commercial-property", plots: "/plots-for-sale" };

export function middleware(req) {
  const sp = req.nextUrl.searchParams;
  if (![...sp.keys()].some((k) => ["tab", "q", "type", "trust"].includes(k))) return NextResponse.next();
  const to = req.nextUrl.clone();
  const q = (sp.get("q") || "").trim();
  to.search = "";
  if (q) { to.pathname = "/search"; to.searchParams.set("q", q); } else to.pathname = TAB[sp.get("tab")] || "/properties";
  return NextResponse.redirect(to, 308);
}
export const config = { matcher: "/properties" };
