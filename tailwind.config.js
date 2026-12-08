/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        biz: {
          yellow: "#F2E206",
          lemon: "#FFF01F",
          darkYellow: "#D4BE2A",
          shadowYellow: "#8C7D08",
          pink: "#E82688",
          orange: "#F0AF23",
          red: "#E52E2E",
          black: "#0A0A0A",
          dark: "#0D0D0D",
          surface: "#121212",
          card: "#161616",
          border: "#262626"
        }
      },
      fontFamily: {
        cover: ['"Montserrat"', 'sans-serif'],
        condensed: ['"Anton"', '"Impact"', '"Arial Narrow Bold"', 'sans-serif'],
        headline: ['"Baloo 2"', '"Poppins"', 'sans-serif'],
        nav: ['"Space Grotesk"', '"Poppins"', 'sans-serif'],
        sans: ['"Poppins"', '"Inter"', 'sans-serif'],
        display: ['"Poppins"', 'sans-serif'],
        serifDisplay: ['"Times New Roman"', 'serif'],
        lobster: ['"Lobster Two"', 'cursive'],
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      }
    },
  },
  plugins: [],
}
