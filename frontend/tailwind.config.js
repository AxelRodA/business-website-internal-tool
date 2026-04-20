/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#101820',
        steel: '#34434f',
        mist: '#eef2f4',
        field: '#f8faf9',
        copper: '#b86e35',
        pine: '#1d4d45',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(16, 24, 32, 0.10)',
      },
    },
  },
  plugins: [],
};
