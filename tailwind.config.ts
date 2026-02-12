import type { Config } from 'tailwindcss'

export default {
  content: [
    './app.vue',
    './components/**/*.{vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{ts,js}',
    './stores/**/*.{ts,js}'
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0B0E14',
          900: '#111827',
          700: '#334155'
        },
        mist: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0'
        },
        brand: {
          900: '#1E1B4B',
          800: '#312E81',
          700: '#4338CA',
          600: '#4F46E5',
          500: '#6366F1',
          200: '#C7D2FE'
        },
        accent: {
          500: '#14B8A6',
          400: '#2DD4BF'
        }
      },
      fontFamily: {
        display: ['"Sora"', 'ui-sans-serif', 'system-ui'],
        body: ['"Sora"', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        soft: '0 20px 40px rgba(15, 23, 42, 0.12)',
        glow: '0 0 0 1px rgba(99, 102, 241, 0.25), 0 10px 25px rgba(99, 102, 241, 0.2)'
      }
    }
  },
  plugins: []
} satisfies Config
