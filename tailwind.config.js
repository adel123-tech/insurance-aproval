/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fra: {
          navy: "#0F2440",
          gold: "#C9A86A",
          blue: "#1E4A7A",
          light: "#F4F7FA",
          accent: "#0EA5E9"
        }
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif']
      }
    },
  },
  plugins: [],
}
