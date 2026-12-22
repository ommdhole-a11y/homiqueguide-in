"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, FileSearch, Info, Loader2, Lock, Upload } from "lucide-react";
import { siteFetch } from "@/lib/account";
import { checkDocument, maskText } from "@/lib/docRules";

const MAX_PAGES = 8;
const MAX_MB = 20;

// PDF pages with real text are read directly; scans become pictures for OCR.
async function pages(file, tick) {
  if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) return { text: "", images: [file] };
  const pdf = await import(/* webpackIgnore: true */ "/ocr/pdf.min.mjs");
  pdf.GlobalWorkerOptions.workerSrc = "/ocr/pdf.worker.min.mjs";
  const doc = await pdf.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise;
  let text = "";
  const images = [];
  for (let i = 1; i <= Math.min(doc.numPages, MAX_PAGES); i++) {
    tick(`Opening page ${i}`);
    const page = await doc.getPage(i);
    const t = (await page.getTextContent()).items.map((x) => x.str).join(" ");
    if (t.replace(/\s/g, "").length > 80) {
      text += `${t}\n`;
      continue;
    }
    const base = page.getViewport({ scale: 1 });
    const v = page.getViewport({ scale: Math.min(2.5, 2200 / Math.max(base.width, base.height)) });
    const c = document.createElement("canvas");
    c.width = v.width;
    c.height = v.height;
    await page.render({ canvasContext: c.getContext("2d"), viewport: v }).promise;
    images.push(c);
  }
  const skipped = Math.max(0, doc.numPages - MAX_PAGES);
  await doc.destroy();
  return { text, images, skipped };
}

