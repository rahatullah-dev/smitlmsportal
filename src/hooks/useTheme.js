import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

/**
 * Access Theme State & Toggle Context
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
