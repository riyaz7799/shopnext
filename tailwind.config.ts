import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Syne", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      colors: {
        neutral: {
          50: "#fafafa", 100: "#f5f5f5", 200: "#e5e5e5", 300: "#d4d4d4",
          400: "#a3a3a3", 500: "#737373", 600: "#525252", 700: "#404040",
          800: "#262626", 900: "#171717", 950: "#0a0a0a",
        },
      },
      borderRadius: {
        "2xl": "1rem", "3xl": "1.5rem",
      },
      animation: {
        shimmer: "shimmer 1.5s infinite",
        "bounce-in": "bounce-in 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        "fade-in": "fade-in 0.4s ease-out forwards",
        "slide-in-right": "slide-in-right 0.3s ease-out forwards",
        "scale-in": "scale-in 0.2s ease-out forwards",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        shimmer: { "0%": { transform: "translateX(-100%)" }, "100%": { transform: "translateX(100%)" } },
        "bounce-in": { "0%": { transform: "scale(0)", opacity: "0" }, "60%": { transform: "scale(1.2)", opacity: "1" }, "100%": { transform: "scale(1)" } },
        "fade-in": { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        "slide-in-right": { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        "scale-in": { from: { transform: "scale(0.95)", opacity: "0" }, to: { transform: "scale(1)", opacity: "1" } },
        float: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
      },
      boxShadow: {
        "indigo-sm": "0 1px 3px 0 rgb(99 102 241 / 0.3)",
        "indigo-md": "0 4px 12px 0 rgb(99 102 241 / 0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
