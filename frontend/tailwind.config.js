/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFFFF',
          100: '#FFFDF8', // Brand primary cream background (exact #FFFDF8)
          200: '#FBF7EE',
          300: '#F5EEDD',
          400: '#EADFC7',
        },
        apricot: {
          50: '#FFFBF5',
          100: '#FFF8ED',
          200: '#FFF1D8',
          300: '#FBE3B4', // Exact wash
          400: '#FFD27F',
          500: '#F2BE6B', // Exact warm golden apricot
          600: '#DBA048',
          700: '#B87E2C',
        },
        brown: {
          50: '#FAF6F3',
          100: '#F2E9E4',
          200: '#E5D6CD',
          300: '#C7AF9F',
          400: '#A48774',
          500: '#846452',
          600: '#684B3B',
          700: '#5A3A28',
          800: '#3E2316',
          900: '#2A170E', // Exact deep cocoa ink (#2A170E)
        },
        cta: {
          500: '#C2622B', // Exact terracotta button (#C2622B)
          600: '#A85220',
          700: '#8E3F15',
        }
      },
      fontFamily: {
        serif: ['Fraunces', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Figtree', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
        hand: ['Shantell Sans', 'Caveat', 'cursive'],
        scrawl: ['Shantell Sans', 'Caveat', 'cursive'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(42, 23, 14, 0.06), 0 2px 6px -1px rgba(42, 23, 14, 0.04)',
        'soft-hover': '0 12px 30px -4px rgba(42, 23, 14, 0.12), 0 4px 10px -2px rgba(42, 23, 14, 0.06)',
      }
    },
  },
  plugins: [],
}
