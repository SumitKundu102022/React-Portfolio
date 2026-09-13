/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  extend: {
    animation: {
      "slide-down": "slideDown 0.6s ease-out forwards",
    },
    keyframes: {
      slideDown: {
        "0%": { transform: "translateY(-100%)", opacity: "0" },
        "100%": { transform: "translateY(0)", opacity: "1" },
      },
    },
  },
  theme: {
    extend: {
      keyframes: {
        toastIn: {
          "0%": {
            opacity: "0",
            transform: "translate(-50%, 30px)",
          },
          "100%": {
            opacity: "1",
            transform: "translate(-50%, 0)",
          },
        },
      },

      animation: {
        toastIn: "toastIn 0.5s ease-out",
      },
    },
  },
  plugins: [],
};
