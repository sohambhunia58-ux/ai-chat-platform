import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#0A0C10",
        panel: "#12151B",
        line: "#1F242D",
        ink: "#E4E2DC",
        muted: "#8B93A1",
        signal: "#FFB454",
        trace: "#4C9A8F",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "monospace"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      keyframes: {
        "pulse-trace": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "pulse-trace": "pulse-trace 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
