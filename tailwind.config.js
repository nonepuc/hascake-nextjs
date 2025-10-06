/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#FDF6E3',
        'warm-beige': '#F5E6D3',
        'soft-pink': '#F4E4E4',
        'rose-gold': '#E8B4B8',
        'dusty-rose': '#D4A5A5',
        'warm-white': '#FEFCF7',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'card': '0 8px 30px rgba(0, 0, 0, 0.12)',
        'hover': '0 20px 40px rgba(0, 0, 0, 0.15)',
      }
    }
  },
  plugins: [],
}
