import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#eef9ff",
          100: "#d6edff",
          200: "#b0dbff",
          300: "#7cc0ff",
          400: "#429dff",
          500: "#1c7dff",
          600: "#0a5df5",
          700: "#0646d1",
          800: "#0839a3",
          900: "#0d327f"
        }
      }
    }
  },
  safelist: [
    {
      pattern: /bg-(brand|emerald|red|amber)-(50|100|500|600|700|900)/
    }
  ],
  plugins: []
};

export default config;
