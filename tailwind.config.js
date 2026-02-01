/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  safelist: [
    "bg-hero-office",
    "text-white",
    "text-primary",
    "bg-primary",
  ],

  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-poppins)", "sans-serif"],
      },

      colors: {
        primary: {
          light: "#10B981",
          DEFAULT: "#047857",
          dark: "#065F46",
        },
        secondary: {
          light: "#E0EC6A",
          DEFAULT: "#D4E43A",
          dark: "#B5C22E",
        },
        neutral: {
          50: "#f8f9fa",
          100: "#F3F4F6",
          600: "#4b5563",
          800: "#1f2937",
        },
        "primary-background": "#F0F7F7",
      },

      backgroundImage: {
        "hero-office":
          "linear-gradient(rgba(26,122,117,0.6), rgba(26,122,117,0.6)), url('/images/hero-background.jpg')",
      },
    },
  },

  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
  ],
};