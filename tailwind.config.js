/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ------ Text & Background Colors
      colors: {
        'primary'   : '#FDBB57',
        'secondary' : '#FFD687',
        'thirdly'   : '#FEECC8',
        'forthly'   : '#CFA485',
      },
    },
    // ------ Container
    container: {
      center: true,
    },
    // ------ Font Family
    fontFamily: {
      'poppins'           : ["Poppins", "sans-serif"],
      'frank-ruhl-libre'  : ["Frank Ruhl Libre", "serif"],
      'podkova'           : ["Podkova", "serif"],
    }
  },
  plugins: [],
}