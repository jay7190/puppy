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
          100: '#FFFDF8', // Brand primary cream background
          200: '#F9F5EB',
          300: '#F2EBDB',
          400: '#E5DAC4',
        },
        apricot: {
          50: '#FDF7F2',
          100: '#FAECE2',
          200: '#F5DAC8',
          300: '#EFC3A7',
          400: '#E8A682',
          500: '#DE885B', // Soft apricot accent
          600: '#C76A3D',
          700: '#A24E2A',
        },
        brown: {
          50: '#F7F4F2',
          100: '#EDE6E1',
          200: '#DACDC4',
          300: '#BFA89A',
          400: '#9E806F',
          500: '#7A5E4E',
          600: '#5F4638',
          700: '#483428',
          800: '#35251C',
          900: '#2A1E17', // Deep brown text for high AA contrast
        },
        cta: {
          500: '#D95C26', // Bold warm energetic CTA
          600: '#C04A18',
          700: '#9F390E',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(42, 30, 23, 0.06), 0 2px 6px -1px rgba(42, 30, 23, 0.04)',
        'soft-hover': '0 12px 30px -4px rgba(42, 30, 23, 0.12), 0 4px 10px -2px rgba(42, 30, 23, 0.06)',
      }
    },
  },
  plugins: [],
}
