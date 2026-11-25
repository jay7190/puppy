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
          50: '#FBF8F1',
          100: '#F6EEDC',
          200: '#ECDCB8',
          300: '#E1C790',
          400: '#D5B067',
          500: '#C79A42', // Signature Dubai Luxury Gold
          600: '#A97C2D',
          700: '#845D1F',
          800: '#644419',
          900: '#472F12',
        },
        sand: {
          50: '#FAF8F5',
          100: '#F4EFEA',
          200: '#E7DFD5',
          300: '#D6C9B9',
          800: '#2A2521',
          900: '#1A1715',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
}
