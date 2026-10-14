/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#136F63', dark: '#0D5249', light: '#E2F1EE' },
        ink: '#152322',
        muted: '#6A7A78',
        page: '#F6F8F8',
        line: '#DEE5E4',
        success: '#1E7F4D',
        warning: '#B7791F',
        danger: '#B4322B',
        info: '#3B6FA8',
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
