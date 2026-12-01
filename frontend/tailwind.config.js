import typography from "@tailwindcss/typography";
import daisyui from "daisyui";

// Shared by both themes: small radii and calm, slow motion
const shape = {
  "--rounded-box": "1rem",
  "--rounded-btn": "999px",
  "--rounded-badge": "999px",
  "--animation-btn": "0.2s",
  "--btn-focus-scale": "0.97",
  "--tab-radius": "0.5rem",
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Anton"', "Impact", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      // Fixed brand colours, used where the section stays the same in both themes
      colors: {
        forest: { DEFAULT: "#2f4a3a", deep: "#1e3128", soft: "#3d5c4a" },
        cream: { DEFAULT: "#f1ece3", soft: "#f8f5ef", dark: "#e4dccd" },
        oak: "#c08a4d",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "line-up": {
          from: { transform: "translateY(110%)" },
          to: { transform: "translateY(0)" },
        },
        "ken-burns": {
          from: { transform: "scale(1.08)" },
          to: { transform: "scale(1)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        "line-up": "line-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "ken-burns": "ken-burns 1.6s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [typography, daisyui],
  daisyui: {
    themes: [
      {
        deluxe: {
          primary: "#2f4a3a",
          "primary-content": "#f8f5ef",
          secondary: "#c08a4d",
          "secondary-content": "#1e1a15",
          accent: "#a4553a",
          "accent-content": "#fbf7f2",
          neutral: "#1e3128",
          "neutral-content": "#f1ece3",
          "base-100": "#f8f5ef",
          "base-200": "#f1ece3",
          "base-300": "#e4dccd",
          "base-content": "#1f2620",
          info: "#3b6e8f",
          success: "#3f7a52",
          warning: "#c98a2b",
          error: "#b5473a",
          ...shape,
        },
      },
      {
        "deluxe-dark": {
          primary: "#a9c7a8",
          "primary-content": "#13201a",
          secondary: "#d9a668",
          "secondary-content": "#1e1a15",
          accent: "#e08a6a",
          "accent-content": "#1e1a15",
          neutral: "#0e1712",
          "neutral-content": "#e9e3d8",
          "base-100": "#141d18",
          "base-200": "#1a2520",
          "base-300": "#25332b",
          "base-content": "#e9e3d8",
          info: "#7fb3d5",
          success: "#8cc49c",
          warning: "#e3b25b",
          error: "#e5806f",
          ...shape,
        },
      },
    ],
  },
};
