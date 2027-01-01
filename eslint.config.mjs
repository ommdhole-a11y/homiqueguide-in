import next from "eslint-config-next/core-web-vitals";

export default [
  ...next,
  { ignores: [".next*/**", "public/**"] },
  // Advice for the React Compiler, which this site does not use.
  { rules: { "react-hooks/set-state-in-effect": "off", "react-hooks/refs": "off", "react-hooks/purity": "off", "react-hooks/immutability": "off", "react-hooks/static-components": "off", "react-hooks/preserve-manual-memoization": "off" } },
];
