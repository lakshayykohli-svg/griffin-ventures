import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#09090B",
          elevated: "#121216",
          border: "rgba(255, 255, 255, 0.08)",
        },
        ivory: {
          DEFAULT: "#F7F5F0",
          warm: "#EFECE4",
          ink: "#111113",
        },
        crimson: {
          brand: "#BD1225",
          deep: "#5C0305",
          velvet: "#4A040E",
          mid: "#7F0A1B",
          radiant: "#E01E37",
        },
        gold: {
          diplomatic: "#D4AF37",
          champagne: "#C9B38C",
        },
        slate: {
          muted: "#8C8C94",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "crimson-radial":
          "radial-gradient(circle at center, rgba(189, 18, 37, 0.28) 0%, rgba(92, 3, 5, 0.12) 45%, transparent 72%)",
        "velvet-sheen":
          "linear-gradient(135deg, #4A040E 0%, #5C0305 45%, #7F0A1B 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
