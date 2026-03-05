/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          light: '#9E4F68',
          DEFAULT: '#7C3D52',
          dark: '#5E2D3E',
        },
        'near-black': '#1A1118',
        cream: {
          50:  '#FFFDF9',
          100: '#FAF8F5',
          200: '#F0EDE8',
          300: '#E5E0D9',
        },
        warm: {
          500: '#8A7E78',
          700: '#4A4240',
        }
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        heading: ['"DM Serif Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'Helvetica Neue', 'sans-serif'],
      },
      animation: {
        'marquee':   'marquee 22s linear infinite',
        'fade-up':   'fadeUp 0.6s ease both',
        'fade-in':   'fadeIn 0.5s ease both',
        'scale-in':  'scaleIn 0.4s ease both',
        'slide-left':'slideLeft 0.5s ease both',
      },
      keyframes: {
        marquee:    { '0%': { transform: 'translateX(0%)' }, '100%': { transform: 'translateX(-50%)' } },
        fadeUp:     { '0%': { opacity:'0', transform:'translateY(24px)' }, '100%': { opacity:'1', transform:'translateY(0)' } },
        fadeIn:     { '0%': { opacity:'0' }, '100%': { opacity:'1' } },
        scaleIn:    { '0%': { opacity:'0', transform:'scale(0.95)' }, '100%': { opacity:'1', transform:'scale(1)' } },
        slideLeft:  { '0%': { opacity:'0', transform:'translateX(20px)' }, '100%': { opacity:'1', transform:'translateX(0)' } },
      },
    },
  },
  plugins: [],
}
