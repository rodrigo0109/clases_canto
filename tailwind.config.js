/** @type {import('tailwindcss').Config} */
const colors = require("tailwindcss/colors");

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },

    screens: {
      xs: "450px",
      // => @media (min-width: 450px) { ... }

      sm: "575px",
      // => @media (min-width: 576px) { ... }

      md: "768px",
      // => @media (min-width: 768px) { ... }

      lg: "992px",
      // => @media (min-width: 992px) { ... }

      xl: "1200px",
      // => @media (min-width: 1200px) { ... }

      "2xl": "1400px",
      // => @media (min-width: 1400px) { ... }
    },
    extend: {
      backgroundImage: {
        card0: "url('/images/card/1.jpeg')",
        card1: "url('/images/card/2.jpeg')",
        card2: "url('/images/card/3.jpeg')",
        card3: "url('/images/card/4.jpeg')",
        card4: "url('/images/card/5.jpeg')",
        ab: "url('/images/about/ab.jpeg')",
        students: "url('/images/students/grupal.jpeg')",
        about: "url('/images/about/bg-about.jpg')",
        about2: "url('/images/about/bg-about2.jpeg')",
        about3: "url('/images/about/bg-about3.jpeg')",
      },
      fontFamily: {
        sequel: ["Sequel", "sans-serif"],
      },
      colors: {
        current: "currentColor",
        transparent: "transparent",
        white: "#FFFFFF",
        black: "#121723",
        dark: "#1D2430",
        primary: "#7c18b3",
        yellow: "#FBB040",
        "bg-color-dark": "#171C28",
        // EVA — Estudio de canto redesign palette (see redesign plan for
        // which tokens are given directly by the design and which are
        // reconstructed/inferred in the absence of the design's own
        // stylesheet).
        eva: {
          bg: "#1c0b09",
          surface: "#2a0f0c",
          text: "#f7f3ef",
          accent: "#ff5a14",
          "accent-400": "#ff8c16",
          "accent-2": "#f7f3ef",
          "accent-700": "#f4dc5a",
          "neutral-200": "#e8ddd6",
          "neutral-300": "#cbb9b0",
          "neutral-400": "#a68f85",
          "neutral-500": "#8a736a",
          "neutral-800": "#3a1a16",
          "neutral-900": "#2a0f0c",
        },
        "body-color": {
          DEFAULT: "#788293",
          dark: "#959CB1",
        },
        stroke: {
          stroke: "#E3E8EF",
          dark: "#353943",
        },
        gray: {
          ...colors.gray,
          dark: "#1E232E",
          light: "#F0F2F9",
        },
      },

      boxShadow: {
        signUp: "0px 5px 10px rgba(4, 10, 34, 0.2)",
        one: "0px 2px 3px rgba(7, 7, 77, 0.05)",
        two: "0px 5px 10px rgba(6, 8, 15, 0.1)",
        three: "0px 5px 15px rgba(6, 8, 15, 0.05)",
        sticky: "inset 0 -1px 0 0 rgba(0, 0, 0, 0.1)",
        "sticky-dark": "inset 0 -1px 0 0 rgba(255, 255, 255, 0.1)",
        "feature-2": "0px 10px 40px rgba(48, 86, 211, 0.12)",
        submit: "0px 5px 20px rgba(4, 10, 34, 0.1)",
        "submit-dark": "0px 5px 20px rgba(4, 10, 34, 0.1)",
        btn: "0px 1px 2px rgba(4, 10, 34, 0.15)",
        "btn-hover": "0px 1px 2px rgba(0, 0, 0, 0.15)",
        "btn-light": "0px 1px 2px rgba(0, 0, 0, 0.1)",
      },
      dropShadow: {
        three: "0px 5px 15px rgba(6, 8, 15, 0.05)",
      },
    },
  },
  plugins: [],
};
