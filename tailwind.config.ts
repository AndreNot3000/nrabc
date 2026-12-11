import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        canvas: {
          DEFAULT: "#090A0F",
          subtle: "#12141D",
          elevated: "#1A1D2B",
          border: "rgba(255, 255, 255, 0.08)",
          "border-gold": "rgba(212, 175, 55, 0.25)",
        },
        gold: {
          50: "#FAF7EE",
          100: "#F3ECD7",
          200: "#E6D7AD",
          300: "#D6BF7F",
          400: "#C7A755",
          500: "#B89234",
          600: "#997327",
          700: "#785520",
          800: "#5D411D",
          900: "#443019",
          DEFAULT: "#D4AF37",
          light: "#EAD793",
          dark: "#A38020",
        },
      },
      fontFamily: {
        serif: ["var(--font-cinematic)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gold-glow":
          "radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        "gold-sm": "0 0 15px -3px rgba(212, 175, 55, 0.2)",
        "gold-md": "0 0 25px -5px rgba(212, 175, 55, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
