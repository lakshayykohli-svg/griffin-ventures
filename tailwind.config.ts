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
        paper: "#F2EDEA",
        ink: "#1C1214",
        wine: "#3B0A15",
        crimson: {
          DEFAULT: "#BD1225",
          bright: "#E3173A",
        },
        "rose-mist": "#E6D4D5",
        stone: "#6B5F62",
        chalk: {
          DEFAULT: "#F2EDEA",
          muted: "#B9A9AC",
        },
        brass: "#B8975A",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Newsreader", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Schibsted Grotesk", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      maxWidth: {
        editorial: "1320px",
      },
    },
  },
  plugins: [],
};

export default config;
