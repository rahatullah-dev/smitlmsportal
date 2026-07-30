/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Phase 1 SMIT Brand Tokens (preserved)
        smit: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#00A651',
          600: '#008837',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          dark: '#0B132B',
          surface: '#1E293B',
        },
        brand: {
          blue: '#1A73E8',
          gold: '#F59E0B',
          accent: '#06B6D4',
        },
        // Phase 2 Premium Color Palette
        primary: {
          50: '#e0f2f1',
          100: '#b2dfdb',
          200: '#80cbc4',
          300: '#4db6ac',
          400: '#26a69a',
          500: '#00695C', // Deep Teal Primary
          600: '#00796B',
          700: '#00897B',
          800: '#00695C',
          900: '#004D40',
          DEFAULT: '#00695C',
        },
        secondary: {
          50: '#e0faf7',
          100: '#b2f5ed',
          200: '#80f0e3',
          300: '#4debd8',
          400: '#26e7d0',
          500: '#00BFA5', // Bright Teal Secondary
          600: '#00AC93',
          700: '#009982',
          800: '#008670',
          DEFAULT: '#00BFA5',
        },
        accent: {
          50: '#fff8e1',
          100: '#ffecb3',
          200: '#ffe082',
          300: '#ffd54f',
          400: '#ffca28',
          500: '#FFC107', // Amber Gold Accent
          600: '#FFB300',
          700: '#FFA000',
          800: '#FF8F00',
          DEFAULT: '#FFC107',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.12)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'elevated': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'glow-primary': '0 0 30px rgba(0, 105, 92, 0.3)',
        'glow-accent': '0 0 30px rgba(255, 193, 7, 0.3)',
        'card-hover': '0 12px 40px rgba(0, 0, 0, 0.12)',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #00695C 0%, #00BFA5 100%)',
        'gradient-hero': 'linear-gradient(135deg, #00695C 0%, #004D40 50%, #00BFA5 100%)',
        'gradient-accent': 'linear-gradient(135deg, #FFC107 0%, #FF8F00 100%)',
        'gradient-surface': 'linear-gradient(180deg, #F8FAFC 0%, #E8F5E9 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
