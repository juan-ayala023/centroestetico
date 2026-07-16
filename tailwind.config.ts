import type { Config } from "tailwindcss";

/**
 * Paleta derivada del logo de Acuarela:
 *   aqua — turquesa del isotipo (#6dcbd9)
 *   lima — verde de la hoja (#6fc33e)
 * Las escalas se generaron desde esos anclajes y se validaron contra WCAG AA.
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        aqua: {
          50: "#f2f7f7",
          100: "#e3f0f2",
          200: "#c4e4e8",
          300: "#92d4dd",
          400: "#65c8d7",
          500: "#35b7ca",
          600: "#2c95a5",
          700: "#257783",
          800: "#1f5c65",
          900: "#1a464c",
        },
        lima: {
          50: "#f4f7f2",
          100: "#e9f1e4",
          200: "#d2e6c6",
          300: "#afd996",
          400: "#91d16b",
          500: "#6ec33c",
          600: "#5a9e33",
          700: "#497e2a",
          800: "#3a6223",
          900: "#2d4a1c",
        },
        cream: "#fbfaf7",
        ink: "#22271f",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};
export default config;
