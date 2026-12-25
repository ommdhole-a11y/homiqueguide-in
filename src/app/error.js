"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, RotateCcw } from "lucide-react";

// Shown inside the normal header and footer when a page fails to load.
export default function PageError({ error, reset }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div role="alert" className="mx-auto max-w-xl text-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">This page did not load</h1>
        <p className="mt-3 text-body">Something went wrong on our side. Try again in a moment.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white hover:bg-primary-hover"><RotateCcw className="h-4 w-4" /> Try again</button>
          <Link href="/" className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-heading ring-1 ring-slate-200 hover:bg-slate-50"><Home className="h-4 w-4" /> Go to home</Link>
        </div>
      </div>
    </section>
  );
}
