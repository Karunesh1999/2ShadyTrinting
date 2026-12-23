/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#D92332',
          'red-dark': '#A71925',
          black: '#111111',
          charcoal: '#292929',
          bg: '#F7F7F5',
          surface: '#FFFFFF',
          border: '#E8E8E6',
          muted: '#777777',
          success: '#198754',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        hero: '20px',
        btn: '14px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(17, 17, 17, 0.04)',
        'card-hover': '0 6px 20px rgba(17, 17, 17, 0.08)',
        nav: '0 -4px 20px rgba(17, 17, 17, 0.06)',
        button: '0 4px 14px rgba(217, 35, 50, 0.28)',
      },
    },
  },
  plugins: [],
};
