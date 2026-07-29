/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF7F0",
        cream: "#F3EAE0",
        blush: "#E9C6C8",
        sage: "#A9B6A1",
        terracotta: "#C57A56",
        "dusty-rose": "#D8A3A6",
        gold: "#C6A15B",
        ink: "#3B2E27",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["'Jost'", "sans-serif"],
      },
      borderRadius: {
        arch: "999px 999px 0 0",
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(59, 46, 39, 0.18)",
        card: "0 4px 20px -8px rgba(59, 46, 39, 0.15)",
      },
    },
  },
  plugins: [],
};
