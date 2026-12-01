/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'media',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#030712',
          charcoal: '#0b0f19',
        },
        charcoal: '#0f172a',
        foreground: {
          DEFAULT: '#f8fafc',
          muted: '#94a3b8',
        },
        muted: {
          foreground: '#94a3b8',
        },
        accent: {
          DEFAULT: '#8b5cf6',
          foreground: '#ffffff',
        },
        border: 'rgba(255, 255, 255, 0.1)',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
    },
  },
  plugins: [],
};