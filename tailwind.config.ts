import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#6b7280',
        accent: '#3B82F6',
      },
      boxShadow: {
        'calendar': '0 10px 40px -10px rgba(0, 0, 0, 0.1), 0 4px 20px -5px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        '2xl': '16px',
      },
      animation: {
        'confetti-fall': 'confettiFall 3s ease-out forwards',
        'pulse-today': 'todayPulse 1s ease-in-out',
      },
    },
  },
  plugins: [],
}
export default config
