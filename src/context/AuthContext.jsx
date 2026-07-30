import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../firebase/auth.service';
import { userService } from '../firebase/firestore.service';
import { ROLES } from '../constants/roles';

export const AuthContext = createContext({
  currentUser: null,
  userProfile: null,
  role: ROLES.GUEST,
  loading: true,
  isAuthenticated: false,
  login: async () => {},
  logout: async () => {},
  resetPassword: async () => {},
});

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [role, setRole] = useState(ROLES.GUEST);
  const [loading, setLoading] = useState(true);

  // Monitor Firebase Auth State & Sync Firestore User Document
  useEffect(() => {
    const unsubscribe = authService.onAuthChange(async (firebaseUser) => {
      setLoading(true);
      if (firebaseUser) {
        setCurrentUser(firebaseUser);
        
        // Fetch or Sync Firestore Profile
        const profileResult = await userService.syncUserProfile(firebaseUser);
        
        if (profileResult.data) {
          const profile = profileResult.data;
          
          // Check if account is disabled by admin
          if (profile.status === 'disabled' || profile.isActive === false) {
            await authService.logoutUser();
            setCurrentUser(null);
            setUserProfile(null);
            setRole(ROLES.GUEST);
          } else {
            setUserProfile(profile);
            setRole(profile.role || ROLES.STUDENT);
          }
        } else {
          setUserProfile(null);
          setRole(ROLES.GUEST);
        }
      } else {
        setCurrentUser(null);
        setUserProfile(null);
        setRole(ROLES.GUEST);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  /**
   * Log in with Email and Password & resolve Firestore Profile
   * @param {string} email 
   * @param {string} password 
   * @param {string} [overrideRole] Optional role override for development/demo sync
   */
  const login = async (email, password, overrideRole = null) => {
    setLoading(true);
    const authRes = await authService.loginWithEmailPassword(email, password);

    if (authRes.error) {
      setLoading(false);
      return { success: false, error: authRes.error };
    }

    const firebaseUser = authRes.user;
    setCurrentUser(firebaseUser);

    // Read / Sync Firestore User Profile Document
    const profileRes = await userService.syncUserProfile(firebaseUser, overrideRole);

    if (profileRes.error) {
      setLoading(false);
      return { success: false, error: 'User authenticated, but failed to load user profile from Firestore.' };
    }

    const profile = profileRes.data;

    // Verify account status
    if (profile.status === 'disabled' || profile.isActive === false) {
      await authService.logoutUser();
      setCurrentUser(null);
      setUserProfile(null);
      setRole(ROLES.GUEST);
      setLoading(false);
      return { success: false, error: 'Your account has been disabled. Please contact administration.' };
    }

    setUserProfile(profile);
    setRole(profile.role || ROLES.STUDENT);
    setLoading(false);

    return { success: true, user: firebaseUser, profile, error: null };
  };

  /**
   * Log out authenticated user
   */
  const logout = async () => {
    setLoading(true);
    const result = await authService.logoutUser();
    setCurrentUser(null);
    setUserProfile(null);
    setRole(ROLES.GUEST);
    setLoading(false);
    return result;
  };

  /**
   * Reset Password Link Dispatcher
   */
  const resetPassword = async (email) => {
    return await authService.resetPassword(email);
  };

  const isAuthenticated = Boolean(
    currentUser && 
    userProfile && 
    userProfile.status !== 'disabled' && 
    userProfile.isActive !== false && 
    role !== ROLES.GUEST
  );

  const value = {
    currentUser,
    user: currentUser, // Alias for backward compatibility
    userProfile,
    role,
    loading,
    isAuthenticated,
    login,
    logout,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
