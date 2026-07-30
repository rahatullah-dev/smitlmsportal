import { ROLES } from '../constants/roles';

/**
 * Format bytes to readable string (e.g., 2.5 MB)
 * @param {number} bytes 
 * @param {number} decimals 
 * @returns {string}
 */
export function formatBytes(bytes, decimals = 2) {
  if (!bytes || bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

/**
 * Format date string or timestamp
 * @param {string|Date|number} date 
 * @param {Intl.DateTimeFormatOptions} options 
 * @returns {string}
 */
export function formatDate(date, options = {}) {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  
  const defaultOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  };
  return new Intl.DateTimeFormat('en-US', defaultOptions).format(d);
}

/**
 * Format system role string to human readable label
 * @param {string} role 
 * @returns {string}
 */
export function formatRoleLabel(role) {
  switch (role) {
    case ROLES.SUPER_ADMIN:
      return 'Super Admin';
    case ROLES.ADMIN:
      return 'Administrator';
    case ROLES.TRAINER:
      return 'Trainer / Instructor';
    case ROLES.STUDENT:
      return 'Student';
    default:
      return 'Guest User';
  }
}
