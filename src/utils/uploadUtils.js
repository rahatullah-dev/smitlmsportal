import { APP_CONSTANTS } from '../constants/app.constants';

/**
 * Validate image file before uploading to Cloudinary
 * @param {File} file 
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: 'No file provided' };
  }

  if (!APP_CONSTANTS.FILE_LIMITS.ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: `Invalid file type. Supported formats: JPEG, PNG, WEBP`,
    };
  }

  const maxSizeBytes = APP_CONSTANTS.FILE_LIMITS.MAX_IMAGE_SIZE_MB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return {
      valid: false,
      error: `File size exceeds the ${APP_CONSTANTS.FILE_LIMITS.MAX_IMAGE_SIZE_MB}MB limit`,
    };
  }

  return { valid: true };
}

/**
 * Validate PDF file before uploading to Cloudinary
 * @param {File} file 
 * @returns {{ valid: boolean, error?: string }}
 */
export function validatePdfFile(file) {
  if (!file) {
    return { valid: false, error: 'No file provided' };
  }

  if (!APP_CONSTANTS.FILE_LIMITS.ALLOWED_PDF_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Invalid file type. Only PDF documents are allowed.',
    };
  }

  const maxSizeBytes = APP_CONSTANTS.FILE_LIMITS.MAX_PDF_SIZE_MB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return {
      valid: false,
      error: `Document size exceeds the ${APP_CONSTANTS.FILE_LIMITS.MAX_PDF_SIZE_MB}MB limit`,
    };
  }

  return { valid: true };
}
