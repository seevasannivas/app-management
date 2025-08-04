/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      colors: {
        'cyprus': {
          600: '#004E41',
          700: '#003142'
        }
      },
    },
  },
  plugins: [],
}
