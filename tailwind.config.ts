import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B1120",
        "background-deep": "#070B16",
        surface: "rgba(255,255,255,0.08)",
        "surface-soft": "rgba(255,255,255,0.04)",
        border: "rgba(255,255,255,0.12)",
        primary: "#6366F1",
        secondary: "#8B5CF6",
        accent: "#06B6D4",
        muted: "#94A3B8",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-fira-code)", "ui-monospace", "monospace"],
      },
      animation: {
        "gradient-spin": "gradient-spin 8s linear infinite",
        "aurora-drift": "aurora-drift 18s ease-in-out infinite",
        "aurora-drift-slow": "aurora-drift-reverse 24s ease-in-out infinite",
        "float-slow": "float-y 6s ease-in-out infinite",
        "float-medium": "float-y 4.8s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "blink-caret": "blink-caret 1s step-end infinite",
      },
      keyframes: {
        "gradient-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "aurora-drift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "33%": { transform: "translate3d(4%, -6%, 0) scale(1.06)" },
          "66%": { transform: "translate3d(-4%, 4%, 0) scale(0.96)" },
        },
        "aurora-drift-reverse": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(-5%, -4%, 0) scale(1.08)" },
        },
        "float-y": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.8" },
        },
        "blink-caret": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        "glow-indigo": "0 0 40px -10px rgba(99, 102, 241, 0.55)",
        "glow-cyan": "0 0 40px -10px rgba(6, 182, 212, 0.45)",
        "glow-violet": "0 0 50px -12px rgba(139, 92, 246, 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
