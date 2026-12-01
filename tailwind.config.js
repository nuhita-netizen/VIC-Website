/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        vic: {
          purple: '#3B2A9E',   // Primary indigo
          hover: '#2E1F82',    // Primary hover indigo
          deep: '#1E1550',     // Dark indigo (Hero, Header, Dark sections)
          darker: '#130D36',   // Deepest indigo (Footer)
          red: '#CF3828',      // Logo red-orange accent
          redHover: '#B52D1E', // Accent hover / AA text on light
          coral: '#FF9A8B',    // High-contrast accent tint on dark indigo
          lilac: '#F1EFFD',    // Soft lavender tint
          surface: '#F4F2FA',  // Lavender-grey section background
          surfaceAlt: '#F8F6FC',
          border: '#E5E1F2',   // Architectural hairline border
          ink: '#14102E',      // Near-black indigo ink
          muted: '#575273'     // Muted indigo-grey body text
        }
      },
      boxShadow: {
        soft: '0 18px 55px rgba(30, 21, 80, .10)',
        card: '0 18px 60px rgba(30, 21, 80, .08)'
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
