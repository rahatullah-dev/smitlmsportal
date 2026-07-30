/**
 * JSDoc Type Definitions for SMIT LMS Foundation Architecture
 */

/**
 * @typedef {Object} UserProfile
 * @property {string} uid - Firebase Authentication UID
 * @property {string} email - Email address
 * @property {'super_admin' | 'admin' | 'trainer' | 'student' | 'guest'} role - User role
 * @property {string} [displayName] - User full name
 * @property {string} [photoURL] - Profile picture URL
 * @property {string} [createdAt] - Account creation timestamp
 */

/**
 * @typedef {Object} Course
 * @property {string} id - Firestore Document ID
 * @property {string} title - Course title
 * @property {string} category - Category
 * @property {string} duration - Duration string
 * @property {boolean} isActive - Status flag
 */

export {};
