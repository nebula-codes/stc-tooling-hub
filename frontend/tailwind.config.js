/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Star Citizen inspired color palette
        'stc': {
          'primary': '#00A3E0',    // Bright cyan
          'secondary': '#1E3A5F',  // Deep navy
          'accent': '#F7931E',     // Orange accent
          'dark': '#0A1628',       // Very dark blue
          'darker': '#050D1A',     // Near black
          'light': '#E8F4F8',      // Light cyan tint
          'success': '#22C55E',    // Green
          'warning': '#F59E0B',    // Amber
          'error': '#EF4444',      // Red
        },
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 163, 224, 0.3)',
        'glow-accent': '0 0 20px rgba(247, 147, 30, 0.3)',
      },
    },
  },
  plugins: [],
}
