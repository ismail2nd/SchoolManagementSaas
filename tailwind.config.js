/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14213d',
        palm: '#087f5b',
        gold: '#f59f00',
        cloud: '#f8fafc'
      },
      boxShadow: {
        soft: '0 18px 45px rgba(20, 33, 61, 0.08)'
      }
    }
  },
  plugins: []
};
