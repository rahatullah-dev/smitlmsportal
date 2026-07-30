/**
 * Global Design System Theme Tokens Configuration
 */
export const themeConfig = Object.freeze({
  colors: {
    primary: {
      light: '#00A651',
      DEFAULT: '#00A651',
      dark: '#008837',
    },
    secondary: {
      light: '#3B82F6',
      DEFAULT: '#1D4ED8',
      dark: '#1E40AF',
    },
    status: {
      success: '#10B981',
      warning: '#F59E0B',
      danger: '#EF4444',
      info: '#3B82F6',
    },
    neutral: {
      backgroundLight: '#F8FAFC',
      backgroundDark: '#0F172A',
      surfaceLight: '#FFFFFF',
      surfaceDark: '#1E293B',
      borderLight: '#E2E8F0',
      borderDark: '#334155',
    },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    sizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
    },
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
  },
  borderRadius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    full: '9999px',
  },
  transitions: {
    fast: '150ms ease-in-out',
    normal: '250ms ease-in-out',
    slow: '350ms ease-in-out',
  },
});
