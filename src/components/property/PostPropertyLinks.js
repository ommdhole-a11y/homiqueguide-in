"use client";

import { useEffect } from "react";
import { siteFetch, DASHBOARD_URL } from "@/lib/account";

// "Post property" buttons go straight to work:
//   signed in               -> the listing form
//   has an account, signed out -> login, then the form
//   first visit             -> create an account, then the form
// Links marked data-info open the information page instead.
export async function openPostProperty() {
  let to = `${DASHBOARD_URL}/properties/new`;
  try {
    if (!(await siteFetch("/account/me")).data) throw new Error("guest");
  } catch {
    const next = encodeURIComponent("/properties/new");
    to = /(?:^|; )hq_known=1/.test(document.cookie) ? `${DASHBOARD_URL}/login?next=${next}` : `${DASHBOARD_URL}/register?type=owner&next=${next}`;
  }
  window.location.href = to;
}

export default function PostPropertyLinks() {
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href="/post-property"]');
      if (!a || a.hasAttribute("data-info")) return;
      e.preventDefault();
      e.stopPropagation();
      a.style.opacity = "0.7";
      openPostProperty();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
