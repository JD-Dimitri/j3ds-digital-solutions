import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'jd-black':   '#030712',
        'jd-dark':    '#0a0f1a',
        'jd-surface': '#0f172a',
        'jd-card':    '#1e293b',
        'jd-border':  'rgba(34,211,238,0.12)',
        'jd-cyan':    '#22d3ee',
        'jd-green':   '#10b981',
        'jd-green-d': '#059669',
        'jd-slate':   '#94a3b8',
        'jd-white':   '#f0f9ff',
      },
      fontFamily: {
        sans:  ['Inter', 'system-ui', 'sans-serif'],
        mono:  ['JetBrains Mono', 'monospace'],
        title: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      animation: {
        'glow-pulse':   'glowPulse 3s ease-in-out infinite',
        'float':        'float 6s ease-in-out infinite',
        'scan':         'scan 3s linear infinite',
        'neon-flicker': 'neonFlicker 4s ease-in-out infinite',
      },
      keyframes: {
        glowPulse: {
          '0%,100%': { boxShadow: '0 0 20px rgba(34,211,238,0.2)' },
          '50%':     { boxShadow: '0 0 50px rgba(34,211,238,0.6), 0 0 100px rgba(34,211,238,0.2)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%':     { transform: 'translateY(-14px) rotate(1deg)' },
        },
        scan: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        neonFlicker: {
          '0%,19%,21%,23%,25%,100%': { opacity: '1' },
          '20%,22%,24%':             { opacity: '0.4' },
        },
      },
      backgroundImage: {
        'grid-cyan': `
          linear-gradient(rgba(34,211,238,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(34,211,238,0.04) 1px, transparent 1px)
        `,
      },
      backgroundSize: { 'grid': '64px 64px' },
      backdropBlur: { xs: '2px' },
    },
  },
  plugins: [],
} satisfies Config
