/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0b0f19', // Main background
          800: '#111827', // Sidebar background
          700: '#1f2937', // Panel/Card background
          600: '#374151', // Borders/Dividers
          500: '#4b5563', // Subtext
        },
        gold: {
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
        }
      }
    },
  },
  plugins: [],
}
