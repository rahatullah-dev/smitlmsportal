/**
 * General Application Constants
 */
export const APP_CONSTANTS = Object.freeze({
  NAME: import.meta.env.VITE_APP_NAME || 'SMIT Learning Management System',
  SHORT_NAME: 'SMIT LMS',
  ORGANIZATION: 'Saylani Mass IT Training Program',
  VERSION: '1.0.0',
  DEFAULT_LANGUAGE: 'en',
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    PAGE_SIZE_OPTIONS: [5, 10, 25, 50, 100],
  },
  FILE_LIMITS: {
    MAX_IMAGE_SIZE_MB: 5,
    MAX_PDF_SIZE_MB: 10,
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'],
    ALLOWED_PDF_TYPES: ['application/pdf'],
  },
  STORAGE_KEYS: {
    THEME: 'smit_theme_preference',
    AUTH_TOKEN: 'smit_auth_token',
    USER_ROLE: 'smit_user_role',
  },
});
