// Safe shades from one brand colour, so any colour a builder picks stays readable.
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const hex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const light = (c) => { const [r, g, b] = c.map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const WHITE = [255, 255, 255];
const INK = [17, 24, 39];

export function brandVars(value) {
  const c = rgb(/^#[0-9A-Fa-f]{6}$/.test(value || "") ? value : "#1F2937");
  // Text drawn on the brand colour: white if it reads well, else dark.
  const ink = contrast(c, WHITE) >= 4.5 ? WHITE : INK;
  let brand = c;
  while (contrast(brand, ink) < 4.5) brand = mix(brand, WHITE, 0.1); // mid tones: lift until dark text reads
  let strong = c;
  while (contrast(strong, WHITE) < 5.4) strong = mix(strong, [0, 0, 0], 0.1); // for text on white and on the soft tint
  return { "--b": hex(brand), "--b-ink": hex(ink), "--b-strong": hex(strong), "--b-soft": hex(mix(c, WHITE, 0.93)), "--b-line": hex(mix(c, WHITE, 0.75)) };
}
