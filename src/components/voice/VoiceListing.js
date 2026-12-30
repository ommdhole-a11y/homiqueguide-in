"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, Volume2, Bot, Check, Clock, ExternalLink, ImagePlus, Keyboard, Languages, Loader2, Mic, MicOff,
  Pencil, Phone, PhoneOff, RotateCcw, Send, ShieldCheck, Sparkles, Trash2, Upload, Hand, Gauge, TrendingUp, Zap, ListChecks, MessageSquare,
} from "lucide-react";
import { API_BASE, assetUrl } from "@/lib/api";
import { siteFetch, loginUrl, DASHBOARD_URL } from "@/lib/account";
import { trackEvent } from "@/lib/analytics";
import {
  STEPS, activeSteps, nextStep, textOf, isSkip, isBack, parseYesNo, toListingBody, ROOMS, inr,
  extractMany, sayValue, hintFor, ackWord, missLine, isCorrection, isRepeat, isWait, summaryLine, isFiller, needsNameCheck, isOdd,
  autoDescription, qualityScore, priceInsightLine,
} from "@/lib/voiceListing";
import { listen, speak, stopSpeaking, voicesReady, recognitionSupported, speechSupported, setSpeechRate } from "./speech";

const SPEEDS = [[0.85, "Slow", "धीरे"], [1, "Normal", "सामान्य"], [1.15, "Fast", "तेज़"]];

const byId = (id) => STEPS.find((st) => st.id === id);
const MAX_CALL_SECONDS = 10 * 60;
const MAX_PHOTOS = 20;
const STORE = "hq-voice-listing";

const LANGS = {
  hi: { label: "हिंदी / Hinglish", speak: "hi-IN", hear: "hi-IN" },
  en: { label: "English", speak: "en-IN", hear: "en-IN" },
};

const SAY = {
  hi: {
    hello: (n) => `नमस्ते${n ? ` ${n} जी` : ""}! मैं होमिक गाइड की वॉइस असिस्टेंट हूँ, एक ऑटोमेटेड असिस्टेंट. आपकी प्रॉपर्टी की लिस्टिंग बनाने में मदद करूँगी. बस कुछ आसान सवाल पूछूँगी, आप आराम से जवाब दीजिए. एक बार में कई बातें भी बता सकते हैं. चलिए, शुरू करते हैं!`,
    repeat: "ज़रूर, फिर से पूछती हूँ.",
    think: "कोई बात नहीं, आराम से सोच लीजिए.",
    good: "बढ़िया.",
    heardRight: (v) => `${v}, सही सुना मैंने?`,
    oddCheck: (v) => `${v}? ये थोड़ा अलग लग रहा है, क्या सही है?`,
    sayAgain: "ओह, माफ़ कीजिए. एक बार फिर बताइए.",
    wait: "ज़रूर, आराम से. जब तैयार हों, बता दीजिए.",
    stillThere: "हैलो, क्या आप मुझे सुन पा रहे हैं?",
    stillThere2: "कोई जल्दी नहीं है. चाहें तो नीचे टाइप भी कर सकते हैं.",
    skipOk: "कोई बात नहीं, आगे चलते हैं.",
    skipNo: "ये जानकारी ज़रूरी है, इसके बिना लिस्टिंग नहीं बन पाएगी.",
    back: "ठीक है, पिछला सवाल फिर से.",
    changed: "ठीक है, बदल दिया.",
    whatWrong: "कोई बात नहीं. बताइए, क्या बदलना है? जैसे, कीमत 90 लाख है.",
    fix: "ठीक है. स्क्रीन पर जो गलत है, उसे वहीं बदल दीजिए.",
    photos: "बहुत बढ़िया, आपकी डिटेल्स सेव हो गई हैं! अब बस प्रॉपर्टी की कुछ फ़ोटो डाल दीजिए, लिविंग रूम, बेडरूम, किचन और बाहर की. दिन की रोशनी वाली साफ़ फ़ोटो सबसे अच्छी रहती हैं. धन्यवाद!",
    timeUp: "कॉल का समय पूरा हो गया. बाकी जानकारी स्क्रीन पर भर दीजिए.",
    saveFail: "माफ़ कीजिए, सेव करने में दिक्कत आई. स्क्रीन पर देखकर दोबारा कोशिश कीजिए.",
  },
  en: {
    hello: (n) => `Hi${n ? ` ${n}` : ""}! I'm HomiqueGuide's voice assistant, an automated assistant. I'll help you create your property listing. I'll ask a few simple questions, so take your time. You can also tell me several things at once. Let's begin!`,
    repeat: "Sure, let me ask again.",
    think: "No problem, take your time.",
    good: "Great.",
    heardRight: (v) => `${v}, did I get that right?`,
    oddCheck: (v) => `${v}? That sounds a bit unusual, is that right?`,
    sayAgain: "Oh, sorry about that. Please tell me once more.",
    wait: "Of course, take your time. Tell me when you're ready.",
    stillThere: "Hello, can you hear me?",
    stillThere2: "No rush at all. You can also type below if that's easier.",
    skipOk: "No problem, let's move on.",
    skipNo: "I need this one, the listing can't be created without it.",
    back: "Okay, the previous question again.",
    changed: "Okay, changed that.",
    whatWrong: "No problem. What should I change? For example, the price is 90 lakh.",
    fix: "Okay. Please correct anything that's wrong on the screen.",
    photos: "Wonderful, your details are saved! Now just add some photos: living room, bedrooms, kitchen and outside. Clear daylight photos work best. Thank you!",
    timeUp: "The call time is over. Please fill in the rest on screen.",
    saveFail: "Sorry, I couldn't save that. Please check the screen and try again.",
  },
};

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

// ---------------------------------------------------------------- waveform

