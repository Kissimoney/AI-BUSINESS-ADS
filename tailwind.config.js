/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        jakarta: ["'Plus Jakarta Sans'", "sans-serif"],
      },
      colors: {
        mint: {
          DEFAULT: "#00B140",
          hover: "#009936",
          light: "#34D399",
          glow: "rgba(0, 177, 64, 0.5)"
        },
        deep: {
          DEFAULT: "#0A2540",
          light: "#113255",
          dark: "#051322"
        },
        surface: {
          DEFAULT: "#1E293B",
          light: "#334155",
          dark: "#0F172A"
        }
      },
      boxShadow: {
        'glow': '0 0 20px -5px rgba(0, 177, 64, 0.4)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [],
}
