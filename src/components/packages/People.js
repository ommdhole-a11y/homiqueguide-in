// Our own character drawings for the advertise page. Plain SVG, so they stay
// sharp and add no image download. They are decoration: the text beside them
// says the same thing.
const INK = "#2B2320";

const HAIR = {
  short: { front: "M63 88C55 46 80 31 104 33c30 1 42 24 34 55-3-13-8-22-16-26-14 6-34 5-46 1-7 6-11 14-13 25Z" },
  parted: { front: "M63 86C58 48 82 31 106 33c28 2 38 24 32 53-3-12-9-20-19-25-18 0-30-2-38-8-8 8-15 19-18 33Z" },
  long: { back: "M57 92C50 42 80 27 101 27c27 0 50 17 45 66 1 29 10 42 3 66-14 8-84 8-98 0-7-24 5-39 6-67Z", front: "M65 88c-2-32 17-46 37-46s35 14 34 46c-10-8-20-19-26-31-9 15-25 25-45 31Z" },
  bun: { back: "M100 8c12 0 20 8 20 18s-8 17-20 17-20-7-20-17 8-18 20-18ZM60 92c-6-42 18-60 40-60s46 18 40 60Z", front: "M65 86c-1-30 16-44 35-44s36 14 35 44c-6-14-18-24-35-25-17 1-29 11-35 25Z" },
};

function Face({ skin, shade, beard }) {
  return (
    <>
      <circle cx="65" cy="92" r="7.5" fill={shade} /><circle cx="135" cy="92" r="7.5" fill={shade} />
      <path d="M66 82c0-26 14-40 34-40s34 14 34 40c0 28-14 46-34 46S66 110 66 82Z" fill={skin} />
      {beard && <path d="M67 92c3 10 8 13 15 11 8-4 28-4 36 0 7 2 12-1 15-11 0 24-14 40-33 40S67 116 67 92Z" fill={INK} opacity=".88" />}
      <ellipse cx="87" cy="87" rx="3" ry="3.8" fill={INK} /><ellipse cx="113" cy="87" rx="3" ry="3.8" fill={INK} />
      <path d="M80 78q7-5 13-1M107 77q7-4 13 1" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M100 90q-4 8 1 9" fill="none" stroke={shade} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M89 107q11 3 22 0-3 10-11 10t-11-10Z" fill="#fff" stroke={beard ? "#fff" : "#9A3F35"} strokeWidth="1.6" strokeLinejoin="round" />
    </>
  );
}
const Torso = ({ fill }) => <path d="M22 232c0-52 20-78 60-86h36c40 8 60 34 60 86Z" fill={fill} />;
// A raised arm on the right, with whatever it holds.
const Arm = ({ sleeve, skin, children }) => <>{children}<path d="M160 216c16-10 20-26 16-44" fill="none" stroke={sleeve} strokeWidth="25" strokeLinecap="round" /><circle cx="174" cy="154" r="12" fill={skin} /></>;

