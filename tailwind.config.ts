import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#0a0e27',
          900: '#1a1f3a',
          800: '#1a1f3a',
        },
        pink: {
          500: '#ff006e',
          600: '#ff006e',
        },
        yellow: {
          400: '#ffd60a',
          500: '#ffd60a',
        },
        cyan: {
          400: '#00f5ff',
          500: '#00f5ff',
        },
        lime: {
          400: '#00ff41',
          500: '#00ff41',
        },
        purple: {
          600: '#b537f2',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 0, 110, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 0, 110, 0.8)' },
        },
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
      },
    },
  },
  plugins: [],
};

export default config;
