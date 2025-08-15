/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        // Slide in / Fade in
        slideInLeft: {
          '0%': { opacity: 0, transform: 'translateX(-100px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: 0, transform: 'translateX(100px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        slideInTop: {
          '0%': { opacity: 0, transform: 'translateY(-100px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        slideInBottom: {
          '0%': { opacity: 0, transform: 'translateY(100px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },

        // Infinite slide animations
        slideRight: {
          '0%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(50px)' },
          '100%': { transform: 'translateX(0px)' },
        },
        slidetop: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-30px)' },
          '100%': { transform: 'translateY(0px)' },
        },
        slideleft: {
          '0%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(-50px)' },
          '100%': { transform: 'translateX(0px)' },
        },
        slideUpDown: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(30px)' },
          '100%': { transform: 'translateY(0px)' },
        },
      },
      animation: {
        // Slide in / Fade in
        slideInLeft: 'slideInLeft 1s ease-out forwards',
        slideInRight: 'slideInRight 1s ease-out forwards',
        slideInTop: 'slideInTop 1s ease-out forwards',
        slideInBottom: 'slideInBottom 1s ease-out forwards',

        // Infinite slide
        slideRight: 'slideRight 2s ease-in-out infinite',
        slideleft: 'slideleft 2s ease-in-out infinite',
        slidetop: 'slidetop 2s ease-in-out infinite',
        slideUpDown: 'slideUpDown 1s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
