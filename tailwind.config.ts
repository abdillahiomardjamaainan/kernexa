import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-primary": "#0a0f1e",
        "bg-secondary": "#111827",
        "bg-card": "#1a2236",
        "accent-blue": "#3b82f6",
        "accent-green": "#10b981",
        "accent-red": "#ef4444",
        "text-primary": "#f1f5f9",
        "text-secondary": "#94a3b8",
        border: "#1e293b",
      },
    },
  },
  plugins: [],
};

export default config;
