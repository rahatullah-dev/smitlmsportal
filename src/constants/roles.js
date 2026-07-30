/**
 * System User Roles for Role-Based Access Control (RBAC)
 */
export const ROLES = Object.freeze({
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  TRAINER: 'trainer',
  STUDENT: 'student',
  GUEST: 'guest',
});

export const ROLE_HIERARCHY = Object.freeze({
  [ROLES.SUPER_ADMIN]: 4,
  [ROLES.ADMIN]: 3,
  [ROLES.TRAINER]: 2,
  [ROLES.STUDENT]: 1,
  [ROLES.GUEST]: 0,
});
