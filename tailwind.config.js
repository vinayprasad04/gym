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
        // Muscle Build brand
        ink: { DEFAULT: '#0B0B0C', 2: '#141416', 3: '#1C1C1F', line: '#2A2A2E' },
        // Blood red: DEFAULT for filled surfaces (white text on top),
        // light for red text on the dark background (readable at small sizes).
        blood: { DEFAULT: '#B5121B', dark: '#8A0E15', light: '#E8323A' },
        bone: '#F3F1EA',
        // Used by the member/admin pages
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        secondary: {
          500: '#6b7280',
          600: '#4b5563',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};
