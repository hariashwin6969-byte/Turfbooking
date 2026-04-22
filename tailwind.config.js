/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0a0a0a',
          glass: 'rgba(255, 255, 255, 0.05)',
          neon: '#00ff88', // Electric Green
          blue: '#00d4ff', // Electric Blue
          gold: '#ffd700', // Premium Gold
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #00ff8855 0deg, #00d4ff55 180deg, #00ff8855 360deg)',
      }
    },
  },
  plugins: [],
}
