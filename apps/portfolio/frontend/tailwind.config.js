/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold:    '#C9A84C',
        'gold-light': '#E8C97A',
        'gold-dark':  '#8B6914',
        navy:    '#080E1A',
        'navy-mid':     '#0C1525',
        'navy-surface': '#101C30',
        'navy-card':    '#152035',
        slate:   '#8A9BB8',
        'slate-light': '#B8C5D6',
        cream:   '#EEF2F8',
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      animation: {
        'gold-pulse': 'goldPulse 3s ease-in-out infinite',
        'float':      'float 6s ease-in-out infinite',
        'shimmer':    'shimmer 2.5s linear infinite',
      },
      keyframes: {
        goldPulse: {
          '0%,100%': { boxShadow: '0 0 20px rgba(201,168,76,0.15)' },
          '50%':     { boxShadow: '0 0 50px rgba(201,168,76,0.4)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
}
