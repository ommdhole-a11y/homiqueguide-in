"use client";

import { useEffect, useRef, useState } from "react";

// Marks a block "wait" while it is still below the screen and "go" once it is
// seen. The server sends neither, so without JavaScript everything just shows.
export function useStage(onGo) {
  const ref = useRef(null);
  const [stage, setStage] = useState("");
  const cb = useRef(onGo);
  cb.current = onGo;
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    if (el.getBoundingClientRect().top > window.innerHeight) setStage("wait");
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setStage("go");
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) cb.current?.();
    }, { rootMargin: "0px 0px -18% 0px", threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, stage];
}

export default function Stage({ as: Tag = "div", children, ...rest }) {
  const [ref, stage] = useStage();
  return <Tag {...rest} ref={ref} data-stage={stage || undefined}>{children}</Tag>;
}
