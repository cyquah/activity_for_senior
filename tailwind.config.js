/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'senior-blue': '#0047AB',
        'senior-charcoal': '#1A202C',
        'senior-cream': '#FDFCF0',
        'senior-accent': '#FFD700',
      },
      fontSize: {
        'senior-body': '1.25rem', // 20px
        'senior-title': '2.5rem', // 40px
      },
      spacing: {
        'senior-btn': '1.5rem',
      }
    },
  },
  plugins: [],
}
