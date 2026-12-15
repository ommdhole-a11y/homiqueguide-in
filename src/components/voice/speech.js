"use client";

import { API_BASE } from "@/lib/api";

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

// ---------------------------------------------------------------- natural voice
// Neural female voice from our own server (Kokoro, free and self-hosted).
// Sentences are fetched one after another and played in order, so speech
// starts after the first sentence. Any failure falls back to browser speech.


let neuralOk = true; // switched off for the page after a failure
let current = null; // { audio, cancelled }

const cache = new Map();
function fetchClip(text, lang) {
  const key = `${lang}|${text}`;
  if (!cache.has(key)) {
    const p = fetch(`${API_BASE}/app/voice/tts`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", "X-HQ-Client": "1" },
      body: JSON.stringify({ text, lang: lang.startsWith("hi") ? "hi" : "en" }),
    }).then((r) => {
      if (!r.ok) throw new Error("tts");
      return r.blob();
    }).then((b) => URL.createObjectURL(b));
    p.catch(() => cache.delete(key));
    cache.set(key, p);
  }
  return cache.get(key);
}

// Speaking speed chosen by the user (0.85 slow, 1 normal, 1.15 fast).
let rate = 1;
export const setSpeechRate = (r) => {
  rate = r;
};

// Say Latin abbreviations the Hindi way so the Hindi voice reads them clearly.
const forVoice = (text, lang) =>
  lang.startsWith("hi") ? text.replace(/\bBHK\b/g, "बी एच के").replace(/\bRK\b/g, "आर के").replace(/₹/g, "") : text;

const sentences = (text) => text.match(/[^.?!।]+[.?!।]*/g)?.map((x) => x.trim()).filter(Boolean) || [text];

// Warm the cache for a line that is about to be said.
export const prepare = (text, lang) => {
  if (neuralOk && text) sentences(forVoice(text, lang)).slice(0, 1).forEach((t) => fetchClip(t, lang).catch(() => {}));
};

async function speakNeural(text, lang) {
  const job = { cancelled: false, audio: null };
  current = job;
  const parts = sentences(forVoice(text, lang));
  const clips = [];
  // fetch in order (the server makes one at a time anyway)
  let chain = Promise.resolve();
  for (const p of parts) {
    chain = chain.then(() => fetchClip(p, lang));
    clips.push(chain);
  }
  for (const clip of clips) {
    const url = await clip; // throws -> caller falls back
    if (job.cancelled) return;
    await new Promise((resolve) => {
      const a = new Audio(url);
      a.playbackRate = rate;
      a.preservesPitch = true;
      job.audio = a;
      a.onended = resolve;
      a.onerror = resolve;
      a.play().catch(resolve);
    });
    if (job.cancelled) return;
  }
}

export function speak(text, lang) {
  if (neuralOk && text) {
    return speakNeural(text, lang).catch(() => {
      neuralOk = false;
      return speakBrowser(text, lang);
    });
  }
  return speakBrowser(text, lang);
}

function speakBrowser(text, lang) {
  return new Promise((resolve) => {
    if (!speechSupported() || !text) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    const v = pickVoice(lang);
    if (v) u.voice = v;
    // A calm, friendly pace. If only an unnamed/default voice exists, a
    // slightly higher pitch keeps it soft.
    u.rate = (lang.startsWith("hi") ? 0.97 : 1) * rate;
    u.pitch = voiceIsFemale(v) ? 1.05 : 1.2;
    u.onend = resolve;
    u.onerror = resolve;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  });
}

export const stopSpeaking = () => {
  if (current) {
    current.cancelled = true;
    current.audio?.pause();
    current.audio?.dispatchEvent(new Event("ended"));
  }
  if (speechSupported()) window.speechSynthesis.cancel();
};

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
