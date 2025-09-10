/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#100E17',
        'dark-card': '#1E192B',
        'dark-purple': '#2C2541',
        'brand-purple': '#8A2BE2',
        'light-purple': '#A076F9',
        'status-approved': '#34D399',
        'status-pending': '#FBBF24',
        'status-rejected': '#F87171',
        'light-text': '#D1D5DB',
        'dark-text': '#9CA3AF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

