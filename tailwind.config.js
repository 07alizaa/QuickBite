// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'accent-orange': '#F97316',       // orange-500
        'light-orange-bg': '#FFF7ED',     // orange-50
        'primary-text': '#1E1E1E',        // gray-900
        'subtext': '#6B7280',             // gray-500
        'card-bg': '#FFFFFF',             // white
        'ratings-green': '#22C55E',       // green-500
        'star-orange': '#FACC15',         // yellow-400
      },
    },
  },
  plugins: [],
}
