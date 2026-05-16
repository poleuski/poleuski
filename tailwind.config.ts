import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172018",
        night: "#0D0E0D",
        graphite: "#1A1B1A",
        gold: "#D7A33C",
        champagne: "#F5E7C2",
        leaf: "#245C43",
        moss: "#6F8F72",
        clay: "#C86F4A",
        cloud: "#F6F7F3",
        linen: "#ECE7DC"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(23, 32, 24, 0.09)"
      }
    }
  },
  plugins: []
};

export default config;
