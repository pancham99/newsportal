/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fdf3f3",
          100: "#fbe5e5",
          500: "#dc2626",
          600: "#c8191f",
          700: "#a51217",
          800: "#7d0d11",
        },
        ink: {
          DEFAULT: "#15171c",
          soft: "#3b4049",
          muted: "#6b7280",
        },
        paper: "#f4f5f7",
      },
      fontFamily: {
        sans: ["var(--font-mukta)", "Noto Sans Devanagari", "Segoe UI", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1240px",
      },
    },
  },
  plugins: [],
};
