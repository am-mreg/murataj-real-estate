/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          900: '#013220',
          700: '#0b5a3a'
        },
        navy: {
          900: '#021a40',
          700: '#0b2a5a'
        },
        cream: '#f7f3ec',
        gold: '#bfa06a'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
}
