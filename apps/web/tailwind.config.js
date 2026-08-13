/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#81FE88',
        surface: '#171d1f',
        canvas: '#000c10',
        muted: '#8d9091',
      },
    },
  },
  plugins: [],
}
