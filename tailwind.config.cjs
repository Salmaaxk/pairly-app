/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        'pairly-cream': '#FFFDE8',
        'pairly-navy': '#153C5A',
        'pairly-green': '#1E5945',
        'pairly-card': '#FAF9F5',
        'pairly-border': '#E6EEF3',
        'pairly-mint': '#D8E8DD',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Open Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 18px 45px rgba(15,23,42,0.08)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};