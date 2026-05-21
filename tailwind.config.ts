import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          50: "#f5f6f7",
          100: "#e5e8eb",
          200: "#cbd1d8",
          300: "#a7b0ba",
          400: "#7b8794",
          500: "#606b78",
          600: "#4b5563",
          700: "#38414c",
          800: "#232a33",
          900: "#11161d",
          950: "#090d12",
        },
        iron: {
          50: "#f4f2ee",
          100: "#e5e0d7",
          200: "#c8c0b2",
          300: "#a69a88",
          400: "#7d7468",
          500: "#60594f",
          600: "#46413b",
          700: "#302d29",
          800: "#1f1d1a",
          900: "#151310",
        },
        steel: {
          50: "#eef5f7",
          100: "#d7e7ec",
          200: "#b4d1da",
          300: "#83b0bf",
          400: "#548da1",
          500: "#2f5f7a",
          600: "#234b62",
          700: "#1b394c",
          800: "#132a39",
          900: "#0d1d28",
        },
        signal: {
          50: "#fff7e0",
          100: "#ffeab0",
          200: "#ffd36a",
          300: "#ffbd2d",
          400: "#f8c647",
          500: "#f2a91b",
          600: "#d8890d",
          700: "#a86508",
        },
        rust: {
          500: "#c05621",
          600: "#9a4319",
        },
      },
      boxShadow: {
        soft: "0 18px 55px rgba(17, 22, 29, 0.10)",
        card: "0 10px 30px rgba(17, 22, 29, 0.08)",
        industrial: "0 20px 0 rgba(9, 13, 18, 0.08), 0 28px 70px rgba(9, 13, 18, 0.18)",
      },
      borderRadius: {
        button: "3px",
        industrial: "2px",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
