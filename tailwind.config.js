/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Cinzel', 'serif'],
        body: ['"Crimson Text"', 'Georgia', 'serif'],
      },
      colors: {
        gold: { DEFAULT: '#c8a84b', light: '#f0d080', dim: 'rgba(200,168,75,0.4)' },
        ink: { DEFAULT: '#0d1117', deep: '#080c10' },
      },
    },
  },
  plugins: [],
};