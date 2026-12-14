/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gh: {
          bg:      '#07071a',
          surface: '#0f0f2d',
          card:    '#13133a',
          border:  '#1e1e4a',
          text:    '#e2e8f8',
          muted:   '#7b82b0',
          blue:    '#60a5fa',
          cyan:    '#22d3ee',
          green:   '#4ade80',
          orange:  '#fb923c',
          purple:  '#a78bfa',
          pink:    '#f472b6',
          red:     '#f87171',
          yellow:  '#fbbf24',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"SFMono-Regular"', 'Consolas', 'monospace'],
      },
      backgroundImage: {
        'glow-blue':   'radial-gradient(circle at center, rgba(96,165,250,0.15) 0%, transparent 70%)',
        'glow-purple': 'radial-gradient(circle at center, rgba(167,139,250,0.15) 0%, transparent 70%)',
        'hero-mesh':   'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(96,165,250,0.18) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 80% 50%, rgba(167,139,250,0.12) 0%, transparent 60%)',
      },
      boxShadow: {
        'neon-blue':   '0 0 20px rgba(96,165,250,0.25), 0 0 40px rgba(96,165,250,0.1)',
        'neon-purple': '0 0 20px rgba(167,139,250,0.25), 0 0 40px rgba(167,139,250,0.1)',
        'neon-green':  '0 0 20px rgba(74,222,128,0.25)',
        'card':        '0 4px 24px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.04) inset',
        'card-hover':  '0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(96,165,250,0.2)',
      },
      animation: {
        'float':      'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'slide-up':   'slideUp 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in':    'fadeIn 0.3s ease forwards',
        'shimmer':    'shimmer 2s linear infinite',
        'spin-slow':  'spin 8s linear infinite',
      },
      keyframes: {
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        glowPulse:  { '0%,100%': { opacity: '0.6' }, '50%': { opacity: '1' } },
        slideUp:    { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:     { from: { opacity: '0' }, to: { opacity: '1' } },
        shimmer:    { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [],
}
