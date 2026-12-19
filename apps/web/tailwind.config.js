/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff4f2",
          100: "#ffe8e4",
          200: "#ffcfc7",
          500: "#ff5a3c",
          600: "#f04e30",
          700: "#c93e24",
        },
        ink: "#1a1a2e",
      },
      fontFamily: {
        sans: ["Outfit", "system-ui", "sans-serif"],
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        spin: {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out both",
        "fade-in-slow": "fadeIn 1.2s ease-out both",
        spin: "spin 1s linear infinite",
      },
    },
  },
  plugins: [],
};
