module.exports = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#ecfdf5', 500: '#10b981', 700: '#047857' },
        orangeSoft: '#fb923c'
      },
      boxShadow: { soft: '0 18px 60px rgba(15,23,42,.08)' }
    }
  },
  plugins: []
};
