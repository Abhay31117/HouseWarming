/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        script: ['MonteCarlo', 'Alex Brush', 'Great Vibes', 'cursive'],
        cormorant: ['Cormorant Garamond', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        ceremony: {
          bg: '#ede6d9',
          brown: '#2f1f14',
          darkbrown: '#3d2b1f',
          gold: '#b3852b',
          goldlight: '#e2c585',
          amber: '#d4a956',
          darkgold: '#9b6f1e',
          olive: '#616d48',
          olivedark: '#525e3c',
        }
      }
    },
  },
  plugins: [],
}
