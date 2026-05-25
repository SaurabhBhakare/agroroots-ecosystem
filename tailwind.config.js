/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        soil: {
          DEFAULT: '#6B4226',
          light: '#8B5E3C',
          dark: '#4A2D18',
          50: '#F9F3EE',
          100: '#EDD9C8',
        },
        leaf: {
          DEFAULT: '#3D6B4F',
          light: '#5A8C6E',
          dark: '#2A4D38',
          50: '#EEF5F1',
          100: '#C8DDD0',
        },
        cream: {
          DEFAULT: '#F8F4EE',
          light: '#FDFAF6',
          dark: '#EDE6D8',
        },
        gold: {
          DEFAULT: '#C4933F',
          light: '#D4A855',
          dark: '#A67A2E',
          50: '#FDF6E8',
        },
        bark: '#1C1410',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
