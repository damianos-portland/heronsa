import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0A0B0D",
        concrete: { 900: "#14161A", 700: "#21252B", 500: "#2B3037" },
        steel: { 500: "#5A626E", 300: "#8A93A0" },
        titanium: { 300: "#B8BEC7", 100: "#E7EAEE" },
        blueprint: "#2BD9FF",
        energy: "#1E66FF",
        signal: "#FFB020",
        success: "#22C55E",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
    },
  },
  plugins: [],
};

export default config;
