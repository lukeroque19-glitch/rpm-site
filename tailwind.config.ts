import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0B0D",
          soft: "#3F444D",
          muted: "#6B7280",
        },
        accent: {
          DEFAULT: "#2563EB",
          dark: "#1D4ED8",
          light: "#EFF4FF",
        },
        surface: {
          DEFAULT: "#F7F8FA",
          border: "#E7E9EE",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(10,11,13,0.04), 0 8px 24px rgba(10,11,13,0.06)",
        lift: "0 2px 4px rgba(10,11,13,0.05), 0 16px 48px rgba(10,11,13,0.10)",
        card: "0 1px 3px rgba(10,11,13,0.05), 0 12px 32px rgba(10,11,13,0.07)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      maxWidth: {
        "7xl": "76rem",
      },
    },
  },
  plugins: [],
};

export default config;
