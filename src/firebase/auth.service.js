import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  sendPasswordResetEmail
} from 'firebase/auth';
import { auth } from './firebase.config';

/**
 * Format raw Firebase Auth error codes into clean user-friendly messages
 */
const formatAuthError = (error) => {
  if (!error) return 'An unexpected error occurred.';
  const code = error.code || '';

  switch (code) {
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please verify your credentials and try again.';
    case 'auth/invalid-email':
      return 'The email address format is invalid.';
    case 'auth/user-disabled':
      return 'This user account has been disabled by system administration.';
    case 'auth/too-many-requests':
      return 'Access to this account has been temporarily disabled due to many failed login attempts. Please reset your password or try again later.';
    case 'auth/network-request-failed':
      return 'Network failure. Please check your internet connection and try again.';
    default:
      return error.message || 'Authentication operation failed.';
  }
};

/**
 * Authentication Service Abstraction
 */
export const authService = {
  /**
   * Log in user with Email and Password
   * @param {string} email 
   * @param {string} password 
   */
  async loginWithEmailPassword(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return { user: userCredential.user, error: null };
    } catch (error) {
      return { user: null, error: formatAuthError(error), rawError: error };
    }
  },

  /**
   * Sign out current authenticated user
   */
  async logoutUser() {
    try {
      await signOut(auth);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: formatAuthError(error) };
    }
  },

  /**
   * Send password reset link to specified email
   * @param {string} email 
   */
  async resetPassword(email) {
    try {
      await sendPasswordResetEmail(auth, email);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: formatAuthError(error) };
    }
  },

  /**
   * Listen to auth state changes
   * @param {Function} callback 
   */
  onAuthChange(callback) {
    return onAuthStateChanged(auth, callback);
  },

  /**
   * Get current auth user snapshot
   */
  getCurrentUser() {
    return auth.currentUser;
  }
};
