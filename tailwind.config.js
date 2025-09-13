/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",     // all your component files
  ],
  theme: {
    extend: {
      colors: {
        'dark-1': '#121212',
        'dark-2': '#1e1e1e',
        'dark-3': '#2a2a2a',
        'dark-4': '#333333',
        'light-1': '#ffffff',
        'light-4': '#cccccc',
        'primary-500': '#6C63FF',
        'red': '#ef4444',
        'violetCustom': '#9a93f9',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [import("tailwindcss-animate")],
}