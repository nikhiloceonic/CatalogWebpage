/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdfbf7',
          100: '#f9f5eb',
          200: '#f2e6c8',
          300: '#e8d4a0',
          400: '#dbb968',
          500: '#d4a853',
          600: '#c69240',
          700: '#a67735',
          800: '#886030',
          900: '#6f4e29',
        },
        wine: {
          50: '#fdf4f5',
          100: '#fbe8eb',
          200: '#f6d5da',
          300: '#eeb3bd',
          400: '#e38699',
          500: '#d35a77',
          600: '#be3d5f',
          700: '#9f2d4d',
          800: '#862844',
          900: '#72263f',
        },
      },
    },
  },
  plugins: [],
}
