/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#0A0A1B",
        neon: {
          cyan: "#32F5C8",
          purple: "#A07CFF",
          blue: "#4D8BFF",
          pink: "#FF5ED2"
        }
      },
      backgroundImage: {
        "liquid-gradient": "radial-gradient(circle at 20% 20%, rgba(162, 128, 255, 0.45), rgba(121, 203, 228, 0.35)), radial-gradient(circle at 80% 80%, rgba(50, 245, 200, 0.4), rgba(10, 10, 27, 0.95))"
      },
      keyframes: {
        "blob-drift": {
          "0%": { transform: "translate3d(0,0,0) scale(1)" },
          "33%": { transform: "translate3d(10%, -8%, 0) scale(1.15)" },
          "66%": { transform: "translate3d(-12%, 12%, 0) scale(0.9)" },
          "100%": { transform: "translate3d(0,0,0) scale(1)" }
        },
        "ripple-spin": {
          "0%": { transform: "rotate(0deg)", opacity: "0.9" },
          "50%": { opacity: "0.4" },
          "100%": { transform: "rotate(360deg)", opacity: "0.9" }
        },
        "wave-rise": {
          "0%": { transform: "translateY(85%)", clipPath: "inset(0% 0% 0% 0% round 40%)" },
          "100%": { transform: "translateY(0%)", clipPath: "inset(0% 0% 0% 0% round 40%)" }
        },
        "liquid-spotlight": {
          "0%": { transform: "translate(-50%, -50%) scale(0.9)", opacity: "0.6" },
          "50%": { transform: "translate(-45%, -55%) scale(1.15)", opacity: "0.85" },
          "100%": { transform: "translate(-50%, -50%) scale(0.9)", opacity: "0.6" }
        },
        "bubble-pop": {
          "0%": { transform: "scale(0.4)", opacity: "0" },
          "40%": { transform: "scale(1.1)", opacity: "1" },
          "100%": { transform: "scale(0.2)", opacity: "0" }
        }
      },
      animation: {
        "blob-slow": "blob-drift 18s ease-in-out infinite",
        "blob-medium": "blob-drift 12s ease-in-out infinite",
        "blob-fast": "blob-drift 9s ease-in-out infinite",
        "ripple": "ripple-spin 16s linear infinite",
        "wave-reveal": "wave-rise 1.2s ease-in-out forwards",
        "spotlight": "liquid-spotlight 9s ease-in-out infinite",
        "bubble": "bubble-pop 2.8s ease-out infinite"
      }
    }
  },
  plugins: []
};
