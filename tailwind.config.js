/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,ts}', // Angular HTML and TS files
  ],
  safelist: [
    'text-pink-600',
    'text-blue-600',
    'text-yellow-600',
    'text-gray-600',
    'from-pink-200', 'to-pink-400',
    'from-blue-200', 'to-blue-400',
    'from-yellow-200', 'to-yellow-400',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};