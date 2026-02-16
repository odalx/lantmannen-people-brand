/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'lm-green': '#23a73f',
        'lm-green-dark': '#1a7a2e',
        'lm-green-light': '#8BC53F',
        'lm-grey': '#5F6062',
        'lm-beige': '#F5F0EA',
        'lm-white': '#ffffff',
        'lm-black': '#000000',
      },
      fontFamily: {
        serif: ['LM Serif', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['LM Sans', 'Inter', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
