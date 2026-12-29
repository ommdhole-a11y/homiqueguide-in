"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { readChoice } from "./fields";

// Repeats what was chosen on /advertise-with-us.
export default function YourChoice({ audience }) {
  const [c, setC] = useState(null);
  useEffect(() => { const x = readChoice(); if (x.who === audience) setC(x); }, [audience]);
  if (!c) return null;
  return <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-white px-4 py-3 text-sm text-body ring-1 ring-primary/20"><span>For you: <b className="text-heading">{[c.goal, c.type, c.city].filter(Boolean).join(" · ")}</b></span><Link href="/advertise-with-us" className="font-bold text-primary underline">Change</Link></p>;
}
