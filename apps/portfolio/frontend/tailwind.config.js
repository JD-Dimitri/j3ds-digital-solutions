/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Couleurs pilotées par le thème actif (voir src/index.css, blocs [data-theme])
        gold:    'rgb(var(--gold-rgb) / <alpha-value>)',
        'gold-light': 'rgb(var(--gold-light-rgb) / <alpha-value>)',
        'gold-dark':  'rgb(var(--gold-dark-rgb) / <alpha-value>)',
        navy:    'rgb(var(--navy-rgb) / <alpha-value>)',
        'navy-mid':     'rgb(var(--navy-mid-rgb) / <alpha-value>)',
        'navy-surface': 'rgb(var(--navy-surface-rgb) / <alpha-value>)',
        'navy-card':    'rgb(var(--navy-card-rgb) / <alpha-value>)',
        slate:   'rgb(var(--slate-rgb) / <alpha-value>)',
        'slate-light': 'rgb(var(--slate-light-rgb) / <alpha-value>)',
        cream:   'rgb(var(--white-rgb) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        head: ['var(--font-head)'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      animation: {
        'gold-pulse': 'goldPulse 3s ease-in-out infinite',
        'float':      'float 6s ease-in-out infinite',
        'shimmer':    'shimmer 2.5s linear infinite',
      },
      keyframes: {
        goldPulse: {
          '0%,100%': { boxShadow: '0 0 20px rgb(var(--gold-rgb) / 0.15)' },
          '50%':     { boxShadow: '0 0 50px rgb(var(--gold-rgb) / 0.4)' },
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
