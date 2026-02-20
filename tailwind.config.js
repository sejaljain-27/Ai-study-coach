/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#020617",
        foreground: "#f8fafc",
        primary: {
          DEFAULT: "#38bdf8", // Sky blue for AI vibe
          glow: "rgba(56, 189, 248, 0.3)",
        },
        secondary: {
          DEFAULT: "#818cf8", // Indigo
          glow: "rgba(129, 140, 248, 0.3)",
        },
        accent: {
          DEFAULT: "#2dd4bf", // Teal
          glow: "rgba(45, 212, 191, 0.3)",
        },
        card: "rgba(15, 23, 42, 0.8)",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
