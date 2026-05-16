/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#E8651A',
          blue: '#0C447C',
          lightBlue: '#E6F1FB',
          lightOrange: '#FAEEDA',
          darkOrange: '#633806',
          darkBlue: '#042C53',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
