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
        // SMIT Official Brand Colors - LOCKED (Do NOT modify)
        primary: {
          50: '#E3F2FD',
          100: '#BBDEFB',
          200: '#90CAF9',
          300: '#64B5F6',
          400: '#42A5F5',
          500: '#1E5AA8', // Primary Blue
          600: '#3B7DD8', // Primary Blue Light
          700: '#154080', // Primary Blue Dark
          800: '#0D2F5E',
          900: '#071D3D',
          DEFAULT: '#1E5AA8',
          light: '#3B7DD8',
          dark: '#154080',
        },
        secondary: {
          50: '#F1F8E9',
          100: '#DCEDC8',
          200: '#C5E1A5',
          300: '#AED581',
          400: '#9CCC65', // Secondary Green Light
          500: '#7CB342', // Secondary Green
          600: '#689F38',
          700: '#558B2F', // Secondary Green Dark
          800: '#33691E',
          900: '#1B5E20',
          DEFAULT: '#7CB342',
          light: '#9CCC65',
          dark: '#558B2F',
        },
        surface: {
          light: '#F5F7FA', // Surface Light (section backgrounds)
          dark: '#111111',  // Surface Dark (footer)
          DEFAULT: '#FFFFFF',
        },
        body: {
          text: '#6B7280', // Body text grey
        },
        // Preserved for backward compatibility with existing code
        accent: {
          500: '#7CB342',
          DEFAULT: '#7CB342',
        },
        smit: {
          500: '#7CB342',
          DEFAULT: '#7CB342',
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
        'gradient-primary': 'linear-gradient(90deg, #1E5AA8 0%, #7CB342 100%)',
        'gradient-hero': 'linear-gradient(135deg, #1E5AA8 0%, #154080 50%, #7CB342 100%)',
        'gradient-accent': 'linear-gradient(90deg, #7CB342 0%, #9CCC65 100%)',
        'gradient-surface': 'linear-gradient(180deg, #F5F7FA 0%, #FFFFFF 100%)',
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
