/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkGreen: '#1A2C2C', 
        lightGray: '#F5F5F5', 
        beige: '#D4B89B',     
      },
    },
  },
  plugins: [],
}