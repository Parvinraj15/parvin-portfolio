/** @type {import('tailwindcss').Config} */
export default {
  safelist: [
    'text-accent', 'text-accent-purple', 'bg-accent/10', 'bg-accent-purple/10',
    { pattern: /bg-(accent|accent-purple)\//, variants: [] },
    { pattern: /text-(accent|accent-purple)/,  variants: [] },
  ],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:          '#080B12',
        secondary:        '#101521',
        card:             '#151C2B',
        accent:           '#00D4FF',
        'accent-purple':  '#7C5CFC',
        'text-main':      '#FFFFFF',
        'text-secondary': '#A0AAB8',
      },
      fontFamily: {
        'outfit':  ['Outfit', 'sans-serif'],
        'jakarta': ['Plus Jakarta Sans', 'sans-serif'],
        'code':    ['Fira Code', 'monospace'],
        // Legacy aliases kept for components that still use them
        'inter':   ['Plus Jakarta Sans', 'sans-serif'],
        'space':   ['Outfit', 'sans-serif'],
        'sora':    ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
