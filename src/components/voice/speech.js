"use client";

// Browser speech (free, no API key): speechSynthesis to talk, SpeechRecognition
// to listen. Chrome sends recognised audio to its own speech service; the page
// says so before a call starts.

export const recognitionSupported = () =>
  typeof window !== "undefined" && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

export const speechSupported = () => typeof window !== "undefined" && "speechSynthesis" in window;

// Female voices by name across Chrome (Google), Edge/Windows (Microsoft),
// Apple and Android. Known male voices are never picked.
const FEMALE = /(google हिन्दी|google hindi|swara|kalpana|heera|neerja|aarohi|ananya|lekha|veena|kajal|isha|female|woman|hi-in-x-hia|hi-in-x-hie|en-in-x-ena|en-in-x-enc|zira|aria|jenny|samantha)/i;
const MALE = /(hemant|ravi|madhur|prabhat|rishi|aarav|kunal|\bmale|hi-in-x-hid|hi-in-x-hic|en-in-x-ene|en-in-x-end|david|mark|guy)/i;

export function pickVoice(lang) {
  const base = lang.split("-")[0];
  const score = (v) => {
    let n = 0;
    if (v.lang.replace("_", "-") === lang) n += 20;
    else if (v.lang.startsWith(base)) n += 10;
    else return -1;
    if (FEMALE.test(v.name)) n += 30;
    if (MALE.test(v.name) && !/female/i.test(v.name)) n -= 40;
    if (/natural|online|neural|enhanced|premium/i.test(v.name)) n += 8;
    if (/google/i.test(v.name)) n += 4;
    return n;
  };
  const ranked = window.speechSynthesis.getVoices().map((v) => [score(v), v]).filter(([n]) => n >= 0).sort((x, y) => y[0] - x[0]);
  return ranked[0]?.[1] || null;
}

export const voiceIsFemale = (v) => Boolean(v && FEMALE.test(v.name));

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
    // A calm, friendly pace. If only an unnamed/default voice exists, a
    // slightly higher pitch keeps it soft.
    u.rate = lang.startsWith("hi") ? 0.97 : 1;
    u.pitch = voiceIsFemale(v) ? 1.05 : 1.2;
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
