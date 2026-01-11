/** tailwind.config.js */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // warm palette tuned to your logo and previous gradient
        primary: {
          50: "#fff9f6",
          100: "#fff3eb",
          200: "#ffe5d2",
          300: "#ffd1a9",
          400: "#f0a854",
          500: "#e68a1f", // accent amber/orange
        },
        burgundy: {
          50: "#fff6f6",
          100: "#fbeef0",
          300: "#b24b4b",
          500: "#7a1218",
        },
        brand: {
          gold: "#F2A83E",
          dark: "#1f2937",
          warm: "#FFF6E8",
        },
        success: {
          DEFAULT: "#16a34a",
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(16,24,40,0.06)",
        elevated: "0 30px 60px rgba(16,24,40,0.12)",
      },
      transitionDuration: {
        "slow": "420ms",
      },
      transitionTimingFunction: {
        "soft": "cubic-bezier(.2,.9,.2,1)"
      }
    }
  },
  plugins: []
};
