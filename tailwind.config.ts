import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#050505",
          cyan: "#63E3FF",
          blue: "#2FA7FF",
          purple: "#7A2CFF",
          magenta: "#E548FF",
          50: "#eef7ff",
          100: "#d9ecff",
          500: "#2878ff",
          600: "#155ee6",
          700: "#124ab8",
        },
      },
      boxShadow: {
        glow: "0 0 40px rgba(99, 227, 255, 0.18)",
      },
    },
  },
  plugins: [],
};
export default config;
