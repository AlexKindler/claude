import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sage: {
          50: "#f1f7f4",
          100: "#dceee5",
          200: "#bcdfcd",
          300: "#8fc7ac",
          400: "#5faa86",
          500: "#3f8e68",
          600: "#2f7253",
          700: "#275b44",
          800: "#214a39",
          900: "#1c3d30",
        },
        ink: {
          900: "#0f1418",
          700: "#2a323a",
          500: "#5a6772",
          300: "#a4b0bb",
          100: "#e6ebef",
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 8px 30px -10px rgba(15, 20, 24, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
