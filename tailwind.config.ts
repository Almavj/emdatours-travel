import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#090B0A",
        parchment: "#F5EFE4",
        gold: "#D4A338",
        terracotta: "#C45B33",
        olive: "#243626",
        ocean: "#1E6B7B"
      }
    }
  },
  plugins: []
};

export default config;
