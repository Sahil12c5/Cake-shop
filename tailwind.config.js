/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brownie: {
          header: '#3b2219',
          headerDark: '#2d180f',
          yellow: '#f5b335',
          yellowHover: '#e09f25',
          cream: '#faf7f2',
          textDark: '#3b2219',
          border: '#e4e4e7',
        }
      },
      fontFamily: {
        handwriting: ['"Caveat"', 'cursive', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card-clean': '0 4px 20px -2px rgba(59, 34, 25, 0.05)',
        'card-hover': '0 12px 30px -4px rgba(59, 34, 25, 0.12)',
      }
    },
  },
  plugins: [],
}
