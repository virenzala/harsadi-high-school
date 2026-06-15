/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f7fa',
          100: '#e4ebf3',
          200: '#c2d4e7',
          300: '#90b2d5',
          400: '#588bc0',
          550: '#1e3a8a', // Custom deep blue for educational theme
          500: '#386fa4',
          600: '#2a557f',
          700: '#204162',
          800: '#172e47',
          900: '#0f1e2f',
          950: '#0a1420',
        },
        accent: {
          50: '#faf8f5',
          100: '#f3ece3',
          200: '#e6d5c1',
          300: '#d5b995',
          400: '#c09867',
          500: '#a37542',
          600: '#835a31',
          700: '#644324',
          800: '#482f1b',
          900: '#301f11',
          950: '#20140b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
