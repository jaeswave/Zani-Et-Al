/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'retro-orange':  '#F4622A',
        'retro-purple':  '#6B2FA0',
        'retro-yellow':  '#F5C518',
        'near-black':    '#0F0A0A',
        'off-white':     '#FDF6EC',
        cream: {
          DEFAULT: '#F5EDD8',
          dark:    '#E8DCC4',
        },
        warm: {
          500: '#9A8A72',
          700: '#5C4A32',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        heading: ['"DM Serif Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'Helvetica Neue', 'sans-serif'],
      },
      animation: {
        'marquee':    'marquee 22s linear infinite',
        'fade-up':    'fadeUp 0.6s ease both',
        'fade-in':    'fadeIn 0.5s ease both',
        'scale-in':   'scaleIn 0.4s ease both',
        'slide-left': 'slideLeft 0.5s ease both',
      },
      keyframes: {
        marquee:   { '0%': { transform: 'translateX(0%)' },   '100%': { transform: 'translateX(-50%)' } },
        fadeUp:    { '0%': { opacity:'0', transform:'translateY(24px)' }, '100%': { opacity:'1', transform:'translateY(0)' } },
        fadeIn:    { '0%': { opacity:'0' }, '100%': { opacity:'1' } },
        scaleIn:   { '0%': { opacity:'0', transform:'scale(0.95)' }, '100%': { opacity:'1', transform:'scale(1)' } },
        slideLeft: { '0%': { opacity:'0', transform:'translateX(20px)' }, '100%': { opacity:'1', transform:'translateX(0)' } },
      },
    },
  },
  plugins: [],
}
