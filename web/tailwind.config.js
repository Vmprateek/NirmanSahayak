/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#FFB703', light: '#FFF1CD', dark: '#E5A400' },
        navy: { DEFAULT: '#12223B', 700: '#1C2F4F' },
        card: '#F8F8F8',
        muted: '#7A7A7A',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        dm: ['"DM Sans"', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      maxWidth: { page: '1184px' },
    },
  },
  plugins: [],
}
