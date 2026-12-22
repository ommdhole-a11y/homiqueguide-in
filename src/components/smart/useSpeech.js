"use client";

import { useEffect, useRef, useState } from "react";

// Browser speech to text. ok is false where the browser has none (the mic
// button is then hidden and typing still works).
export function useSpeech(onText) {
  const [ok, setOk] = useState(false);
  const [on, setOn] = useState(false);
  const rec = useRef(null);
  const cb = useRef(onText);
  cb.current = onText;
  useEffect(() => {
    setOk(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));
    return () => rec.current?.abort();
  }, []);
  const toggle = () => {
    if (on) return rec.current?.stop();
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    const r = new R();
    r.lang = "hi-IN";
    r.interimResults = false;
    r.onresult = (e) => cb.current(e.results[0][0].transcript);
    r.onend = () => setOn(false);
    r.onerror = () => setOn(false);
    rec.current = r;
    try {
      r.start();
      setOn(true);
    } catch {
      setOn(false);
    }
    return undefined;
  };
  return { ok, on, toggle };
}
