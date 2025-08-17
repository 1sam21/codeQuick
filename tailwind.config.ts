import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Primary colors - Duolingo-inspired green
        primary: {
          DEFAULT: "var(--primary)",
          50: "var(--primary-50)",
          100: "var(--primary-100)",
          200: "var(--primary-200)",
          300: "var(--primary-300)",
          400: "var(--primary-400)",
          500: "var(--primary-500)",
          600: "var(--primary-600)",
          700: "var(--primary-700)",
          foreground: "var(--primary-foreground)",
        },
        // Secondary colors - Purple
        secondary: {
          DEFAULT: "var(--secondary)",
          50: "var(--secondary-50)",
          100: "var(--secondary-100)",
          200: "var(--secondary-200)",
          300: "var(--secondary-300)",
          400: "var(--secondary-400)",
          500: "var(--secondary-500)",
          600: "var(--secondary-600)",
          700: "var(--secondary-700)",
          foreground: "var(--secondary-foreground)",
        },
        // Accent colors - Amber
        accent: {
          DEFAULT: "var(--accent)",
          50: "var(--accent-50)",
          100: "var(--accent-100)",
          200: "var(--accent-200)",
          300: "var(--accent-300)",
          400: "var(--accent-400)",
          500: "var(--accent-500)",
          600: "var(--accent-600)",
          foreground: "var(--accent-foreground)",
        },
        // Custom colors
        "soft-gray": "var(--soft-gray)",
        "muted-gray": "var(--muted-gray)",
        // Base colors
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        xs: "var(--shadow-xs)",
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
      },
      animation: {
        "bounce-gentle": "bounce 2s infinite",
        "pulse-slow": "pulse 3s infinite",
        "confetti": "confetti-fall 3s linear infinite",
        "mascot-wave": "mascot-wave 1s ease-in-out infinite",
        "celebratory-bounce": "celebratory-bounce 1s ease-in-out infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      keyframes: {
        "confetti-fall": {
          "0%": { 
            transform: "translateY(-100vh) rotate(0deg)", 
            opacity: "1" 
          },
          "100%": { 
            transform: "translateY(100vh) rotate(720deg)", 
            opacity: "0" 
          },
        },
        "mascot-wave": {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-10deg)" },
          "75%": { transform: "rotate(10deg)" },
        },
        "celebratory-bounce": {
          "0%, 20%, 53%, 80%, 100%": { 
            transform: "translateY(0)" 
          },
          "40%, 43%": { 
            transform: "translateY(-15px)" 
          },
          "70%": { 
            transform: "translateY(-7px)" 
          },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
      },
      transitionDuration: {
        250: "250ms",
        400: "400ms",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"), 
    require("@tailwindcss/typography"),
    // Custom plugin for Duolingo-like animations
    function({ addUtilities }: { addUtilities: Function }) {
      addUtilities({
        '.text-gradient': {
          'background': 'linear-gradient(135deg, var(--primary-600) 0%, var(--secondary-600) 100%)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
        '.gradient-primary': {
          'background': 'linear-gradient(135deg, var(--primary-500) 0%, var(--primary-600) 100%)',
        },
        '.gradient-secondary': {
          'background': 'linear-gradient(135deg, var(--secondary-500) 0%, var(--secondary-600) 100%)',
        },
        '.gradient-accent': {
          'background': 'linear-gradient(135deg, var(--accent-500) 0%, var(--accent-600) 100%)',
        },
        '.glassmorphism': {
          'backdrop-filter': 'blur(8px)',
          'background': 'rgba(255, 255, 255, 0.8)',
          'border': '1px solid rgba(255, 255, 255, 0.2)',
        },
      });
    },
  ],
} satisfies Config;
