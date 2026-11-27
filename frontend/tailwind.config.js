/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        nvi: {
          black: '#0A0C10',
          ink: '#12151C',
          charcoal: '#1A1F2B',
          slate: '#2A3142',
          mist: '#E8ECF4',
          snow: '#F7F9FC',
          white: '#FFFFFF',
          blue: '#1B6BFF',
          'blue-dark': '#0F4FD1',
          'blue-soft': '#D6E4FF',
          muted: '#6B7285',
        },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px rgba(10, 12, 16, 0.08)',
        lift: '0 16px 48px rgba(27, 107, 255, 0.15)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'fade-up-delay': 'fadeUp 0.7s ease-out 0.15s both',
        'fade-up-delay-2': 'fadeUp 0.7s ease-out 0.3s both',
        'fade-in': 'fadeIn 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