function Wave({ level, mode }) {
  const bars = 28;
  return (
    <div className="flex h-16 items-center justify-center gap-1" aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => {
        const wave = mode === "speaking" ? 0.35 + 0.65 * Math.abs(Math.sin(Date.now() / 180 + i * 0.6)) : mode === "listening" ? Math.min(1, level * (0.6 + 0.8 * Math.abs(Math.sin(i * 1.7)))) : 0.08;
        return (
          <span
            key={i}
            className={`w-1.5 rounded-full transition-all duration-100 ${mode === "speaking" ? "bg-white" : "bg-emerald-300"}`}
            style={{ height: `${Math.max(6, wave * 64)}px`, opacity: 0.5 + wave / 2 }}
          />
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------- main

export default function VoiceListing() {
  const [account, setAccount] = useState(undefined); // undefined = checking, null = signed out
  const [lang, setLang] = useState("hi");
  const [stage, setStage] = useState("intro"); // intro | call | review | photos | preview | done
  const [draft, setDraft] = useState({});
  const [done, setDone] = useState(() => new Set());
  const [draftId, setDraftId] = useState(null);
  const [mode, setMode] = useState("idle"); // idle | speaking | listening | thinking
  const [status, setStatus] = useState("");
  const [aiText, setAiText] = useState("");
  const [heard, setHeard] = useState("");
  const [typed, setTyped] = useState("");
  const [muted, setMuted] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [level, setLevel] = useState(0);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [canHear, setCanHear] = useState(true);
  const [resume, setResume] = useState(null);
  const [chat, setChat] = useState([]); // live transcript
  const [speed, setSpeed] = useState(1);
  const [detailed, setDetailed] = useState(false);
  const [insight, setInsight] = useState(null);
  const insightAsked = useRef(false);
  const chatEnd = useRef(null);

  const live = useRef(false);
  const mutedRef = useRef(false);
  const answerRef = useRef(null); // resolves the current answer (voice or typed)
  const queuedRef = useRef(""); // typed while the assistant was talking
  const recRef = useRef(null);
  const streamRef = useRef(null);
  const audioRef = useRef(null);
  const draftRef = useRef({});
  const doneRef = useRef(new Set());
  const historyRef = useRef([]);

  useEffect(() => {
    siteFetch("/account/me").then((r) => setAccount(r.data)).catch(() => setAccount(null));
    setCanHear(recognitionSupported());
    const sp = Number(localStorage.getItem("hq-voice-speed"));
    if (SPEEDS.some(([v]) => v === sp)) {
      setSpeed(sp);
      setSpeechRate(sp);
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "null");
      if (saved?.draft && Object.keys(saved.draft).length) setResume(saved);
    } catch {
      /* ignore */
    }
    return () => endCall(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keep refs and local copy in step with state
  const update = useCallback((patch, stepId) => {
    draftRef.current = { ...draftRef.current, ...patch };
    if (stepId) doneRef.current = new Set([...doneRef.current, stepId]);
    setDraft(draftRef.current);
    setDone(new Set(doneRef.current));
  }, []);

  useEffect(() => {
    if (!Object.keys(draft).length) return;
    localStorage.setItem(STORE, JSON.stringify({ draft, done: [...done], draftId, lang }));
  }, [draft, done, draftId, lang]);

  // Each new step starts at the top of the tool, not wherever the page was scrolled.
  const topRef = useRef(null);
  useEffect(() => {
    if (stage !== "intro") topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stage]);

  // call timer and hard stop
  useEffect(() => {
    if (stage !== "call") return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [stage]);
  useEffect(() => {
    if (stage === "call" && seconds >= MAX_CALL_SECONDS) {
      const say = SAY[lang];
      endCall();
      speak(say.timeUp, LANGS[lang].speak);
      setStage("review");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds]);

  // redraw the "speaking" wave
  const [, tick] = useState(0);
  useEffect(() => {
    if (mode !== "speaking") return;
    const t = setInterval(() => tick((n) => n + 1), 90);
    return () => clearInterval(t);
  }, [mode]);

  async function startMic() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      streamRef.current = stream;
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const an = ctx.createAnalyser();
      an.fftSize = 256;
      ctx.createMediaStreamSource(stream).connect(an);
      const data = new Uint8Array(an.frequencyBinCount);
      const loop = () => {
        if (!audioRef.current) return;
        an.getByteFrequencyData(data);
        setLevel(Math.min(1, data.reduce((a, b) => a + b, 0) / data.length / 60));
        requestAnimationFrame(loop);
      };
      audioRef.current = ctx;
      loop();
      return true;
    } catch {
      return false;
    }
  }

  function stopMic() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    audioRef.current?.close?.();
    audioRef.current = null;
    setLevel(0);
  }

  function endCall(silent) {
    live.current = false;
    stopSpeaking();
    recRef.current?.stop();
    answerRef.current?.("");
    stopMic();
    if (!silent) {
      setMode("idle");
      setStatus("");
    }
  }

  async function say(text) {
    if (!live.current) return;
    setAiText(text);
    setChat((c) => [...c.slice(-60), { who: "ai", text }]);
    setMode("speaking");
    setStatus("Assistant is speaking");
    await speak(text, LANGS[lang].speak);
  }

  // One answer: from the mic, or from the text box (whichever comes first).
  function getAnswer(step) {
    return new Promise((resolve) => {
      let finished = false;
      const finish = (t) => {
        if (finished) return;
        finished = true;
        answerRef.current = null;
        recRef.current?.stop();
        if (t) setChat((c) => [...c.slice(-60), { who: "me", text: t }]);
        resolve(t);
      };
      let silent = 0;
      answerRef.current = finish;
      setHeard("");
      if (queuedRef.current) {
        const t = queuedRef.current;
        queuedRef.current = "";
        return finish(t);
      }
      const hear = () => {
        if (finished || !live.current) return;
        if (mutedRef.current || !recognitionSupported()) {
          setMode("idle");
          setStatus(mutedRef.current ? "Microphone muted: type your answer" : "Type your answer");
          return;
        }
        setMode("listening");
        setStatus("Listening…");
        const r = listen(step?.names ? "en-IN" : LANGS[lang].hear, setHeard);
        recRef.current = r;
        r.promise
          .then((t) => {
            if (finished) return;
            if (t) finish(t);
            else if (live.current) {
              // silence: keep listening a while, then let the assistant check in
              silent++;
              if (silent >= 3) finish("");
              else setTimeout(hear, 250);
            }
          })
          .catch(() => {
            setError("Microphone access is blocked. Allow it in the browser, or type your answers.");
            mutedRef.current = true;
            setMuted(true);
            hear();
          });
      };
      answerRef.current.hear = hear;
      hear();
    });
  }

  // The conversation. `lead` is what is said before the next question (an
  // acknowledgement, "sorry", etc.) so the assistant flows like a person.
  async function runCall() {
    const s = SAY[lang];
    const first = (account?.name || "").trim().split(/\s+/)[0] || "";
    await say(s.hello(/^[\p{L}]{2,20}$/u.test(first) ? first : ""));
    let misses = 0;
    let quiet = 0;
    let lead = "";
    let override = null;
    while (live.current) {
      const step = nextStep(draftRef.current, doneRef.current);
      if (!step) break;
      const q = textOf(lang === "hi" ? step.hi : step.en, draftRef.current);
      await say(override ?? [lead, q].filter(Boolean).join(" "));
      lead = "";
      override = null;
      if (!live.current) return;
      const answer = await getAnswer(step);
      if (!live.current) return;

      if (!answer) {
        quiet++;
        override = quiet >= 2 ? s.stillThere2 : `${s.stillThere} ${q}`;
        continue;
      }
      quiet = 0;
      setMode("thinking");
      setHeard(answer);

      if (isFiller(answer)) {
        lead = s.think;
        continue;
      }
      if (isRepeat(answer)) {
        lead = s.repeat;
        continue;
      }
      if (isWait(answer)) {
        override = s.wait;
        continue;
      }
      if (isBack(answer) && historyRef.current.length) {
        const prev = historyRef.current.pop();
        doneRef.current = new Set([...doneRef.current].filter((id) => id !== prev));
        setDone(new Set(doneRef.current));
        lead = s.back;
        misses = 0;
        continue;
      }
      if (isSkip(answer)) {
        if (step.required) {
          lead = s.skipNo;
          continue;
        }
        historyRef.current.push(step.id);
        update({}, step.id);
        lead = s.skipOk;
        misses = 0;
        continue;
      }

      // The answer to this question, plus anything else said in the same breath.
      const patch = step.parse(answer, draftRef.current);
      const base = { ...draftRef.current, ...(patch || {}) };
      const more = extractMany(answer, base, (id) => id !== step.id && !doneRef.current.has(id));
      const got = [...(patch ? [step.id] : []), ...more.got];

      if (got.length) {
        misses = 0;
        if (step.id === "category" && draftRef.current.category && patch && draftRef.current.category !== patch.category) {
          doneRef.current = new Set([...doneRef.current].filter((id) => ["purpose", "category"].includes(id)));
        }
        historyRef.current.push(...got);
        draftRef.current = more.draft;
        doneRef.current = new Set([...doneRef.current, ...got]);
        setDraft(draftRef.current);
        setDone(new Set(doneRef.current));
        // "फ्लैट" already says it is residential: don't read both.
        const checkId = got.find((id) => needsNameCheck(id, draftRef.current) || isOdd(id, draftRef.current));
        // The value being checked is said once, in the check question.
        const spoken = got.filter((id) => id !== checkId && !(id === "category" && got.includes("type")));
        const said = spoken.map((id) => sayValue(id, draftRef.current, lang)).filter(Boolean).join(", ");
        lead = said ? `${ackWord(lang)} ${said}.` : "";
        // Real asking prices nearby, once, right after the price is heard.
        if (got.includes("price") && !insightAsked.current && !checkId) {
          insightAsked.current = true;
          const info = await fetchInsight(draftRef.current);
          if (info) {
            setInsight(info);
            lead = `${lead} ${priceInsightLine(info, draftRef.current, lang)}`.trim();
          }
        }

        // Names are easy to mishear, and some numbers sound wrong: check them
        // back the way a person would ("12 square feet? Is that right?").
        let tries = 0;
        while (checkId && live.current && tries++ < 3) {
          const value = sayValue(checkId, draftRef.current, lang);
          const odd = isOdd(checkId, draftRef.current);
          await say([lead, odd ? s.oddCheck(value) : s.heardRight(value)].filter(Boolean).join(" "));
          lead = "";
          const reply = await getAnswer(byId(checkId));
          if (!live.current) return;
          if (!reply || isFiller(reply)) continue;
          setHeard(reply);
          const yn = parseYesNo(reply);
          if (yn === true && !isCorrection(reply)) {
            lead = s.good;
            break;
          }
          // "नहीं, वाकड" / "नहीं, 1200": the right value straight away
          const cleaned = reply.replace(/^(nahi|nahin|no|नहीं|ना|गलत|galat)[\s,.]*/i, "").trim();
          const fresh = cleaned && yn !== true && parseYesNo(cleaned) === null && !isFiller(cleaned) ? byId(checkId).parse(cleaned, draftRef.current) : null;
          if (fresh) {
            update(fresh);
            // still odd: the check question itself says the value
            if (isOdd(checkId, draftRef.current)) continue;
            lead = `${ackWord(lang)} ${sayValue(checkId, draftRef.current, lang)}.`;
            break;
          }
          // plain "no": ask that question again
          doneRef.current = new Set([...doneRef.current].filter((id) => id !== checkId));
          setDone(new Set(doneRef.current));
          historyRef.current = historyRef.current.filter((id) => id !== checkId);
          lead = s.sayAgain;
          break;
        }
        continue;
      }

      // "नहीं, कीमत 90 लाख है": a fix to something already answered.
      if (isCorrection(answer)) {
        const fixed = extractMany(answer, draftRef.current, (id) => doneRef.current.has(id));
        const changed = fixed.got.filter((id) => sayValue(id, fixed.draft, lang) !== sayValue(id, draftRef.current, lang));
        if (changed.length) {
          update(fixed.draft);
          lead = `${s.changed} ${changed.map((id) => sayValue(id, draftRef.current, lang)).join(", ")}.`;
          continue;
        }
      }

      misses++;
      if (misses >= 3 && !step.required) {
        historyRef.current.push(step.id);
        update({}, step.id);
        lead = s.skipOk;
        misses = 0;
        continue;
      }
      override = `${missLine(lang, misses)} ${hintFor(step.id, lang, draftRef.current)}`;
    }
    if (!live.current) return;

    // Read everything back; allow a couple of spoken fixes.
    for (let round = 0; round < 3 && live.current; round++) {
      await say([round === 0 ? lead : "", summaryLine(draftRef.current, lang)].filter(Boolean).join(" "));
      let reply = await getAnswer(null);
      if (!live.current) return;
      if (!reply) continue;
      setHeard(reply);
      const yes = parseYesNo(reply);
      if (yes === true && !isCorrection(reply)) {
        const ok = await saveDraft();
        await say(ok ? s.photos : s.saveFail);
        endCall();
        setStage(ok ? "photos" : "review");
        return;
      }
      // "नहीं, कीमत 90 लाख है" can come in the same breath.
      let fixed = extractMany(reply, draftRef.current, () => true);
      let changed = fixed.got.filter((id) => sayValue(id, fixed.draft, lang) !== sayValue(id, draftRef.current, lang));
      if (!changed.length) {
        await say(s.whatWrong);
        reply = await getAnswer(null);
        if (!live.current) return;
        setHeard(reply);
        fixed = extractMany(reply, draftRef.current, () => true);
        changed = fixed.got.filter((id) => sayValue(id, fixed.draft, lang) !== sayValue(id, draftRef.current, lang));
      }
      if (!changed.length) break;
      update(fixed.draft);
      await say(`${s.changed} ${changed.map((id) => sayValue(id, draftRef.current, lang)).join(", ")}.`);
    }
    if (!live.current) return;
    await say(s.fix);
    endCall();
    setStage("review");
  }

  async function fetchInsight(d) {
    if (!d.city || !d.price) return null;
    const q = new URLSearchParams({ purpose: d.purpose || "sale", category: d.category || "residential", city: d.city, locality: d.locality || "", bhk: d.bhk || "" });
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 2500);
      const r = await fetch(`${API_BASE}/app/voice/price-insight?${q}`, { credentials: "include", headers: { "X-HQ-Client": "1" }, signal: ctrl.signal });
      clearTimeout(t);
      return r.ok ? (await r.json()).data : null;
    } catch {
      return null;
    }
  }

  // Cut the assistant short and answer straight away, like on a phone call.
  function interrupt() {
    if (mode === "speaking") stopSpeaking();
  }

  function changeSpeed(v) {
    setSpeed(v);
    setSpeechRate(v);
    localStorage.setItem("hq-voice-speed", String(v));
  }

  useEffect(() => {
    if (stage !== "call") return;
    const onKey = (e) => {
      if (e.code !== "Space" || e.target.closest?.("input, textarea, button")) return;
      e.preventDefault();
      interrupt();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ block: "nearest" });
  }, [chat]);

  async function startCall() {
    setError("");
    if (!speechSupported()) {
      setError("This browser cannot speak. Open the page in Chrome, Edge or Safari, or fill the form in your dashboard.");
      return;
    }
    trackEvent("voice_listing_start", { language: lang, detailed });
    draftRef.current = { ...draftRef.current, detailedMode: detailed };
    setDraft(draftRef.current);
    setChat([]);
    insightAsked.current = false;
    setStage("call");
    setSeconds(0);
    setMode("thinking");
    setStatus("Connecting…");
    live.current = true;
    if (canHear) {
      const mic = await startMic();
      if (!mic) {
        setError("Microphone access is blocked. Allow it in the browser, or type your answers below.");
        mutedRef.current = true;
        setMuted(true);
      }
    }
    await voicesReady();
    runCall();
  }

  function toggleMute() {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    if (next) {
      recRef.current?.stop();
    } else if (answerRef.current?.hear && mode !== "speaking") {
      answerRef.current.hear();
    }
  }

  function sendTyped(e) {
    e.preventDefault();
    const t = typed.trim();
    if (!t) return;
    setTyped("");
    if (answerRef.current) answerRef.current(t);
    else {
      // The assistant is still talking: stop it and use this answer next.
      queuedRef.current = t;
      stopSpeaking();
    }
  }

  function hangUp() {
    endCall();
    trackEvent("voice_listing_end", { seconds });
    setStage("review");
  }

  // ---------------------------------------------------------------- saving

  async function saveDraft() {
    setSaving(true);
    setError("");
    try {
      const d = draftRef.current;
      const body = toListingBody({ ...d, description: d.description ?? autoDescription(d) });
      const res = draftId
        ? await siteFetch(`/app/properties/${draftId}`, { method: "PUT", body })
        : await siteFetch("/app/properties", { method: "POST", body });
      setDraftId(res.data.id);
      trackEvent("voice_listing_draft_saved");
      setSaving(false);
      return res.data.id;
    } catch (err) {
      setSaving(false);
      if (err.status === 401) setAccount(null);
      const fields = Object.values(err.fields || {}).join(" ");
      setError(`${err.message}${fields ? ` ${fields}` : ""}`);
      return null;
    }
  }

  const steps = activeSteps(draft);
  const filled = steps.filter((st) => st.show(draft)).length;
  const current = stage === "call" ? nextStep(draft, done) : null;
  const missingRequired = steps.filter((st) => st.required && !st.show(draft));

  // ---------------------------------------------------------------- render

  if (account === undefined) {
    return <div className="flex min-h-[50vh] items-center justify-center text-muted"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  }

  return (
    <div ref={topRef} className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-16 sm:px-6">
      {error && (
        <div role="alert" className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>
      )}

      {stage === "intro" && (
        <Intro
          account={account}
          lang={lang}
          setLang={setLang}
          canHear={canHear}
          detailed={detailed}
          setDetailed={setDetailed}
          onStart={startCall}
          resume={resume}
          onResume={() => {
            draftRef.current = resume.draft;
            doneRef.current = new Set(resume.done || []);
            setDraft(resume.draft);
            setDone(new Set(resume.done || []));
            setDraftId(resume.draftId || null);
            setLang(resume.lang || "hi");
            setStage("review");
          }}
          onDiscard={() => {
            localStorage.removeItem(STORE);
            setResume(null);
          }}
        />
      )}

      {stage === "call" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-deep via-primary to-secondary p-6 text-white shadow-2xl shadow-primary/30 sm:p-8" aria-live="polite">
            <span className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <div className="relative flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1">
                <span className={`h-2 w-2 rounded-full ${mode === "listening" ? "animate-pulse bg-emerald-300" : "bg-white"}`} /> {status || "Connected"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono"><Clock className="h-3.5 w-3.5" /> {fmt(seconds)}</span>
            </div>

            <div className="relative mt-8 flex flex-col items-center text-center">
              <div className="relative">
                {mode === "speaking" && <span className="absolute inset-0 animate-ping rounded-full bg-white/25" />}
                <span className={`relative flex h-24 w-24 items-center justify-center rounded-full bg-white text-primary shadow-xl transition ${mode === "listening" ? "ring-8 ring-emerald-300/40" : "ring-8 ring-white/15"}`}>
                  <Bot className="h-11 w-11" />
                </span>
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-white/70">HomiqueGuide voice assistant · automated</p>
              <div className="mt-4 w-full"><Wave level={level} mode={mode} /></div>
              <p className="mt-4 min-h-[3.5rem] max-w-xl text-lg font-semibold leading-snug sm:text-xl">{aiText}</p>
              {mode === "speaking" && (
                <button type="button" onClick={interrupt} className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold ring-1 ring-white/30 transition hover:bg-white/25">
                  <Hand className="h-4 w-4" /> {lang === "hi" ? "रोककर बोलिए" : "Interrupt & speak"} <kbd className="hidden rounded bg-white/20 px-1.5 text-[10px] sm:inline">Space</kbd>
                </button>
              )}
              <p className="mt-3 min-h-[1.5rem] max-w-xl text-sm text-emerald-100">{heard ? `“${heard}”` : mode === "listening" ? "बोलिए… / Speak now…" : ""}</p>
            </div>

            <form onSubmit={sendTyped} className="relative mt-6 flex gap-2">
              <label className="sr-only" htmlFor="typed-answer">Type your answer</label>
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/60"><Keyboard className="h-4 w-4" /></span>
              <input
                id="typed-answer"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder={current ? `Or type: ${current.label.toLowerCase()}` : "Or type your answer"}
                className="h-12 w-full rounded-xl border border-white/20 bg-white/10 pl-9 pr-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
              />
              <button className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-4 text-primary hover:bg-white/90" aria-label="Send answer"><Send className="h-4 w-4" /></button>
            </form>

            <div className="relative mt-6 flex items-center justify-center gap-4">
              <button type="button" onClick={toggleMute} disabled={!canHear} className={`flex h-14 w-14 items-center justify-center rounded-full transition disabled:opacity-40 ${muted ? "bg-white text-primary" : "bg-white/15 text-white hover:bg-white/25"}`} aria-label={muted ? "Unmute microphone" : "Mute microphone"} aria-pressed={muted}>
                {muted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
              </button>
              <button type="button" onClick={hangUp} className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg shadow-rose-900/30 transition hover:bg-rose-600" aria-label="End call">
                <PhoneOff className="h-7 w-7" />
              </button>
            </div>
            <div className="relative mt-5 flex items-center justify-center gap-1 text-xs" role="group" aria-label="Voice speed">
              <Gauge className="mr-1 h-4 w-4 text-white/70" />
              {SPEEDS.map(([v, en, hi]) => (
                <button key={v} type="button" onClick={() => changeSpeed(v)} aria-pressed={speed === v} className={`rounded-full px-3 py-1 font-semibold transition ${speed === v ? "bg-white text-primary" : "bg-white/10 text-white hover:bg-white/20"}`}>
                  {lang === "hi" ? hi : en}
                </button>
              ))}
            </div>
            <p className="relative mt-4 text-center text-xs text-white/70">Say “back / वापस” to change the last answer, or “skip / आगे” for optional ones.</p>
          </section>

          <div className="space-y-4 lg:self-start">
            <Progress steps={steps} draft={draft} filled={filled} current={current} />
            {insight && <InsightCard info={insight} purpose={draft.purpose} />}
            <Transcript chat={chat} endRef={chatEnd} />
          </div>
        </div>
      )}

      {stage === "review" && (
        <Review
          steps={steps}
          draft={draft}
          onChange={(patch) => update(patch)}
          insight={insight}
          missing={missingRequired}
          saving={saving}
          signedIn={Boolean(account)}
          onTalk={() => {
            setStage("intro");
          }}
          onSave={async () => {
            const id = await saveDraft();
            if (id) setStage("photos");
          }}
        />
      )}

      {stage === "photos" && draftId && (
        <Photos
          id={draftId}
          lang={lang}
          onBack={() => setStage("review")}
          onDone={() => setStage("preview")}
          setError={setError}
        />
      )}

      {stage === "preview" && draftId && (
        <Preview
          id={draftId}
          onEdit={() => setStage("review")}
          onPhotos={() => setStage("photos")}
          setError={setError}
          onSubmitted={() => {
            localStorage.removeItem(STORE);
            trackEvent("voice_listing_submitted");
            setStage("done");
          }}
        />
      )}

      {stage === "done" && (
        <div className="mx-auto max-w-xl rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-sm">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Check className="h-8 w-8" /></span>
          <h2 className="mt-4 text-2xl font-extrabold text-heading">Listing submitted for review</h2>
          <p className="mt-2 text-body">Our team checks every listing before it goes live, usually within a day. You can track it in your dashboard.</p>
          <a href={`${DASHBOARD_URL}/properties`} className="btn-shine mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white">My listings <ExternalLink className="h-4 w-4" /></a>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- pieces

function Intro({ account, lang, setLang, canHear, detailed, setDetailed, onStart, resume, onResume, onDiscard }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
      <section className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
        <p className="inline-flex items-center gap-2 rounded-full bg-primary-light px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary"><Languages className="h-3.5 w-3.5" /> Choose a language</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {Object.entries(LANGS).map(([k, v]) => (
            <button key={k} type="button" onClick={() => setLang(k)} aria-pressed={lang === k} className={`rounded-2xl border-2 px-4 py-4 text-left font-bold transition ${lang === k ? "border-primary bg-primary-light text-primary" : "border-slate-200 text-heading hover:border-primary/40"}`}>
              {v.label}
              <span className="mt-1 block text-xs font-normal text-muted">{k === "hi" ? "Hindi, aur Hindi-English mix bhi chalega" : "Indian English"}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={async () => {
            await voicesReady();
            speak(lang === "hi" ? "नमस्ते! मैं होमिक गाइड की वॉइस असिस्टेंट हूँ. आपकी प्रॉपर्टी लिस्ट करने में मदद करूँगी." : "Hi! I am HomiqueGuide's voice assistant. I will help you list your property.", LANGS[lang].speak);
          }}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2 text-sm font-semibold text-primary ring-1 ring-slate-200 transition hover:bg-primary-light"
        >
          <Volume2 className="h-4 w-4" /> {lang === "hi" ? "आवाज़ सुनिए" : "Hear the voice"}
        </button>

        <p className="mt-6 text-xs font-bold uppercase tracking-wider text-muted">How detailed?</p>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {[[false, Zap, "Quick", "~3 min · the essentials"], [true, ListChecks, "Detailed", "~5 min · facing, age, balconies, maintenance, tenants"]].map(([v, Icon, t, d]) => (
            <button key={t} type="button" onClick={() => setDetailed(v)} aria-pressed={detailed === v} className={`flex items-start gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${detailed === v ? "border-primary bg-primary-light" : "border-slate-200 hover:border-primary/40"}`}>
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${detailed === v ? "text-primary" : "text-muted"}`} />
              <span><span className={`block font-bold ${detailed === v ? "text-primary" : "text-heading"}`}>{t}</span><span className="block text-xs text-muted">{d}</span></span>
            </button>
          ))}
        </div>

        <ol className="mt-6 grid gap-3 text-sm text-body sm:grid-cols-3">
          {[["1", "Talk", "Answer a few questions"], ["2", "Photos", "Upload from phone or computer"], ["3", "Review", "Check and submit"]].map(([n, t, d]) => (
            <li key={n} className="rounded-2xl bg-slate-50 p-4">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{n}</span>
              <p className="mt-2 font-bold text-heading">{t}</p>
              <p className="text-xs text-muted">{d}</p>
            </li>
          ))}
        </ol>

        {account ? (
          <button type="button" onClick={onStart} className="btn-shine mt-7 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-secondary px-6 py-4 text-lg font-extrabold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5">
            <Phone className="h-5 w-5" /> Start Voice Call
          </button>
        ) : (
          <a href={loginUrl()} className="btn-shine mt-7 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-primary px-6 py-4 text-lg font-extrabold text-white shadow-lg shadow-primary/30">
            Log in to start <ArrowRight className="h-5 w-5" />
          </a>
        )}
        {!canHear && <p className="mt-3 text-center text-xs text-muted">Voice input is not available in this browser. You can still type your answers during the call.</p>}

        {resume && account && (
          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm">
            <span className="flex-1 text-amber-800">You have an unfinished listing{resume.draft.city ? ` in ${resume.draft.city}` : ""}.</span>
            <button type="button" onClick={onResume} className="font-bold text-primary">Continue</button>
            <button type="button" onClick={onDiscard} className="text-muted hover:text-rose-600">Discard</button>
          </div>
        )}
      </section>

      <aside className="space-y-4">
        <div className="rounded-3xl border border-slate-100 bg-white p-5 text-sm text-body shadow-sm">
          <p className="flex items-center gap-2 font-bold text-heading"><ShieldCheck className="h-4 w-4 text-primary" /> Before you start</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>You are talking to an <strong>automated assistant</strong>, not a person.</li>
            <li>HomiqueGuide does not record or store your voice. Only the details you confirm are saved, as a draft in your account.</li>
            <li>Your browser turns speech into text. In Chrome this uses Google&apos;s speech service.</li>
            <li>Nothing goes live until you review it and submit, and our team approves it.</li>
          </ul>
        </div>
        <div className="rounded-3xl bg-gradient-to-br from-primary-light to-white p-5 text-sm text-body">
          <p className="flex items-center gap-2 font-bold text-heading"><Sparkles className="h-4 w-4 text-primary" /> Tips</p>
          <p className="mt-2">Speak in short answers: “2 BHK”, “45 लाख”, “Baner, Pune”. Use headphones in a noisy place.</p>
        </div>
      </aside>
    </div>
  );
}

function Progress({ steps, draft, filled, current }) {
  const pct = Math.round((filled / Math.max(1, steps.length)) * 100);
  return (
    <aside className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm lg:self-start">
      <div className="flex items-center justify-between text-sm">
        <p className="font-extrabold text-heading">Your listing</p>
        <span className="font-bold text-primary">{pct}%</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500" style={{ width: `${pct}%` }} /></div>
      <ul className="mt-4 space-y-2 text-sm">
        {steps.map((st) => {
          const v = st.show(draft);
          const now = current?.id === st.id;
          return (
            <li key={st.id} className={`flex items-center gap-2 rounded-xl px-2 py-1.5 transition ${now ? "bg-primary-light" : ""}`}>
              <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${v ? "bg-emerald-500 text-white" : now ? "bg-primary text-white" : "bg-slate-100"}`}>{v ? <Check className="h-3 w-3" /> : null}</span>
              <span className={`flex-1 ${now ? "font-bold text-primary" : "text-body"}`}>{st.label}</span>
              <span className="max-w-[45%] truncate text-right font-semibold text-heading">{v}</span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

// Every field can be corrected by typing; the same parser reads it ("45 lakh").
function Review({ steps, draft, onChange, missing, saving, signedIn, onTalk, onSave, insight }) {
  const [edit, setEdit] = useState({});
  const [bad, setBad] = useState({});
  const choices = {
    purpose: [["sale", "Sell"], ["rent", "Rent"]],
    category: [["residential", "Residential"], ["commercial", "Commercial"], ["land", "Plot / land"]],
    furnishing: [["full", "Fully furnished"], ["semi", "Semi-furnished"], ["unfurnished", "Unfurnished"]],
    possession: [["ready", "Ready to move"], ["under_construction", "Under construction"]],
    transactionType: [["new", "New booking"], ["resale", "Resale"]],
    ownership: [["freehold", "Freehold"], ["leasehold", "Leasehold"], ["cooperative", "Co-operative society"], ["poa", "Power of attorney"]],
  };
  const typeChoices = { residential: ["Apartment", "Independent House", "Villa", "Builder Floor", "Penthouse", "Studio", "Row House"], commercial: ["Office", "Shop", "Showroom", "Warehouse", "Co-working"], land: ["Residential Plot", "Commercial Plot", "Agricultural Land", "Industrial Plot"] };

  const apply = (st) => {
    const text = edit[st.id];
    if (text === undefined) return;
    const patch = text.trim() ? st.parse(text, draft) : null;
    if (!patch) return setBad((b) => ({ ...b, [st.id]: true }));
    setBad((b) => ({ ...b, [st.id]: false }));
    setEdit((e) => ({ ...e, [st.id]: undefined }));
    onChange(patch);
  };

  return (
    <section className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-heading">Check your details</h2>
          <p className="text-sm text-muted">Correct anything that is wrong. You can type “45 lakh”, “1200 sq ft” and so on.</p>
        </div>
        <button type="button" onClick={onTalk} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-heading hover:border-primary hover:text-primary"><RotateCcw className="h-4 w-4" /> Talk again</button>
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        {steps.map((st) => {
          const opts = st.id === "type" ? (typeChoices[draft.category] || []).map((t) => [t, t]) : choices[st.id];
          return (
            <div key={st.id} className={`rounded-2xl border p-4 ${st.required && !st.show(draft) ? "border-amber-300 bg-amber-50/50" : "border-slate-100"}`}>
              <dt className="text-xs font-bold uppercase tracking-wider text-muted">{st.label}{st.required ? " *" : ""}</dt>
              <dd className="mt-2">
                {opts ? (
                  <div className="flex flex-wrap gap-2">
                    {opts.map(([val, label]) => {
                      const key = st.id === "type" ? "type" : st.id;
                      const on = draft[key] === val;
                      return (
                        <button key={val} type="button" onClick={() => onChange({ [key]: val, ...(st.id === "category" && draft.category !== val ? { type: undefined } : {}) })} className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${on ? "bg-primary text-white" : "bg-slate-100 text-body hover:bg-primary-light hover:text-primary"}`}>{label}</button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      className={`h-11 w-full rounded-xl border px-3 text-sm text-heading focus:border-primary focus:outline-none ${bad[st.id] ? "border-rose-400" : "border-slate-200"}`}
                      value={edit[st.id] ?? st.show(draft) ?? ""}
                      onChange={(e) => setEdit((x) => ({ ...x, [st.id]: e.target.value }))}
                      onBlur={() => apply(st)}
                      onKeyDown={(e) => e.key === "Enter" && apply(st)}
                      placeholder={st.id === "price" ? "e.g. 45 lakh" : st.id === "area" ? "e.g. 1200 sq ft" : st.id === "amenities" ? "e.g. lift, parking, security" : ""}
                      aria-invalid={bad[st.id] || undefined}
                    />
                    <span className="flex items-center text-muted"><Pencil className="h-4 w-4" /></span>
                  </div>
                )}
                {bad[st.id] && <p className="mt-1 text-xs text-rose-600">Could not read this. Try a simpler value.</p>}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="vl-desc" className="flex items-center gap-2 text-sm font-bold text-heading"><Sparkles className="h-4 w-4 text-primary" /> Description</label>
          <button type="button" onClick={() => onChange({ description: autoDescription(draft) })} className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"><RotateCcw className="h-3.5 w-3.5" /> Write again from my answers</button>
        </div>
        <textarea
          id="vl-desc"
          rows={4}
          maxLength={5000}
          value={draft.description ?? autoDescription(draft)}
          onChange={(e) => onChange({ description: e.target.value })}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm leading-6 text-body focus:border-primary focus:outline-none"
        />
        <p className="mt-1 text-xs text-muted">Written only from your answers. Add what makes your property special: view, nearby school, metro, market.</p>
      </div>
      {insight && <div className="mt-4"><InsightCard info={insight} purpose={draft.purpose} /></div>}
      {missing.length > 0 && <p className="mt-5 text-sm font-semibold text-amber-700">Still needed: {missing.map((m) => m.label).join(", ")}</p>}
      <button
        type="button"
        disabled={missing.length > 0 || saving || !signedIn}
        onClick={onSave}
        className="btn-shine mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-primary px-6 py-4 font-extrabold text-white shadow-lg shadow-primary/25 transition disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />} Save draft and add photos
      </button>
      {!signedIn && <a href={loginUrl()} className="ml-3 text-sm font-bold text-primary">Log in to save</a>}
    </section>
  );
}

// Downscale big photos in the browser before upload (faster, cheaper).
function shrink(file) {
  return new Promise((resolve) => {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 1.5 * 1024 * 1024) return resolve(file);
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, 2200 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob((b) => resolve(b ? new File([b], file.name.replace(/\.\w+$/, ".jpg"), { type: "image/jpeg" }) : file), "image/jpeg", 0.88);
    };
    img.onerror = () => resolve(file);
    img.src = url;
  });
}

function uploadOne(file, id, onProgress) {
  return new Promise((resolve, reject) => {
    const fd = new FormData();
    fd.append("file", file);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_BASE}/app/uploads?use=listing&property=${encodeURIComponent(id)}`);
    xhr.withCredentials = true;
    xhr.setRequestHeader("X-HQ-Client", "1");
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => {
      let body = null;
      try {
        body = JSON.parse(xhr.responseText);
      } catch {
        /* ignore */
      }
      if (xhr.status >= 200 && xhr.status < 300 && body?.data?.url) resolve(body.data.url);
      else reject(new Error(body?.error || "Upload failed."));
    };
    xhr.onerror = () => reject(new Error("Upload failed. Check your connection."));
    xhr.send(fd);
  });
}

function Photos({ id, onBack, onDone, setError }) {
  const [items, setItems] = useState([]);
  const [saving, setSaving] = useState(false);
  const [drag, setDrag] = useState(false);

  useEffect(() => {
    siteFetch(`/app/properties/${id}`)
      .then((r) => {
        const imgs = (r.data.images || []);
        setItems(imgs.map((m, i) => ({ key: `s${i}`, url: m.url, preview: assetUrl(m.url), room: m.caption || "", status: "done", progress: 100 })));
      })
      .catch(() => {});
  }, [id]);

  const add = async (files) => {
    const list = [...files].filter((f) => f.type.startsWith("image/")).slice(0, MAX_PHOTOS - items.length);
    if (!list.length) return;
    const fresh = list.map((f, i) => ({ key: `${Date.now()}-${i}`, file: f, preview: URL.createObjectURL(f), room: "", status: "uploading", progress: 0 }));
    setItems((x) => [...x, ...fresh]);
    for (const it of fresh) {
      try {
        const url = await uploadOne(await shrink(it.file), id, (p) => setItems((x) => x.map((y) => (y.key === it.key ? { ...y, progress: p } : y))));
        setItems((x) => x.map((y) => (y.key === it.key ? { ...y, url, status: "done", progress: 100 } : y)));
      } catch (err) {
        setItems((x) => x.map((y) => (y.key === it.key ? { ...y, status: "error", error: err.message } : y)));
      }
    }
  };

  const move = (i, d) =>
    setItems((x) => {
      const a = [...x];
      [a[i], a[i + d]] = [a[i + d], a[i]];
      return a;
    });

  const save = async () => {
    setSaving(true);
    setError("");
    try {
      const media = items.filter((i) => i.status === "done").map((i) => ({ kind: "image", url: i.url, caption: i.room }));
      await siteFetch(`/app/properties/${id}/media`, { method: "PUT", body: { items: media } });
      onDone();
    } catch (err) {
      setError(err.message);
    }
    setSaving(false);
  };

  const uploading = items.some((i) => i.status === "uploading");
  const ready = items.filter((i) => i.status === "done").length;

  return (
    <section className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-extrabold text-heading">Add photos</h2>
      <p className="text-sm text-muted">Living room, bedrooms, kitchen, bathroom, balcony and the outside. The first photo is the cover. Up to {MAX_PHOTOS} photos.</p>

      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          add(e.dataTransfer.files);
        }}
        className={`mt-5 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-10 text-center transition ${drag ? "border-primary bg-primary-light" : "border-slate-200 hover:border-primary/50"}`}
      >
        <Upload className="h-8 w-8 text-primary" />
        <span className="font-bold text-heading">Tap to choose photos, or drag them here</span>
        <span className="text-xs text-muted">JPG, PNG or WebP, up to 15 MB each</span>
        <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => add(e.target.files)} />
      </label>

      {items.length > 0 && (
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.key} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="relative aspect-[4/3] bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.preview} alt={it.room || `Photo ${i + 1}`} className="h-full w-full object-cover" />
                {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-white">Cover</span>}
                {it.status === "uploading" && (
                  <div className="absolute inset-x-0 bottom-0 h-1.5 bg-black/20"><div className="h-full bg-primary transition-all" style={{ width: `${it.progress}%` }} /></div>
                )}
                {it.status === "error" && <span className="absolute inset-0 flex items-center justify-center bg-rose-600/80 p-3 text-center text-xs font-semibold text-white">{it.error}</span>}
              </div>
              <div className="space-y-2 p-3">
                <select value={it.room} onChange={(e) => setItems((x) => x.map((y) => (y.key === it.key ? { ...y, room: e.target.value } : y)))} className="h-9 w-full rounded-lg border border-slate-200 px-2 text-sm" aria-label={`Room shown in photo ${i + 1}`}>
                  <option value="">What does this photo show?</option>
                  {ROOMS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className="rounded-lg p-1.5 text-muted hover:bg-slate-100 disabled:opacity-30" aria-label="Move earlier"><ArrowLeft className="h-4 w-4" /></button>
                    <button type="button" disabled={i === items.length - 1} onClick={() => move(i, 1)} className="rounded-lg p-1.5 text-muted hover:bg-slate-100 disabled:opacity-30" aria-label="Move later"><ArrowRight className="h-4 w-4" /></button>
                  </div>
                  <button type="button" onClick={() => setItems((x) => x.filter((y) => y.key !== it.key))} className="rounded-lg p-1.5 text-muted hover:bg-rose-50 hover:text-rose-600" aria-label="Remove photo"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-heading hover:border-primary"><ArrowLeft className="h-4 w-4" /> Details</button>
        <button type="button" disabled={!ready || uploading || saving} onClick={save} className="btn-shine inline-flex items-center gap-2 overflow-hidden rounded-xl bg-primary px-6 py-3 text-sm font-extrabold text-white disabled:opacity-50">
          {saving || uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />} {uploading ? "Uploading…" : "Preview listing"}
        </button>
      </div>
    </section>
  );
}

function Preview({ id, onEdit, onPhotos, onSubmitted, setError }) {
  const [p, setP] = useState(null);
  const [busy, setBusy] = useState(false);
  const [missing, setMissing] = useState([]);
  const [agree, setAgree] = useState(false);

  useEffect(() => {
    siteFetch(`/app/properties/${id}`).then((r) => setP(r.data)).catch((e) => setError(e.message));
  }, [id, setError]);

  // One request: on 400 the API lists exactly what is missing.
  const submit = async () => {
    setBusy(true);
    setError("");
    setMissing([]);
    try {
      const r = await fetch(`${API_BASE}/app/properties/${id}/submit`, { method: "POST", credentials: "include", headers: { "X-HQ-Client": "1" } });
      const b = await r.json().catch(() => null);
      if (r.ok) onSubmitted();
      else {
        setError(b?.error || "Could not submit. Please try again.");
        setMissing(b?.missing || []);
      }
    } catch {
      setError("Could not reach HomiqueGuide. Check your internet connection and try again.");
    }
    setBusy(false);
  };

  if (!p) return <div className="flex min-h-[30vh] items-center justify-center text-muted"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  const imgs = p.images || [];
  const facts = [
    p.bhk ? `${p.bhk} BHK` : null,
    p.type,
    p.carpetArea ? `${p.carpetArea} ${p.areaUnit || "sq ft"} carpet` : p.plotArea ? `${p.plotArea} ${p.areaUnit || "sq ft"} plot` : null,
    p.bathrooms != null ? `${p.bathrooms} bath` : null,
    p.furnishing ? { full: "Fully furnished", semi: "Semi-furnished", unfurnished: "Unfurnished" }[p.furnishing] : null,
    p.floorNo != null && p.totalFloors ? `Floor ${p.floorNo === 0 ? "G" : p.floorNo} of ${p.totalFloors}` : null,
    p.possession ? { ready: "Ready to move", under_construction: "Under construction" }[p.possession] : null,
    p.purpose === "sale" && p.transactionType ? (p.transactionType === "new" ? "New booking" : "Resale") : null,
    p.possession === "under_construction" && p.possessionDate ? `Possession ${new Date(`${p.possessionDate}-01T00:00:00`).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}` : null,
    p.coveredParking || p.openParking ? `Parking: ${[p.coveredParking ? `${p.coveredParking} covered` : "", p.openParking ? `${p.openParking} open` : ""].filter(Boolean).join(", ")}` : null,
    p.ownership && p.purpose === "sale" ? { freehold: "Freehold", leasehold: "Leasehold", cooperative: "Co-operative society", poa: "Power of attorney" }[p.ownership] : null,
    ...(p.otherRooms || []),
    p.facing ? `${p.facing.replace(/(^|-)\w/g, (c) => c.toUpperCase())} facing` : null,
    p.propertyAge ? (p.propertyAge === "new" ? "New" : `${p.propertyAge} yrs old`) : null,
    p.balconies ? `${p.balconies} balcon${p.balconies > 1 ? "ies" : "y"}` : null,
    p.maintenance ? `Maintenance ${inr(p.maintenance)}/mo` : null,
    p.priceNegotiable && p.purpose !== "rent" ? "Negotiable" : null,
    p.preferredTenants ? `For ${{ any: "anyone", family: "families", bachelors: "bachelors", company: "company lease" }[p.preferredTenants]}` : null,
  ].filter(Boolean);

  return (
    <section className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm">
      <div className="grid grid-cols-1 gap-1 bg-slate-100 sm:grid-cols-[2fr_1fr]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {imgs[0] && <img src={assetUrl(imgs[0].url)} alt={imgs[0].caption || p.title} className="aspect-video h-full w-full object-cover" />}
        <div className="hidden grid-rows-2 gap-1 sm:grid">
          {imgs.slice(1, 3).map((m) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={m.url} src={assetUrl(m.url)} alt={m.caption || p.title} className="h-full w-full object-cover" />
          ))}
        </div>
      </div>
      <div className="p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-primary">Preview · {p.purpose === "rent" ? "For rent" : "For sale"}</p>
        <h2 className="mt-2 text-2xl font-extrabold text-heading sm:text-3xl">{p.title}</h2>
        <p className="mt-1 text-body">{[p.locality, p.city].filter(Boolean).join(", ")}</p>
        <p className="mt-4 text-3xl font-extrabold text-primary">{p.price ? inr(p.price) : "Price on request"}{p.purpose === "rent" && <span className="text-base font-medium text-muted"> / month</span>}</p>
        {p.purpose === "rent" && p.deposit != null && <p className="text-sm text-muted">Deposit {inr(p.deposit)}</p>}
        <ul className="mt-5 flex flex-wrap gap-2">
          {facts.map((f) => <li key={f} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-heading">{f}</li>)}
        </ul>
        {p.amenities?.length > 0 && <p className="mt-4 text-sm text-body"><strong className="text-heading">Amenities:</strong> {p.amenities.join(", ")}</p>}
        {p.description && <p className="mt-4 whitespace-pre-line text-sm leading-7 text-body">{p.description}</p>}
        <p className="mt-2 text-xs text-muted">{imgs.length} photo{imgs.length === 1 ? "" : "s"}</p>
        <Quality p={p} photos={imgs.length} onPhotos={onPhotos} onEdit={onEdit} />

        {missing.length > 0 && (
          <ul className="mt-4 list-disc rounded-2xl bg-amber-50 py-3 pl-8 pr-4 text-sm text-amber-800">
            {missing.map((m) => <li key={m}>{m}</li>)}
          </ul>
        )}

        <label className="mt-6 flex items-start gap-3 text-sm text-body">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-4 w-4 accent-primary" />
          I confirm these details are correct and I may list this property.
        </label>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" disabled={!agree || busy} onClick={submit} className="btn-shine inline-flex items-center gap-2 overflow-hidden rounded-xl bg-primary px-6 py-3 text-sm font-extrabold text-white disabled:opacity-50">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />} Submit for review
          </button>
          <button type="button" onClick={onEdit} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-heading hover:border-primary"><Pencil className="h-4 w-4" /> Edit details</button>
          <button type="button" onClick={onPhotos} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-heading hover:border-primary"><ImagePlus className="h-4 w-4" /> Photos</button>
          <a href={`${DASHBOARD_URL}/properties/${id}`} className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-primary hover:underline">Full editor <ExternalLink className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}

// Real asking prices of similar live listings (never shown with fewer than 3).
function InsightCard({ info, purpose }) {
  return (
    <div className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-5 text-sm">
      <p className="flex items-center gap-2 font-bold text-emerald-800"><TrendingUp className="h-4 w-4" /> Prices nearby</p>
      <p className="mt-2 text-emerald-900">
        Similar live listings in <strong>{info.place}</strong> ask about <strong>{inr(info.low)} – {inr(info.high)}</strong>{purpose === "rent" ? " a month" : ""}.
      </p>
      {info.perSqft && <p className="mt-1 text-emerald-900">Typical: {inr(info.perSqft)} per sq ft.</p>}
      <p className="mt-2 text-xs text-emerald-700">Based on {info.count} live listings on HomiqueGuide. Asking prices, not sale prices; for guidance only.</p>
    </div>
  );
}

function Transcript({ chat, endRef }) {
  if (!chat.length) return null;
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
      <p className="flex items-center gap-2 text-sm font-extrabold text-heading"><MessageSquare className="h-4 w-4 text-primary" /> Conversation</p>
      <ul className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1 text-sm" aria-label="Conversation so far">
        {chat.map((m, i) => (
          <li key={i} className={`flex ${m.who === "me" ? "justify-end" : ""}`}>
            <span className={`max-w-[85%] rounded-2xl px-3 py-2 leading-snug ${m.who === "me" ? "rounded-br-sm bg-primary text-white" : "rounded-bl-sm bg-slate-100 text-heading"}`}>{m.text}</span>
          </li>
        ))}
        <li ref={endRef} />
      </ul>
    </div>
  );
}

// How complete the listing is, and what would make it better.
function Quality({ p, photos, onPhotos, onEdit }) {
  const { score, tips } = qualityScore(
    { ...p, amenities: p.amenities || [], description: p.description || "" },
    photos
  );
  const tone = score >= 80 ? ["text-emerald-600", "from-emerald-400 to-emerald-600", "Excellent"] : score >= 55 ? ["text-amber-600", "from-amber-300 to-amber-500", "Good"] : ["text-rose-600", "from-rose-300 to-rose-500", "Needs work"];
  return (
    <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-4">
      <div className="flex items-center justify-between text-sm">
        <p className="font-bold text-heading">Listing quality</p>
        <p className={`font-extrabold ${tone[0]}`}>{score}/100 · {tone[2]}</p>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white"><div className={`h-full rounded-full bg-gradient-to-r ${tone[1]} transition-all duration-700`} style={{ width: `${score}%` }} /></div>
      {tips.length > 0 && (
        <ul className="mt-3 space-y-1 text-xs text-body">
          {tips.slice(0, 4).map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <button type="button" onClick={/photo/i.test(t) ? onPhotos : onEdit} className="text-left hover:text-primary hover:underline">{t}</button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-2 text-[11px] text-muted">More photos and full details help buyers and tenants decide.</p>
    </div>
  );
}
