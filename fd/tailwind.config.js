/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: '#F2EDE3',
        blue: '#4848FF',
        dark: '#0A0A0A',
      },
      fontFamily: {
        bebas: ["'Bebas Neue'", 'sans-serif'],
        inter: ["'Inter'", 'sans-serif'],
      },
    },
  },
  plugins: [],
}

