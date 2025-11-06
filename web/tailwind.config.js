/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark theme colors
        'dark-bg': '#0D0D0D',
        'dark-card': '#1C1C1E',
        'dark-border': '#2C2C2E',
        'text-primary': '#FFFFFF',
        'text-secondary': '#E5E5E5',
        'text-muted': '#8E8E93',
        
        // Neon accent colors
        'neon-purple': '#8B5CF6',
        'neon-pink': '#FF2E63',
        'neon-blue': '#3A86FF',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 10px rgba(139, 92, 246, 0.5)',
        'neon-pink': '0 0 10px rgba(255, 46, 99, 0.5)',
        'card': '0 4px 6px rgba(0, 0, 0, 0.3)',
      },
      backgroundImage: {
        'gradient-neon': 'linear-gradient(90deg, #8B5CF6 0%, #FF2E63 100%)',
        'gradient-neon-vertical': 'linear-gradient(180deg, #8B5CF6 0%, #FF2E63 100%)',
      },
    },
  },
  plugins: [],
}
