import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#04050a",
          900: "#070a12",
          800: "#0b101c",
          700: "#111827",
          600: "#1a2333",
        },
        neon: {
          blue: "#00c8ff",
          indigo: "#5b6cff",
          violet: "#8b5cf6",
        },
        gold: {
          light: "#ffe9a8",
          DEFAULT: "#f5c542",
          deep: "#c9971c",
        },
        mist: {
          DEFAULT: "#8b93a7",
          light: "#b9c1d4",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "aurora-blue":
          "linear-gradient(135deg, #00c8ff 0%, #5b6cff 45%, #8b5cf6 100%)",
        "aurora-gold":
          "linear-gradient(135deg, #ffe9a8 0%, #f5c542 50%, #c9971c 100%)",
      },
      boxShadow: {
        glow: "0 0 24px -4px rgba(0, 200, 255, 0.45), 0 0 60px -12px rgba(91, 108, 255, 0.35)",
        "glow-lg":
          "0 0 42px -6px rgba(0, 200, 255, 0.5), 0 0 120px -20px rgba(91, 108, 255, 0.45)",
        "glow-gold":
          "0 0 24px -4px rgba(245, 197, 66, 0.4), 0 0 60px -12px rgba(245, 197, 66, 0.25)",
        card: "0 10px 40px -12px rgba(0, 0, 0, 0.6)",
      },
      animation: {
        "spin-slow": "spin 14s linear infinite",
        "spin-slower": "spin 26s linear infinite reverse",
        float: "float 7s ease-in-out infinite",
        "float-delayed": "float 9s ease-in-out 1.2s infinite",
        "pulse-soft": "pulse-soft 3.2s ease-in-out infinite",
        shimmer: "shimmer 2.6s linear infinite",
        "gradient-x": "gradient-x 6s ease infinite",
        blink: "blink 1.1s step-end infinite",
        "aurora-a": "aurora-a 18s ease-in-out infinite alternate",
        "aurora-b": "aurora-b 22s ease-in-out infinite alternate",
        "aurora-c": "aurora-c 26s ease-in-out infinite alternate",
        marquee: "marquee 28s linear infinite",
        "border-spin": "border-spin 6s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
        "aurora-a": {
          "0%": { transform: "translate(-12%, -6%) scale(1)", opacity: "0.5" },
          "50%": { transform: "translate(8%, 10%) scale(1.25)", opacity: "0.8" },
          "100%": { transform: "translate(-6%, 4%) scale(1.1)", opacity: "0.6" },
        },
        "aurora-b": {
          "0%": { transform: "translate(10%, 8%) scale(1.1)", opacity: "0.45" },
          "50%": { transform: "translate(-10%, -8%) scale(1.3)", opacity: "0.75" },
          "100%": { transform: "translate(6%, -4%) scale(1.15)", opacity: "0.55" },
        },
        "aurora-c": {
          "0%": { transform: "translate(0%, 10%) scale(1)", opacity: "0.4" },
          "50%": { transform: "translate(-6%, -12%) scale(1.2)", opacity: "0.7" },
          "100%": { transform: "translate(8%, 6%) scale(1.05)", opacity: "0.5" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "border-spin": {
          "0%": { "--angle": "0deg" },
          "100%": { "--angle": "360deg" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
