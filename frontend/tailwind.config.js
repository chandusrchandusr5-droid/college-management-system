/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6",
        secondary: "#8b5cf6",
        accent: "#ec4899",
      },
      boxShadow: {
        premium: "0 10px 40px rgba(0, 0, 0, 0.1)",
      }
    },
  },
  plugins: [],
}
