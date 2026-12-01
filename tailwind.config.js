/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cosmic: {
          950: '#05020a',
          900: '#0a0414',
          850: '#0f051d',
          800: '#140728',
          700: '#1e0c38',
          600: '#2b104f',
        },
        violet: {
          glow: '#a855f7',
          neon: '#8b5cf6',
          deep: '#4c1d95',
        }
      },
      fontFamily: {
        sans: ['"Outfit"', '"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
        syne: ['"Syne"', 'sans-serif'],
        heading: ['"Outfit"', 'sans-serif'],
        mono: ['"Plus Jakarta Sans"', 'sans-serif'],
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      boxShadow: {
        'violet-glow-sm': '0 0 15px rgba(139, 92, 246, 0.25)',
        'violet-glow-md': '0 0 30px rgba(139, 92, 246, 0.35)',
        'violet-glow-lg': '0 0 50px rgba(168, 85, 247, 0.45)',
        'violet-card': '0 10px 40px -10px rgba(139, 92, 246, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}