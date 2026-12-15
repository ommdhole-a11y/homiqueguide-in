"use client";

// Browser speech (free, no API key): speechSynthesis to talk, SpeechRecognition
// to listen. Chrome sends recognised audio to its own speech service; the page
// says so before a call starts.

export const recognitionSupported = () =>
  typeof window !== "undefined" && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

export const speechSupported = () => typeof window !== "undefined" && "speechSynthesis" in window;

function pickVoice(lang) {
  const voices = window.speechSynthesis.getVoices();
  const base = lang.split("-")[0];
  return (
    voices.find((v) => v.lang === lang && /female|google/i.test(v.name)) ||
    voices.find((v) => v.lang === lang) ||
    voices.find((v) => v.lang.startsWith(base)) ||
    null
  );
}

// Voices load late in Chrome; wait for them once.
export function voicesReady() {
  if (!speechSupported()) return Promise.resolve();
  if (window.speechSynthesis.getVoices().length) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => resolve();
    window.speechSynthesis.addEventListener("voiceschanged", done, { once: true });
    setTimeout(done, 1500);
  });
}

export function speak(text, lang) {
  return new Promise((resolve) => {
    if (!speechSupported() || !text) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    const v = pickVoice(lang);
    if (v) u.voice = v;
    u.rate = lang.startsWith("hi") ? 0.95 : 1;
    u.onend = resolve;
    u.onerror = resolve;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  });
}

export const stopSpeaking = () => speechSupported() && window.speechSynthesis.cancel();

// Listens for one answer. onInterim shows live captions. Resolves with the
// final text, or "" when nothing was heard. Returns { promise, stop }.
export function listen(lang, onInterim) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const rec = new SR();
  rec.lang = lang;
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 1;
  let finalText = "";
  let settled = false;
  const promise = new Promise((resolve, reject) => {
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalText += e.results[i][0].transcript;
        else interim += e.results[i][0].transcript;
      }
      onInterim?.(finalText || interim);
    };
    rec.onerror = (e) => {
      if (settled) return;
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        settled = true;
        reject(new Error("mic-blocked"));
      }
    };
    rec.onend = () => {
      if (settled) return;
      settled = true;
      resolve(finalText.trim());
    };
  });
  try {
    rec.start();
  } catch {
    /* already started */
  }
  return {
    promise,
    stop: () => {
      try {
        rec.abort();
      } catch {
        /* ignore */
      }
    },
  };
}
