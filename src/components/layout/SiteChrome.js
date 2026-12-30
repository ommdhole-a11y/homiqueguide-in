"use client";

import { usePathname } from "next/navigation";

// The site's own header, footer, tab bar and chat. Builder pages carry only the
// builder's name, so they are left out there.
export default function SiteChrome({ children }) {
  return /^\/builders\/./.test(usePathname() || "") ? null : children;
}
