/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        // Homique brand colours, taken from the logo.
        primary: {
          DEFAULT: "#6633EC",
          hover: "#5524D9",
          light: "#F1EBFE",
        },
        secondary: {
          DEFAULT: "#372BD8",
          light: "#EEEDFC",
        },
        brand: {
          purple: "#6633EC",
          indigo: "#372BD8",
          blue: "#1E3BEB",
          deep: "#1B1466",
        },
        // Natural tones for the advertise and package pages.
        leaf: { DEFAULT: "#2F6B57", deep: "#1F3A34", soft: "#EAF0EC" },
        heading: "#0F172A",
        body: "#475569",
        muted: "#64748B",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
