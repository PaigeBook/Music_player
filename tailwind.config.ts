import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cerulean: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C3A66',
          dark: '#0B1E2D',
          primary: '#007BA7',
          secondary: '#0096C7',
          accent: '#48CAE4',
          highlight: '#90E0EF',
        },
      },
      backgroundColor: {
        'player': 'rgba(11, 30, 45, 0.8)',
        'card': 'rgba(30, 58, 80, 0.4)',
        'sidebar': 'rgba(11, 30, 45, 0.95)',
      },
      backdropFilter: {
        'glass': 'blur(10px)',
      },
      animation: {
        'pulse-subtle': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'player-height': '90px',
        'sidebar-width': '300px',
        'sidebar-collapsed': '80px',
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '24px',
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities }: any) {
      addUtilities({
        '.glass-effect': {
          '@apply bg-opacity-10 backdrop-blur-md bg-white border border-opacity-20 border-white': {},
        },
        '.gradient-cerulean': {
          '@apply bg-gradient-to-r from-cerulean-primary to-cerulean-secondary': {},
        },
      });
    }),
  ],
};

export default config;
