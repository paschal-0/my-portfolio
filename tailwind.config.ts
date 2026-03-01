import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ffb200",
        "primary-glow": "#FF8A00",
        "background-light": "#f8f7f5",
        "background-dark": "#0A0B0D",
        "surface-dark": "#16181D",
        "surface-dark-alt": "#111317",
        "border-dark": "#231d0f",
        "neutral-dark": "#28241b",
        "case-background-dark": "#181610",
        "case-surface-dark": "#231d0f",
        "case-border-dark": "#3a3427"
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"]
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px"
      }
    }
  },
  plugins: []
};

export default config;
