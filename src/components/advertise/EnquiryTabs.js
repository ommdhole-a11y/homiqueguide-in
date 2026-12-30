"use client";

import { useEffect, useState } from "react";
import PackageForm from "@/components/packages/PackageForm";
import PackageQuiz from "./PackageQuiz";

const TABS = [["callback", "Call me back"], ["find", "Show me packages"]];

// The callback form and the package finder share one card. Links to #callback
// and #find anywhere on the page open the matching one.
export default function EnquiryTabs({ plans }) {
  const [tab, setTab] = useState("callback");
  useEffect(() => {
    const open = (hash) => { const t = TABS.find(([k]) => `#${k}` === hash); if (t) setTab(t[0]); };
    const click = (e) => open(e.target.closest?.("a[href^='#']")?.hash);
    open(window.location.hash);
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  // The callback form picks up the package name and the answers.
  function call(name) {
    setTab("callback");
    window.dispatchEvent(new CustomEvent("hq-plan", { detail: name }));
    requestAnimationFrame(() => document.getElementById("pf-name")?.focus());
  }
  return (
    <>
      <div role="group" aria-label="What would you like?" className="grid grid-cols-2 gap-1 rounded-2xl bg-primary-light p-1">
        {TABS.map(([k, t]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={`rounded-xl px-2 py-3 text-sm font-bold transition ${tab === k ? "bg-white text-primary shadow-sm" : "text-body hover:text-heading"}`}>{t}</button>)}
      </div>
      <div className="mt-6" hidden={tab !== "callback"}><PackageForm /></div>
      <div className="mt-6" hidden={tab !== "find"}><PackageQuiz plans={plans} onCall={call} /></div>
    </>
  );
}
