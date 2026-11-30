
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
          cyan: "#06b6d4",
          blue: "#2563eb",
          dark: "#020617",
          slate: "#0f172a",
        },
      },

      fontFamily: {
        sans: ["Inter", "Segoe UI", "sans-serif"],
      },

      boxShadow: {
        glow: "0 0 40px rgba(6, 182, 212, 0.15)",
      },

      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)",
      },
    },
  },

  plugins: [],
};
