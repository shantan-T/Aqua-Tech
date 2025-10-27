/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hero-deep': '#0D47A1',
        'hero-mid': '#1E88E5', 
        'hero-teal': '#06B6D4',
        'cta-start': '#1762E6',
        'cta-end': '#0DB7D4',
        'body-dark': '#0F172A',
        'muted-gray': '#6B7280',
        'whatsapp': '#25D366',
        'floating-call': '#1E90FF',
        // Aqua Technologies Brand Colors
        'aqua': {
          'blue': '#00BFFF',
          'green': '#00A859',
          'dark': '#1C1C1C',
          'light': '#F0F9FF',
          'primary': '#0EA5E9',
          'secondary': '#06B6D4'
        }
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}