/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'] },
      colors: {
        field: { 950: '#052e16', 900: '#064e3b', 800: '#065f46', 700: '#047857', 500: '#10b981', 300: '#6ee7b7' },
        wheat: { 400: '#facc15', 500: '#eab308' }
      },
      boxShadow: { glow: '0 0 40px rgba(16,185,129,.25)' },
      backgroundImage: { grid: 'linear-gradient(rgba(52,211,153,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.10) 1px, transparent 1px)' }
    }
  },
  plugins: []
};
