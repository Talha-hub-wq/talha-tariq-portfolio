/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFFBF7',
        beige: {
          50: '#FAF7F2',
          100: '#F5F0E8',
          200: '#EDE6D6',
          300: '#E8DFD0',
        },
        brown: {
          50: '#F7F3EE',
          100: '#EBE0D4',
          200: '#D4C4B0',
          300: '#B8956A',
          400: '#8B6F47',
          500: '#6B5344',
          600: '#5C4033',
          700: '#4A3329',
        },
        stone: {
          150: '#F0EDE8',
          250: '#E8E4DE',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 4px 24px rgba(92, 64, 51, 0.08)',
        card: '0 8px 32px rgba(92, 64, 51, 0.12)',
        float: '0 20px 60px rgba(92, 64, 51, 0.15)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
