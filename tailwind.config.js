/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        blob:{
          '0%': { transform: 'scale(1)'},
          '33%': { transform: 'scale(1.2)'},
          '66%': { transform: 'scale(0.8)'},
          '100%': { transform: 'scale(1)'},
        },
      },
      animation: {
        blob: 'blob 7s infinite',
      },
      backgroundImage: {
                 "skills-gradient":
                                   "linear-gradient(180deg, #0a0118 0%, #0b0123 50%, #10002b 100%)",
      }
    },
  },
  plugins: [],
}
