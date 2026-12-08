/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ivory: '#F6F3EC', beige: '#E6E8DD', charcoal: '#1E2420', muted: '#646A61', accent: '#B4643F', line: '#D5D8CB', forest: '#2C3A30', sage: '#A9B49A' },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Iowan Old Style"', '"Palatino Linotype"', 'Palatino', 'Georgia', 'serif'],
        sans: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { label: '0.18em' },
    },
  },
  plugins: [],
}
