/** @type {import('tailwindcss').Config} */
// Single source of truth for the brand: colors and fonts live HERE only.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0B0612",
          ink: "#1A1226",
          purple: "#7C3AED",
          "purple-dark": "#5B21B6",
          "purple-soft": "#F3ECFF",
          pink: "#EC4899",
          "pink-soft": "#FDE7F3",
          white: "#FFFFFF",
          mist: "#FAF7FF",
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        body: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 40px -12px rgba(124, 58, 237, 0.25)",
        glow: "0 0 0 6px rgba(236, 72, 153, 0.15)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
      },
    },
  },
  plugins: [],
};
