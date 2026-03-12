import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#120C0A",
        surface: "#1B1311",
        cream: "#F4E6D3",
        gold: "#D4A95A",
        wine: "#6E0F1C",
        accent: "#A61D2D"
      },
      boxShadow: {
        glow: "0 18px 60px rgba(212, 169, 90, 0.18)"
      },
      backgroundImage: {
        "radial-luxe": "radial-gradient(circle at top, rgba(212, 169, 90, 0.24), transparent 38%)"
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: ["Segoe UI", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;