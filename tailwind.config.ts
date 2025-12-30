import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Axiom Trade dark theme colors
        background: {
          DEFAULT: "#0a0b0d",
          secondary: "#101114",
          tertiary: "#15171a",
          card: "#12141a",
          hover: "#1a1c22",
        },
        border: {
          DEFAULT: "#1e2028",
          light: "#2a2d37",
          accent: "#3d4051",
        },
        text: {
          primary: "#ffffff",
          secondary: "#8b8d97",
          muted: "#5a5c66",
          accent: "#a0a3ad",
        },
        accent: {
          green: "#00d4aa",
          greenDark: "#00b894",
          greenLight: "#00e6b8",
          red: "#ff4757",
          redDark: "#e84142",
          redLight: "#ff6b7a",
          blue: "#3b82f6",
          purple: "#a855f7",
          yellow: "#eab308",
          orange: "#f97316",
        },
        pulse: {
          primary: "#6366f1",
          secondary: "#8b5cf6",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
      },
      animation: {
        shimmer: "shimmer 2s linear infinite",
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "slide-down": "slideDown 0.2s ease-out",
        "scale-in": "scaleIn 0.2s ease-out",
        "price-up": "priceUp 0.6s ease-out",
        "price-down": "priceDown 0.6s ease-out",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        priceUp: {
          "0%": { backgroundColor: "rgba(0, 212, 170, 0.3)" },
          "100%": { backgroundColor: "transparent" },
        },
        priceDown: {
          "0%": { backgroundColor: "rgba(255, 71, 87, 0.3)" },
          "100%": { backgroundColor: "transparent" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(99, 102, 241, 0.5)" },
          "100%": { boxShadow: "0 0 20px rgba(99, 102, 241, 0.8)" },
        },
      },
      backgroundImage: {
        "shimmer-gradient":
          "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(99, 102, 241, 0.3)",
        "glow-green": "0 0 10px rgba(0, 212, 170, 0.3)",
        "glow-red": "0 0 10px rgba(255, 71, 87, 0.3)",
        card: "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.2)",
      },
      screens: {
        "xs": "320px",
        "3xl": "1920px",
      },
    },
  },
  plugins: [],
};
export default config;
