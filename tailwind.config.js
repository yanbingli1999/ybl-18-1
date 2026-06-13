/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        cream: {
          50: "#FFFDF8",
          100: "#FFF8F0",
          200: "#FFEFE0",
        },
        orange: {
          light: "#FFD4B3",
          DEFAULT: "#FFB380",
          dark: "#FF8C47",
        },
        pink: {
          cat: "#FF9DB8",
          dark: "#FF6B93",
        },
        mint: {
          DEFAULT: "#8DE0B0",
          dark: "#5ED18E",
        },
        sky: {
          soft: "#A8D8F0",
        },
      },
      fontFamily: {
        display: ['"ZCOOL KuaiLe"', 'cursive'],
        body: ['"Nunito"', 'sans-serif'],
      },
      borderRadius: {
        'cat': '16px',
        'pill': '999px',
      },
      boxShadow: {
        'cat': '0 4px 20px rgba(255, 179, 128, 0.25)',
        'cat-lg': '0 8px 32px rgba(255, 179, 128, 0.35)',
        'cat-inset': 'inset 0 2px 4px rgba(0, 0, 0, 0.05)',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'wiggle': 'wiggle 0.5s ease-in-out infinite',
        'shake': 'shake 0.5s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'pop-in': 'popIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(255, 179, 128, 0.4)' },
          '50%': { boxShadow: '0 0 24px rgba(255, 179, 128, 0.8)' },
        },
        popIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