export default function DocumentCheck() {
  const [file, setFile] = useState(null);
  const [seller, setSeller] = useState("");
  const [area, setArea] = useState("");
  const [status, setStatus] = useState("");
  const [err, setErr] = useState("");
  const [out, setOut] = useState(null);
  const [avail, setAvail] = useState({ local: false, cloud: false });
  const [agree, setAgree] = useState(false);
  const [ai, setAi] = useState(null);
  const [asking, setAsking] = useState(false);
  const worker = useRef(null);
  useEffect(() => {
    siteFetch("/public/india/document-check").then((r) => setAvail(r.data)).catch(() => {});
    return () => worker.current?.terminate();
  }, []);

  const read = async () => {
    setErr("");
    setOut(null);
    setAi(null);
    if (file.size > MAX_MB * 1024 * 1024) return setErr(`Choose a file smaller than ${MAX_MB} MB.`);
    try {
      setStatus("Opening the file");
      const { text, images, skipped } = await pages(file, setStatus);
      let all = text;
      if (images.length) {
        setStatus("Getting the reader ready");
        const { createWorker } = await import("tesseract.js");
        let n = 0;
        const w = await createWorker(["eng", "hin", "mar"], 1, {
          workerPath: "/ocr/worker.min.js", corePath: "/ocr", langPath: "/ocr",
          logger: (m) => m.status === "recognizing text" && setStatus(`Reading page ${n} of ${images.length}: ${Math.round(m.progress * 100)}%`),
        });
        worker.current = w;
        for (const img of images) {
          n++;
          all += `${(await w.recognize(img)).data.text}\n`;
        }
        await w.terminate();
        worker.current = null;
      }
      if (all.replace(/\s/g, "").length < 40) throw new Error("We could not read enough text. Try a clearer, straight photo in good light.");
      setOut({ ...checkDocument(all, { seller, area }), masked: maskText(all), skipped });
    } catch (e) {
      setErr(e?.message || "This file could not be read. Try a JPG, PNG or PDF.");
    } finally {
      setStatus("");
    }
    return undefined;
  };
  const ask = async () => {
    setAsking(true);
    setErr("");
    try {
      setAi((await siteFetch("/public/india/document-check", { method: "POST", body: { text: out.masked.slice(0, 12000), consent: true, cloud: !avail.local } })).data);
    } catch (e) {
      setErr(e.message);
    } finally {
      setAsking(false);
    }
  };
  const inp = "mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-primary";
  return (
    <div id="check" className="scroll-mt-28 rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_2px_24px_rgba(15,23,42,0.07)] sm:p-8">
      <p className="flex items-start gap-2 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800"><Lock className="mt-0.5 h-4 w-4 shrink-0" /> The file is read on your own device. We do not upload or save it.</p>
      <label className="mt-5 flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-primary/30 bg-primary-light/40 px-4 py-8 text-center transition hover:border-primary"><Upload className="h-7 w-7 text-primary" /><span className="break-all font-bold text-heading">{file ? file.name : "Choose a photo or PDF"}</span><span className="text-xs text-muted">7/12, sale deed, Index II, tax bill or rent agreement. First {MAX_PAGES} pages.</span><input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" className="sr-only" onChange={(e) => { setFile(e.target.files[0] || null); setOut(null); setAi(null); setErr(""); }} /></label>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-heading">Seller&apos;s name on the paper (optional)<input className={inp} value={seller} onChange={(e) => setSeller(e.target.value)} placeholder="In the same script as the paper" /></label>
        <label className="text-sm font-semibold text-heading">Area told to you (optional)<input className={inp} type="number" min="0" value={area} onChange={(e) => setArea(e.target.value)} placeholder="950" /></label>
      </div>
      <button type="button" onClick={read} disabled={!file || Boolean(status)} className="btn-shine mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-hover disabled:opacity-50">{status ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileSearch className="h-4 w-4" />} Check this paper</button>
      {status && <p role="status" className="mt-3 text-sm text-muted">{status}. A scanned page can take up to a minute.</p>}
      {err && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      {out && (
        <div className="mt-8 border-t border-slate-100 pt-6">
          <h2 className="text-xl font-extrabold text-heading">{out.flags.length ? `${out.flags.length} ${out.flags.length === 1 ? "thing" : "things"} to ask about` : "No warning words found"}</h2>
          <p className="mt-1 text-sm text-muted">{out.type ? `This looks like: ${out.type}.` : "We could not tell which paper this is."} {out.skipped ? `${out.skipped} more pages were not read.` : ""}</p>
          {!out.flags.length && <p className="mt-3 rounded-2xl bg-slate-50 p-4 text-sm text-body">This does not mean the paper is safe. A scan can miss words, and a fake paper can look normal. Get it checked by a lawyer.</p>}
          <ul className="mt-4 space-y-3">{out.flags.map((f) => <li key={f.title} className={`rounded-2xl p-4 text-sm ring-1 ${f.level === "high" ? "bg-red-50 text-red-900 ring-red-100" : "bg-amber-50 text-amber-900 ring-amber-100"}`}><p className="flex items-center gap-2 font-bold">{f.level === "high" ? <AlertTriangle className="h-4 w-4" /> : <Info className="h-4 w-4" />} {f.title}</p><p className="mt-1">{f.advice}</p>{f.quote && <p className="mt-2 rounded-lg bg-white/70 px-3 py-2 text-xs">Found: “{f.quote}”</p>}</li>)}</ul>
          <details className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm"><summary className="cursor-pointer font-semibold text-heading">See the text we read</summary><pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap font-sans text-xs text-body">{out.masked}</pre></details>
          {(avail.local || avail.cloud) && !ai && (
            <div className="mt-5 rounded-2xl border border-primary/15 bg-primary-light/40 p-4 text-sm">
              <p className="font-bold text-heading">Want a simple Hinglish summary?</p>
              <label className="mt-2 flex items-start gap-2"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 accent-[#6633EC]" /> {avail.local ? "I agree to send the text above to HomiqueGuide's own AI server. It is not saved." : "I agree to send the text above to an outside AI company. Phone, Aadhaar, PAN and long numbers are hidden, but names and addresses are not. The company may use it to improve its products."}</label>
              <button type="button" disabled={!agree || asking} onClick={ask} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 font-bold text-white disabled:opacity-50">{asking && <Loader2 className="h-4 w-4 animate-spin" />} Get summary</button>
            </div>
          )}
          {ai && <div role="status" className="mt-5 rounded-2xl bg-primary-light/50 p-4 text-sm"><p className="whitespace-pre-line text-heading">{ai.text}</p><p className="mt-3 text-xs text-muted">{ai.disclaimer} Read by {ai.where}.</p></div>}
          <p className="mt-5 text-xs text-muted">This is an automatic first look, not legal advice. Final check a property lawyer se karwaiye.</p>
        </div>
      )}
    </div>
  );
}
