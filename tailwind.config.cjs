/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./{home,about-us,contact,product,shop}/components/**/*.{js,ts,jsx,tsx}",
    "./purity-&-compliance/components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@relume_io/relume-ui/dist/**/*.{js,ts,jsx,tsx}",
  ],
  presets: [require("@relume_io/relume-tailwind")],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Poppins", "Arial", "sans-serif"],
        body: ["Lora", "Georgia", "serif"],
        sans: ["Poppins", "Arial", "sans-serif"],
      },
      colors: {
        brand: {
          dark: "#141413",
          light: "#faf9f5",
          orange: "#d97757",
          blue: "#6a9bcc",
          green: "#788c5d",
          "orange-hover": "#c4663f",
        },
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-right": {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards",
        "fade-up-slow": "fade-up 1s cubic-bezier(0.22,1,0.36,1) forwards",
        "fade-in": "fade-in 0.8s ease-out forwards",
        "slide-right": "slide-right 0.6s cubic-bezier(0.22,1,0.36,1) forwards",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #141413 0%, #1a2318 40%, #0d1929 100%)",
        "cta-gradient":
          "linear-gradient(135deg, #141413 0%, #1a1e2b 100%)",
      },
    },
  },
};
