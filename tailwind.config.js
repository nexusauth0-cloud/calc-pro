/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        calc: {
          bg: 'var(--calc-bg)',
          surface: 'var(--calc-surface)',
          primary: 'var(--calc-primary)',
          secondary: 'var(--calc-secondary)',
          accent: 'var(--calc-accent)',
          text: 'var(--calc-text)',
          textSec: 'var(--calc-text-sec)',
          op: 'var(--calc-op)',
          num: 'var(--calc-num)',
          func: 'var(--calc-func)',
          eq: 'var(--calc-eq)',
          del: 'var(--calc-del)',
          memory: 'var(--calc-memory)'
        }
      },
      animation: {
        'press': 'press 0.15s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
        'pulse-once': 'pulseOnce 0.4s ease-out',
        'bounce-in': 'bounceIn 0.3s ease-out'
      },
      keyframes: {
        press: { '0%, 100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(0.92)' } },
        slideUp: { from: { transform: 'translateY(10px)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        pulseOnce: { '0%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.05)' }, '100%': { transform: 'scale(1)' } },
        bounceIn: { '0%': { transform: 'scale(0.3)', opacity: '0' }, '50%': { transform: 'scale(1.05)' }, '70%': { transform: 'scale(0.9)' }, '100%': { transform: 'scale(1)', opacity: '1' } }
      }
    }
  },
  plugins: []
};
