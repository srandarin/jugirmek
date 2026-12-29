/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        volt: {
          DEFAULT: '#B8FF00',
          dark: '#9EE000',
          muted: '#E8FFB0',
        },
        blaze: {
          DEFAULT: '#FF4D00',
          dark: '#E04300',
          light: '#FFF0EB',
        },
        graphite: {
          DEFAULT: '#111827',
          950: '#090D16',
          900: '#111827',
          800: '#1F2937',
          700: '#374151',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Montserrat', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'volt': '0 10px 30px -10px rgba(184, 255, 0, 0.45)',
        'blaze': '0 10px 30px -10px rgba(255, 77, 0, 0.35)',
        'card': '0 4px 24px -4px rgba(17, 24, 39, 0.06)',
      },
    },
  },
  plugins: [],
};
