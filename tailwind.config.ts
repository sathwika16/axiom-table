import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/ui/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4,0,0.2,1)",
      },
      colors: {
        up: "#00C48C",
        down: "#FF4D4F",
        axiomGray: "#1D1F21",
      },
      boxShadow: {
        axiom: "0 0 8px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
