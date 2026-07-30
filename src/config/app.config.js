/**
 * Runtime Application Config
 */
export const appConfig = Object.freeze({
  appName: import.meta.env.VITE_APP_NAME || 'SMIT LMS',
  appUrl: import.meta.env.VITE_APP_URL || 'http://localhost:3000',
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
  apiTimeouts: {
    default: 15000,
    upload: 60000,
  },
});
