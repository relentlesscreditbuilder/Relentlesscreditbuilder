/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0b1220',
        'navy-light': '#16213a',
        green: '#16a34a',
        'green-light': '#22c55e',
      },
      spacing: {
        18: '4.5rem',
      },
    },
  },
  plugins: [],
};
