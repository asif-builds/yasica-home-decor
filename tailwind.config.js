/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#3A2C23",
          tan: "#A67C65",
          coffee: "#6C3E2A",
          gold: "#FFCC00",
          cream: "#E8DEC9",
          light: "#f5efe6",
        },
      },
      height: {
        15: "3.75rem",
      },
    },
  },
  plugins: [],
};
