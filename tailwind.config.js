
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        brand: {
          cyan: "#00BFFF",
          blue: "#006DFA",
          dark: "#020617",
          slate: "#0f172a",
        },
        cyan: {
          50: "#EFFAFF",
          100: "#DDF8FF",
          200: "#A9EFFF",
          300: "#00BFFF",
          400: "#00BFFF",
          500: "#006DFA",
          600: "#0060DF",
          700: "#0052C2",
          800: "#00439A",
          900: "#020617",
          950: "#020617",
        },
        sky: {
          50: "#EFFAFF",
          100: "#DDF8FF",
          200: "#A9EFFF",
          300: "#00BFFF",
          400: "#00BFFF",
          500: "#006DFA",
          600: "#0060DF",
          700: "#0052C2",
          800: "#00439A",
          900: "#020617",
          950: "#020617",
        },
        blue: {
          50: "#EFFAFF",
          100: "#DDF8FF",
          200: "#A9EFFF",
          300: "#00BFFF",
          400: "#006DFA",
          500: "#006DFA",
          600: "#0060DF",
          700: "#0052C2",
          800: "#00439A",
          900: "#020617",
          950: "#020617",
        },
        slate: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
          950: "#020617",
        },
      },

      fontFamily: {
        sans: ["Inter", "Segoe UI", "sans-serif"],
      },

      boxShadow: {
        glow: "0 0 40px rgba(0, 191, 255, 0.15)",
      },

      backgroundImage: {
        "brand-gradient":
          "linear-gradient(120deg, #006DFA 0%, #00BFFF 100%)",
      },
    },
  },

  plugins: [],
};
