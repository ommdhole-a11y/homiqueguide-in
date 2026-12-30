"use client";

import { useState } from "react";

const SIGNS = { sell: ["I want to sell", "FOR SALE", "2 BHK flat", "₹85 lakh"], rent: ["I want to rent out", "TO LET", "2 BHK flat", "₹22,000 a month"] };

// The board every Indian gate has. Choosing sell or rent hangs the other one.
export default function OwnerSign() {
  const [k, setK] = useState("sell");
  const [, big, what, price] = SIGNS[k];
  return (
    <div className="lh-owner">
      <img src="/advertise/couple-900.webp" srcSet="/advertise/couple-520.webp 520w, /advertise/couple-900.webp 900w" sizes="(max-width: 1023px) 92vw, 560px" width="900" height="675" alt="A couple in front of their house" fetchPriority="high" />
      <div key={k} className="lh-sign" role="status"><span aria-hidden="true" /><span aria-hidden="true" /><p><b>{big}</b><em>{what}</em><strong>{price}</strong><small>Example</small></p></div>
      <div role="group" aria-label="Your plan" className="lh-switch">{Object.keys(SIGNS).map((x) => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)}>{SIGNS[x][0]}</button>)}</div>
    </div>
  );
}
