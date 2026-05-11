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
          50: '#fef3e2',
          100: '#fde5b8',
          200: '#fbd18a',
          300: '#f9b84f',
          400: '#f7a020',
          500: '#e8890a',
          600: '#cc6b05',
          700: '#a34b07',
          800: '#853a0e',
          900: '#713112',
          950: '#411806',
        },
        dark: {
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
          600: '#475569',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
