/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFCF8',
          100: '#FBF8F1',
          200: '#F4EFE2',
          300: '#EAE2CE',
        },
        forest: {
          50: '#EEF8F2',
          100: '#D7EFE0',
          200: '#B1DFC3',
          300: '#7EC89B',
          400: '#49AD73',
          500: '#2DA866',
          600: '#1F6E43',
          700: '#185735',
          800: '#123C27',
          900: '#0C291B',
        },
        harvest: {
          100: '#FDF3DD',
          200: '#F6DFAD',
          400: '#DFAA44',
          500: '#C9922C',
          600: '#A37219',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Noto Sans Telugu"', '"Noto Sans Devanagari"', 'sans-serif'],
        sans: ['Inter', '"Noto Sans Telugu"', '"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 35px -12px rgba(18, 60, 39, 0.08)',
        card: '0 20px 50px -20px rgba(18, 60, 39, 0.14)',
        glow: '0 0 40px -10px rgba(45, 168, 102, 0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        floatDelayed: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(7px)' },
        },
        wave: {
          '0%, 100%': { transform: 'scaleY(0.4)' },
          '50%': { transform: 'scaleY(1)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.75' },
          '100%': { transform: 'scale(1.55)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 5.5s ease-in-out infinite',
        'float-delayed': 'floatDelayed 6.5s ease-in-out infinite',
        wave: 'wave 1.2s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.2s ease-out infinite',
      },
    },
  },
  plugins: [],
}

