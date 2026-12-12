/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        harbor: {
          DEFAULT: "#12304A",
          600: "#1C4566",
          700: "#0E2639",
        },
        umbrella: {
          DEFAULT: "#E5401E",
          50: "#FDEEEA",
        },
        sun: "#F4C542",
        mist: {
          DEFAULT: "#EAF1EF",
          200: "#DCE6E3",
        },
        slate: {
          DEFAULT: "#566573",
        },
        line: "#DCE3E1",
      },
      fontFamily: {
        sans: ['"Archivo"', "system-ui", "sans-serif"],
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(0.35em)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s infinite",
        rise: "rise 0.9s cubic-bezier(0.2, 0.7, 0.1, 1) both",
        "fade-in": "fade-in 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};
