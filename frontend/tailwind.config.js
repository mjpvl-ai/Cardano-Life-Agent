/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0033AD", // Cardano Blue
        secondary: "#0D1E30", // Dark Blue
        accent: "#1CC1D0", // Teal
      }
    },
  },
  plugins: [],
}
