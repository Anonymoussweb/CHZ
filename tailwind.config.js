/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand gold palette pulled from the reference design
        gold: {
          DEFAULT: "#f0b90b",
          light: "#ffd24c",
          dark: "#c99400",
        },
        ink: {
          DEFAULT: "#0a0a0a",
          soft: "#111111",
          card: "#161412",
          elevated: "#1c1a17",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      maxWidth: {
        mobile: "480px",
      },
      boxShadow: {
        glow: "0 0 24px rgba(240, 185, 11, 0.25)",
      },
    },
  },
  plugins: [],
};
