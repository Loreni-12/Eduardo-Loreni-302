import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          50: "#f0f7ff",
          100: "#e1f0ff",
          200: "#bfe4ff",
          300: "#98d4ff",
          400: "#6ebdff",
          500: "#3b9aff",
          600: "#2079d4",
          700: "#1563ad",
          800: "#0d4d8a",
          900: "#093a6d",
          950: "#051f47",
        },
      },
    },
  },
}

export default config
