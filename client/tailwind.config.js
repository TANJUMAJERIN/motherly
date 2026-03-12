/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: '#ee7878',
        'primary-dark': '#d96c6c',
        secondary: '#ffb3b3',
        'bg-light': '#fff5f5',
        'border-color': '#ffd9d9',
      },
      boxShadow: {
        'soft': '0 4px 6px rgba(238, 120, 120, 0.1)',
        'softlg': '0 10px 30px rgba(238, 120, 120, 0.15)',
      },
    },
  },
  plugins: [],
}
