/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        filmelo: {
          emerald: '#08383a',
          neon: '#cfff4a',
          pink: '#ff4da6',
          dark: '#09090b',
          card: '#112224',
          text: '#e4e4e7',
          muted: '#8da8a9'
        }
      },
      fontFamily: {
        sans: ['Alexandria', 'sans-serif'],
        display: ['"Neue Montreal"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
