/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        saffron: "#FF6B2B",
        "saffron-light": "#FFF0E8",
        "india-green": "#138808"
      },
      fontFamily: {
        sora: ["Sora", "sans-serif"],
        devanagari: ["Noto Sans Devanagari", "sans-serif"]
      }
    }
  },
  plugins: []
}