const WHO = {
  // A home owner with the key to her flat.
  owner: { skin: "#D99B73", shade: "#BF7F5A", hair: "long", hairColor: "#33231D", clothes: (c) => <>
    <Torso fill="#D9694A" /><path d="M84 146q16 24 32 0l6 2q-6 40-22 44-16-4-22-44Z" fill="#F4C27A" /><path d="M86 146q14 18 28 0l-2 14q-12 12-24 0Z" fill={c.shade} />
    <Arm sleeve="#D9694A" skin={c.skin}><g stroke="#C98A1B" fill="none" strokeWidth="6" strokeLinecap="round"><circle cx="176" cy="104" r="12" /><path d="M176 117v32M176 134h10M176 144h8" /></g></Arm></> },
  // A broker on the move, phone in hand.
  agent: { skin: "#C98A62", shade: "#AC6F4A", hair: "parted", hairColor: "#1F1816", beard: true, clothes: (c) => <>
    <Torso fill="#2F6F62" /><path d="M80 146h40l-8 86H88Z" fill="#fff" /><path d="m94 154 6-5 6 5-3 10 5 38-8 12-8-12 5-38Z" fill="#E0A23B" /><path d="M80 146 66 160l24 48 10-40ZM120 146l14 14-24 48-10-40Z" fill="#275D52" />
    <Arm sleeve="#2F6F62" skin={c.skin}><rect x="160" y="106" width="30" height="52" rx="6" fill="#2B2320" /><rect x="164" y="112" width="22" height="38" rx="2" fill="#E9F4EF" /><path d="m169 132 6-6 6 6v9h-12Z" fill="#D9694A" /></Arm></> },
  // A builder with a helmet, vest and rolled plans.
  developer: { skin: "#B87850", shade: "#9A5F3B", hair: "short", hairColor: "#1F1816", clothes: (c) => <>
    <Torso fill="#4B5D67" /><path d="M66 151c-12 4-18 10-24 22l2 59h34l6-86ZM134 151c5 2 9 4 12 7v74h-24l-6-86Z" fill="#EE8A2E" /><path d="M43 200h36M121 200h25" stroke="#FBE7A6" strokeWidth="9" /><path d="M84 146q16 20 32 0l-4 16q-12 8-24 0Z" fill={c.shade} />
    <Arm sleeve="#4B5D67" skin={c.skin}><g transform="rotate(16 176 140)"><rect x="166" y="86" width="20" height="96" rx="9" fill="#F7F1E4" stroke="#D8CBB2" strokeWidth="2" /><ellipse cx="176" cy="93" rx="10" ry="6" fill="#D8CBB2" /></g></Arm></>,
    top: <><path d="M58 66c0-30 18-46 42-46s42 16 42 46Z" fill="#F6BC31" /><path d="M92 20h16l3 40H89Z" fill="#E3A51D" /><rect x="50" y="60" width="100" height="11" rx="5.5" fill="#E3A51D" /></> },
  // A partner with a tablet of referrals.
  partner: { skin: "#E3AD86", shade: "#C98F69", hair: "bun", hairColor: "#4A2C20", clothes: (c) => <>
    <Torso fill="#7A4B3A" /><path d="M82 146h36l-10 86H92Z" fill="#FBF3E6" /><path d="M86 146q14 16 28 0l-14 22Z" fill={c.shade} /><path d="M82 146 64 162l28 52 8-38ZM118 146l18 16-28 52-8-38Z" fill="#68402F" />
    <Arm sleeve="#7A4B3A" skin={c.skin}><rect x="148" y="98" width="48" height="60" rx="6" fill="#2B2320" /><rect x="153" y="104" width="38" height="48" rx="2" fill="#FDF7EA" /><circle cx="163" cy="117" r="4" fill="#2F6F62" /><circle cx="163" cy="130" r="4" fill="#D9694A" /><circle cx="163" cy="143" r="4" fill="#E0A23B" /><path d="M171 117h15M171 130h11M171 143h13" stroke="#BFB29A" strokeWidth="3" strokeLinecap="round" /></Arm></> },
  // Our own team, on a call.
  support: { skin: "#CF9069", shade: "#B3744F", hair: "short", hairColor: "#241A17", clothes: (c) => <>
    <Torso fill="#E0A23B" /><path d="M82 146q18 26 36 0l-4 18q-14 10-28 0Z" fill={c.shade} /><path d="M78 148q22 34 44 0" fill="none" stroke="#C4861F" strokeWidth="5" /></>,
    top: <><path d="M62 88c-3-36 14-54 38-54s41 18 38 54" fill="none" stroke="#3B4A50" strokeWidth="6" /><rect x="54" y="80" width="15" height="28" rx="7" fill="#3B4A50" /><rect x="131" y="80" width="15" height="28" rx="7" fill="#3B4A50" /><path d="M62 106q4 20 24 19" fill="none" stroke="#3B4A50" strokeWidth="4" strokeLinecap="round" /><circle cx="88" cy="124" r="4.5" fill="#3B4A50" /></> },
};

function Figure({ who }) {
  const c = WHO[who];
  const h = HAIR[c.hair];
  return (
    <>
      {h.back && <path d={h.back} fill={c.hairColor} />}
      <path d="M85 112h30v42H85Z" fill={c.shade} />
      {c.clothes(c)}
      <Face {...c} />
      <path d={h.front} fill={c.hairColor} stroke={c.hairColor} strokeWidth="4" strokeLinejoin="round" />
      {c.top}
    </>
  );
}
export const Person = ({ who, className = "" }) => <svg viewBox="0 0 208 232" className={className} aria-hidden="true"><Figure who={who} /></svg>;

// Owner and broker in front of a home for sale.
export function HeroScene({ className = "" }) {
  return (
    <svg viewBox="0 0 600 380" className={className} aria-hidden="true">
      <path d="M40 380V214C40 104 128 28 262 26h96c122 4 202 78 202 188v166Z" fill="#E3EEF0" />
      <circle cx="478" cy="92" r="26" fill="#F6BC31" />
      <g>
        <path d="M156 380V188h288v192Z" fill="#FFFDF8" /><path d="M132 194 300 74l168 120-14 18L300 102 146 212Z" fill="#C4573A" /><path d="M300 102 172 194h256Z" fill="#FFFDF8" />
        <rect x="270" y="136" width="60" height="42" rx="21" fill="#CFE3DC" stroke="#8FB3A8" strokeWidth="4" />
        <rect x="258" y="250" width="84" height="130" rx="4" fill="#2F6F62" /><circle cx="328" cy="318" r="5" fill="#F6BC31" />
        {[182, 362].map((x) => <g key={x}><rect x={x} y="224" width="56" height="60" rx="4" fill="#CFE3DC" stroke="#8FB3A8" strokeWidth="4" /><path d={`M${x + 28} 224v60M${x} 254h56`} stroke="#8FB3A8" strokeWidth="3" /></g>)}
      </g>
      <g fill="#7FA36B"><circle cx="66" cy="336" r="42" /><circle cx="112" cy="356" r="34" /><circle cx="536" cy="334" r="44" /><circle cx="490" cy="356" r="32" /></g>
      <g transform="translate(62 116) scale(1.14)"><Figure who="owner" /></g>
      <g transform="translate(318 104) scale(1.19)"><Figure who="agent" /></g>
    </svg>
  );
}
