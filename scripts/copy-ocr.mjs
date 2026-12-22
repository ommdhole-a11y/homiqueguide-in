// Puts the document reader (Tesseract, its languages and pdf.js) in public/ocr,
// so papers are read on the visitor's device and nothing loads from another site.
// Runs before every build.
import fs from "fs";
import path from "path";

const nm = "node_modules";
const out = "public/ocr";
fs.mkdirSync(out, { recursive: true });
const copy = (from, to) => fs.copyFileSync(path.join(nm, from), path.join(out, to));
copy("tesseract.js/dist/worker.min.js", "worker.min.js");
for (const f of fs.readdirSync(path.join(nm, "tesseract.js-core"))) if (/^tesseract-core.*lstm.*\.js$/.test(f)) copy(`tesseract.js-core/${f}`, f);
for (const l of ["eng", "hin", "mar"]) copy(`@tesseract.js-data/${l}/4.0.0_best_int/${l}.traineddata.gz`, `${l}.traineddata.gz`);
copy("pdfjs-dist/build/pdf.min.mjs", "pdf.min.mjs");
copy("pdfjs-dist/build/pdf.worker.min.mjs", "pdf.worker.min.mjs");
console.log("OCR files ready in public/ocr");
