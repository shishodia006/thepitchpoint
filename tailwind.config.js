/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"]
      },
      colors: {
        brand: {
          dark: "#261441",
          purple: "#301955",
          light: "#4b2a85",
          yellow: "#f1c40f",
          yellowHover: "#d4ac0d"
        }
      }
    }
  },
  plugins: []
};
