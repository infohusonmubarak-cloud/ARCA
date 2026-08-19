/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#16211f",
          soft: "#2c3a37",
        },
        teal: {
          50: "#eef5f3",
          100: "#d7e7e2",
          200: "#aecdc5",
          300: "#7fb0a4",
          400: "#4f8f80",
          500: "#357667",
          600: "#265d51",
          700: "#1c4740",
          800: "#153631",
          900: "#0f2723",
          950: "#091917",
        },
        terracotta: {
          50: "#fdf3ee",
          100: "#fbe3d6",
          200: "#f5c2a6",
          300: "#ec9a6f",
          400: "#e17641",
          500: "#cc5a26",
          600: "#a8441b",
          700: "#833518",
          800: "#672c18",
          900: "#552717",
        },
        saffron: {
          50: "#fdf8ec",
          100: "#faedc7",
          200: "#f4d888",
          300: "#eec14e",
          400: "#e6ab29",
          500: "#d0891a",
          600: "#ac6816",
          700: "#8a4d17",
          800: "#713e19",
          900: "#5f3419",
        },
        rose: {
          50: "#fbf1ef",
          100: "#f6dcd6",
          200: "#eeb7ab",
          300: "#e18d78",
          400: "#cf6650",
          500: "#b74a37",
          600: "#963a2b",
          700: "#7c3327",
          800: "#5f2820",
          900: "#4a221d",
        },
        sand: {
          50: "#fbf9f4",
          100: "#f6f1e6",
          200: "#ede3cd",
        },
      },
      fontFamily: {
        serif: ["'Fraunces'", "ui-serif", "Georgia", "serif"],
        sans: ["'Inter'", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(15, 39, 35, 0.25)",
        card: "0 4px 24px -8px rgba(15, 39, 35, 0.18)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.8s ease forwards",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};
