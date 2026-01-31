/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0400ff",
        "primary-dark": "#070754",
        "primary-light": "#e4e8ff",
        fage: "#e81234",
        "fage-yellow": "#efef77",
      },
      fontFamily: {
        anek: ['"Anek Bangla"', "sans-serif"],
        hanna: ['"BMHANNAPro"', "sans-serif"],
        gothic: ['"GothicA1"', "sans-serif"],
        nanum: ['"NanumSquare"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
