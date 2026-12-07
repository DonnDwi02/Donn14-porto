/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111214',
        surface: '#17191c',
        accent: '#d0a48a',
      },
    },
  },
  plugins: [],
}
