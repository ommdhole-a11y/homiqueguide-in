"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { siteFetch, loginUrl } from "@/lib/account";

// Saved listings of the visitor, asked for once per page and only when someone
// reaches for a heart, so visitors without an account cost no request.
let ids = null;
let asking = null;
const all = new Set();
const tell = () => all.forEach((fn) => fn());
const load = () => (asking ||= siteFetch("/app/saved/ids").then((r) => { ids = new Set(r.data); tell(); }).catch((e) => { asking = null; throw e; }));

export default function SaveButton({ id, title, tabIndex }) {
  const [, draw] = useState(0);
  const [error, setError] = useState(false);
  useEffect(() => {
    const fn = () => draw((n) => n + 1);
    all.add(fn);
    return () => all.delete(fn);
  }, []);
  const saved = Boolean(ids?.has(id));

  const toggle = async () => {
    setError(false);
    const known = ids !== null;
    try {
      await load();
      // The heart looked empty but this home was saved before: show that, remove nothing.
      if (!known && ids.has(id)) return;
      const add = !ids.has(id);
      if (add) ids.add(id); else ids.delete(id);
      tell();
      try {
        await (add ? siteFetch("/app/saved", { method: "POST", body: { propertyId: id } }) : siteFetch(`/app/saved/${id}`, { method: "DELETE" }));
      } catch (e) {
        if (add) ids.delete(id); else ids.add(id);
        tell();
        throw e;
      }
    } catch (e) {
      if (e.status === 401) window.location.href = loginUrl("/saved");
      else setError(true);
    }
  };

  return (
    <button type="button" onClick={toggle} onPointerEnter={(e) => e.pointerType === "mouse" && load().catch(() => {})} tabIndex={tabIndex} aria-pressed={saved} aria-label={`${saved ? "Remove from saved" : "Save"}: ${title}`} className="group/save relative z-10 -ml-1.5 inline-flex min-h-11 items-center gap-2 rounded-xl px-1.5 text-sm font-semibold text-heading">
      <Heart className={`h-6 w-6 text-primary transition duration-300 group-hover/save:scale-110 group-active/save:scale-90 motion-reduce:transform-none ${saved ? "fill-primary" : "fill-primary/15"}`} />
      <span aria-live="polite">{error ? "Try again" : saved ? "Saved" : "Save"}</span>
    </button>
  );
}
