/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdfbf7',
          100: '#faf5e8',
          200: '#f4e8c6',
          300: '#eed89f',
          400: '#e5be68',
          500: '#d4a03c',
          600: '#b8832a',
          700: '#996724',
          800: '#7d5222',
          900: '#684420',
        },
      },
    },
  },
  plugins: [],
}
