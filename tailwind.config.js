import scrollbar from "tailwind-scrollbar";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        "theme-xs": "0 1px 2px 0 rgba(16, 24, 40, 0.05)",
      },
      fontFamily: {
        outfit: ["Outfit", "sans-serif"],
      },
      fontSize: {
        "title-sm": ["30px", { lineHeight: "38px" }],
      },
      colors: {
        brand: {
          50: "#ecf3ff",
          100: "#dde9ff",
          200: "#c2d6ff",
          300: "#9cb9ff",
          400: "#7592ff",
          500: "#465fff",
          600: "#3641f5",
          700: "#2a31d8",
          800: "#252dae",
          950: "#161950",
        },
        gray: {
          50: "#f9fafb",
          100: "#f2f4f7",
          200: "#e4e7ec",
          300: "#d0d5dd",
          400: "#98a2b3",
          500: "#667085",
          600: "#475467",
          700: "#344054",
          800: "#1d2939",
          900: "#101828",
          950: "#0c111d",
        },
        "gray-dark": "#1a2231",
        success: {
          50: "#ecfdf3",
          100: "#d1fadf",
          300: "#6ce9a6",
          400: "#32d583",
          500: "#12b76a",
          600: "#039855",
          700: "#027a48",
          800: "#05603a",
        },
        error: {
          50: "#fef3f2",
          100: "#fee4e2",
          300: "#fda29b",
          400: "#f97066",
          500: "#f04438",
          600: "#d92d20",
          700: "#b42318",
          800: "#912018",
        },
        warning: {
          50: "#fffaeb",
          400: "#fdb022",
          500: "#f79009",
          600: "#dc6803",
          700: "#b54708",
        },
        black: "#101828",
      },
      screens: {
        "2xsm": "375px",
        xsm: "425px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },

      width: {
        76.75: "calc(var(--spacing) * 76.75)",
        89.5: "calc(var(--spacing) * 89.5)",
        98.25: "calc(var(--spacing) * 98.25)",
        138.5: "calc(var(--spacing) * 138.5)",
        158.5: "calc(var(--spacing) * 158.5)",
        167: "calc(var(--spacing) * 167)",
      },
    },
  },
  plugins: [scrollbar],
};
