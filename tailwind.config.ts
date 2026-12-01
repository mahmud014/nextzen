import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#F0441E",
          hover: "#D93616",
          light: "#FFF1EC",
          subtle: "#FDF3F0",
          dark: "#B82808",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          canvas: "#F8F9FB",
          muted: "#F3F4F6",
        },
        ink: {
          primary: "#111827",
          secondary: "#4B5563",
          muted: "#9CA3AF",
        },
      },
      boxShadow: {
        subtle: "0 2px 10px rgba(0, 0, 0, 0.04)",
        "card-hover":
          "0 12px 30px -4px rgba(240, 68, 30, 0.08), 0 4px 12px rgba(0, 0, 0, 0.05)",
        glow: "0 0 20px rgba(240, 68, 30, 0.35)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      scale: {
        "102": "1.02",
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/container-queries")],
};

export default config;
