/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <-- THIS IS THE MOST IMPORTANT LINE
  ],
  theme: {
    extend: {
      colors: {
        brandYellow: '#FDE047',
        brandGreen: '#D1FAE5',
        customTextColor: '#1A1A1A', 
      }
    },
  },
  plugins: [],
}