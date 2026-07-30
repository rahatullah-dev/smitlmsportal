import { firestoreHelpers } from './firestore.helpers';
import { ROLES } from '../constants/roles';

/**
 * Helper to determine default role based on email if profile auto-provisioning occurs
 */
const resolveRoleFromEmail = (email = '') => {
  const lower = email.toLowerCase();
  if (lower.includes('admin') || lower.includes('super')) {
    return ROLES.SUPER_ADMIN;
  }
  if (lower.includes('trainer') || lower.includes('instructor') || lower.includes('faculty')) {
    return ROLES.TRAINER;
  }
  return ROLES.STUDENT;
};

/**
 * User Service Abstraction for Firestore Operations
 */
export const userService = {
  /**
   * Fetch complete user profile document from `users/{uid}`
   * @param {string} uid 
   */
  async getProfile(uid) {
    if (!uid) return { data: null, error: 'UID is required' };
    return await firestoreHelpers.getDocument('users', uid);
  },

  /**
   * Ensure user document exists in Firestore. If missing, auto-provision profile.
   * Updates lastLogin timestamp on every lookup.
   * @param {Object} firebaseUser 
   * @param {string} [overrideRole]
   */
  async syncUserProfile(firebaseUser, overrideRole = null) {
    if (!firebaseUser || !firebaseUser.uid) return { data: null, error: 'Invalid user payload' };

    const { uid, email, displayName, photoURL } = firebaseUser;

    // Check if document exists
    const existing = await firestoreHelpers.getDocument('users', uid);

    if (existing.data) {
      // Document exists: update lastLogin
      const updates = {
        lastLogin: new Date().toISOString(),
      };
      if (overrideRole) updates.role = overrideRole;
      await firestoreHelpers.updateDocument('users', uid, updates);
      return { data: { ...existing.data, ...updates }, error: null };
    }

    // Document does not exist: provision initial user profile
    const assignedRole = overrideRole || resolveRoleFromEmail(email);
    const newProfile = {
      uid,
      fullName: displayName || (email ? email.split('@')[0].replace('.', ' ') : 'SMIT User'),
      email: email || '',
      role: assignedRole,
      status: 'active',
      photoURL: photoURL || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      isActive: true,
    };

    const result = await firestoreHelpers.setDocument('users', uid, newProfile);
    if (result.error) {
      return { data: newProfile, error: result.error };
    }
    return { data: { id: uid, ...newProfile }, error: null };
  },

  /**
   * Update existing profile fields
   */
  async updateProfile(uid, data) {
    return await firestoreHelpers.updateDocument('users', uid, data);
  },
};

export const courseService = {
  getAll: () => firestoreHelpers.getDocuments('courses'),
  getById: (courseId) => firestoreHelpers.getDocument('courses', courseId),
};

export const assignmentService = {
  getByStudent: (studentId) => firestoreHelpers.queryDocuments('assignments', [{ field: 'studentId', op: '==', value: studentId }]),
};

export const attendanceService = {
  getByStudent: (studentId) => firestoreHelpers.queryDocuments('attendance', [{ field: 'studentId', op: '==', value: studentId }]),
};
