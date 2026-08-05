import { firestoreHelpers } from '../../firebase/firestore.helpers';
import { auth } from '../../firebase/firebase.config';
import { createUserWithEmailAndPassword } from 'firebase/auth';

/**
 * User Management Service for Admin Portal
 * Handles CRUD operations for Students, Trainers, and Admins
 */
export const userManagementService = {
  /**
   * Generate unique ID for users
   * Format: SMIT-YYYY-XXXX, TRN-YYYY-XXXX, ADM-YYYY-XXXX
   */
  async generateUserId(role) {
    const year = new Date().getFullYear();
    let prefix = 'SMIT';
    let collectionName = 'users';

    if (role === 'trainer') prefix = 'TRN';
    else if (role === 'admin' || role === 'super_admin') prefix = 'ADM';

    // Query all users with this prefix to find the next available number
    const { data: users } = await firestoreHelpers.queryDocuments(collectionName, [
      { field: 'role', op: '==', value: role },
    ]);

    // Extract numbers from existing IDs and find max
    const numbers = users
      .map((u) => {
        const id = u.studentId || u.trainerId || u.adminId || '';
        const match = id.match(/\d{4}$/);
        return match ? parseInt(match[0], 10) : 0;
      })
      .filter((n) => n > 0);

    const maxNumber = numbers.length > 0 ? Math.max(...numbers) : 0;
    const nextNumber = (maxNumber + 1).toString().padStart(4, '0');

    return `${prefix}-${year}-${nextNumber}`;
  },

  /**
   * Get all students with optional filters
   */
  async getAllStudents(filters = {}) {
    const conditions = [{ field: 'role', op: '==', value: 'student' }];

    // Add soft delete filter
    if (!filters.includeDeleted) {
      conditions.push({ field: 'isDeleted', op: '==', value: false });
    }

    // Add status filter
    if (filters.status) {
      conditions.push({ field: 'status', op: '==', value: filters.status });
    }

    // Add course filter
    if (filters.course) {
      conditions.push({ field: 'course', op: '==', value: filters.course });
    }

    // Add batch filter
    if (filters.batch) {
      conditions.push({ field: 'batch', op: '==', value: filters.batch });
    }

    const options = {
      orderByField: filters.orderBy || 'createdAt',
      orderDirection: filters.orderDirection || 'desc',
    };

    if (filters.limit) {
      options.limitCount = filters.limit;
    }

    return await firestoreHelpers.queryDocuments('users', conditions, options);
  },

  /**
   * Get student by ID
   */
  async getStudentById(uid) {
    return await firestoreHelpers.getDocument('users', uid);
  },

  /**
   * Create new student
   */
  async createStudent(studentData, createdBy) {
    try {
      // Step 1: Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        studentData.email,
        studentData.tempPassword || 'TempPass123!' // Temporary password
      );

      const uid = userCredential.user.uid;

      // Step 2: Generate student ID
      const studentId = await this.generateUserId('student');

      // Step 3: Create Firestore user profile
      const profileData = {
        uid,
        email: studentData.email,
        fullName: studentData.fullName,
        phone: studentData.phone || '',
        cnic: studentData.cnic || '',
        address: studentData.address || '',
        photoURL: studentData.photoURL || null,
        role: 'student',
        status: studentData.status || 'active',
        
        // Student-specific fields
        studentId,
        course: studentData.course || '',
        batch: studentData.batch || '',
        enrollmentDate: studentData.enrollmentDate || new Date().toISOString(),
        
        // Soft delete fields
        isDeleted: false,
        deletedAt: null,
        deletedBy: null,
        
        // Audit fields
        createdBy: createdBy || 'admin',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
      };

      const result = await firestoreHelpers.setDocument('users', uid, profileData);

      if (result.error) {
        return { success: false, error: result.error };
      }

      return {
        success: true,
        data: { id: uid, ...profileData },
        error: null,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create student',
      };
    }
  },

  /**
   * Update student
   */
  async updateStudent(uid, updates, updatedBy) {
    try {
      const updateData = {
        ...updates,
        updatedAt: new Date().toISOString(),
        updatedBy: updatedBy || 'admin',
      };

      // Remove fields that shouldn't be updated
      delete updateData.uid;
      delete updateData.studentId;
      delete updateData.createdAt;
      delete updateData.createdBy;

      const result = await firestoreHelpers.updateDocument('users', uid, updateData);

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update student',
      };
    }
  },

  /**
   * Soft delete student
   */
  async deleteStudent(uid, deletedBy) {
    try {
      const result = await firestoreHelpers.updateDocument('users', uid, {
        isDeleted: true,
        deletedAt: new Date().toISOString(),
        deletedBy: deletedBy || 'admin',
        status: 'inactive',
        updatedAt: new Date().toISOString(),
      });

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to delete student',
      };
    }
  },

  /**
   * Restore soft-deleted student
   */
  async restoreStudent(uid, restoredBy) {
    try {
      const result = await firestoreHelpers.updateDocument('users', uid, {
        isDeleted: false,
        deletedAt: null,
        deletedBy: null,
        restoredAt: new Date().toISOString(),
        restoredBy: restoredBy || 'admin',
        status: 'active',
        updatedAt: new Date().toISOString(),
      });

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to restore student',
      };
    }
  },

  /**
   * Update student status
   */
  async updateStudentStatus(uid, status, updatedBy) {
    return await this.updateStudent(uid, { status }, updatedBy);
  },

  /**
   * Get student statistics
   */
  async getStudentStats() {
    try {
      const { data: allStudents } = await firestoreHelpers.queryDocuments('users', [
        { field: 'role', op: '==', value: 'student' },
        { field: 'isDeleted', op: '==', value: false },
      ]);

      const active = allStudents.filter((s) => s.status === 'active').length;
      const inactive = allStudents.filter((s) => s.status === 'inactive').length;
      const suspended = allStudents.filter((s) => s.status === 'suspended').length;
      const graduated = allStudents.filter((s) => s.status === 'graduated').length;

      return {
        data: {
          total: allStudents.length,
          active,
          inactive,
          suspended,
          graduated,
        },
        error: null,
      };
    } catch (error) {
      return {
        data: null,
        error: error.message || 'Failed to get student statistics',
      };
    }
  },

  /**
   * Search students by name, email, or student ID
   */
  async searchStudents(searchTerm) {
    try {
      // Get all students (Firestore doesn't support full-text search natively)
      const { data: students } = await this.getAllStudents({ includeDeleted: false });

      if (!searchTerm) return { data: students, error: null };

      const term = searchTerm.toLowerCase();
      const filtered = students.filter((student) => {
        return (
          student.fullName?.toLowerCase().includes(term) ||
          student.email?.toLowerCase().includes(term) ||
          student.studentId?.toLowerCase().includes(term) ||
          student.phone?.includes(term)
        );
      });

      return { data: filtered, error: null };
    } catch (error) {
      return {
        data: [],
        error: error.message || 'Failed to search students',
      };
    }
  },

  // ============================================
  // TRAINER MANAGEMENT METHODS
  // ============================================

  /**
   * Get all trainers with optional filters
   */
  async getAllTrainers(filters = {}) {
    const conditions = [{ field: 'role', op: '==', value: 'trainer' }];

    // Add soft delete filter
    if (!filters.includeDeleted) {
      conditions.push({ field: 'isDeleted', op: '==', value: false });
    }

    // Add status filter
    if (filters.status) {
      conditions.push({ field: 'status', op: '==', value: filters.status });
    }

    // Add department filter
    if (filters.department) {
      conditions.push({ field: 'department', op: '==', value: filters.department });
    }

    // Add employment status filter
    if (filters.employmentStatus) {
      conditions.push({ field: 'employmentStatus', op: '==', value: filters.employmentStatus });
    }

    const options = {
      orderByField: filters.orderBy || 'createdAt',
      orderDirection: filters.orderDirection || 'desc',
    };

    if (filters.limit) {
      options.limitCount = filters.limit;
    }

    return await firestoreHelpers.queryDocuments('users', conditions, options);
  },

  /**
   * Get trainer by ID
   */
  async getTrainerById(uid) {
    return await firestoreHelpers.getDocument('users', uid);
  },

  /**
   * Create new trainer
   */
  async createTrainer(trainerData, createdBy) {
    try {
      // Step 1: Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        trainerData.email,
        trainerData.tempPassword || 'TempPass123!' // Temporary password
      );

      const uid = userCredential.user.uid;

      // Step 2: Generate trainer ID
      const trainerId = await this.generateUserId('trainer');

      // Step 3: Create Firestore user profile
      const profileData = {
        uid,
        email: trainerData.email,
        fullName: trainerData.fullName,
        phone: trainerData.phone || '',
        cnic: trainerData.cnic || '',
        address: trainerData.address || '',
        photoURL: trainerData.photoURL || null,
        role: 'trainer',
        status: trainerData.status || 'active',
        
        // Trainer-specific fields
        trainerId,
        department: trainerData.department || '',
        specialization: trainerData.specialization || '',
        assignedCourses: trainerData.assignedCourses || [],
        assignedBatches: trainerData.assignedBatches || [],
        assignedSubjects: trainerData.assignedSubjects || [],
        experience: trainerData.experience || '',
        qualification: trainerData.qualification || '',
        joiningDate: trainerData.joiningDate || new Date().toISOString(),
        employmentStatus: trainerData.employmentStatus || 'full-time',
        bio: trainerData.bio || '',
        
        // Soft delete fields
        isDeleted: false,
        deletedAt: null,
        deletedBy: null,
        
        // Audit fields
        createdBy: createdBy || 'admin',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
      };

      const result = await firestoreHelpers.setDocument('users', uid, profileData);

      if (result.error) {
        return { success: false, error: result.error };
      }

      return {
        success: true,
        data: { id: uid, ...profileData },
        error: null,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create trainer',
      };
    }
  },

  /**
   * Update trainer
   */
  async updateTrainer(uid, updates, updatedBy) {
    try {
      const updateData = {
        ...updates,
        updatedAt: new Date().toISOString(),
        updatedBy: updatedBy || 'admin',
      };

      // Remove fields that shouldn't be updated
      delete updateData.uid;
      delete updateData.trainerId;
      delete updateData.createdAt;
      delete updateData.createdBy;

      const result = await firestoreHelpers.updateDocument('users', uid, updateData);

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update trainer',
      };
    }
  },

  /**
   * Soft delete trainer
   */
  async deleteTrainer(uid, deletedBy) {
    try {
      const result = await firestoreHelpers.updateDocument('users', uid, {
        isDeleted: true,
        deletedAt: new Date().toISOString(),
        deletedBy: deletedBy || 'admin',
        status: 'inactive',
        updatedAt: new Date().toISOString(),
      });

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to delete trainer',
      };
    }
  },

  /**
   * Restore soft-deleted trainer
   */
  async restoreTrainer(uid, restoredBy) {
    try {
      const result = await firestoreHelpers.updateDocument('users', uid, {
        isDeleted: false,
        deletedAt: null,
        deletedBy: null,
        restoredAt: new Date().toISOString(),
        restoredBy: restoredBy || 'admin',
        status: 'active',
        updatedAt: new Date().toISOString(),
      });

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to restore trainer',
      };
    }
  },

  /**
   * Update trainer status
   */
  async updateTrainerStatus(uid, status, updatedBy) {
    return await this.updateTrainer(uid, { status }, updatedBy);
  },

  /**
   * Get trainer statistics
   */
  async getTrainerStats() {
    try {
      const { data: allTrainers } = await firestoreHelpers.queryDocuments('users', [
        { field: 'role', op: '==', value: 'trainer' },
        { field: 'isDeleted', op: '==', value: false },
      ]);

      const active = allTrainers.filter((t) => t.status === 'active').length;
      const inactive = allTrainers.filter((t) => t.status === 'inactive').length;
      const suspended = allTrainers.filter((t) => t.status === 'suspended').length;
      const fullTime = allTrainers.filter((t) => t.employmentStatus === 'full-time').length;
      const partTime = allTrainers.filter((t) => t.employmentStatus === 'part-time').length;
      const contract = allTrainers.filter((t) => t.employmentStatus === 'contract').length;

      return {
        data: {
          total: allTrainers.length,
          active,
          inactive,
          suspended,
          fullTime,
          partTime,
          contract,
        },
        error: null,
      };
    } catch (error) {
      return {
        data: null,
        error: error.message || 'Failed to get trainer statistics',
      };
    }
  },

  /**
   * Search trainers by name, email, trainer ID, or department
   */
  async searchTrainers(searchTerm) {
    try {
      // Get all trainers (Firestore doesn't support full-text search natively)
      const { data: trainers } = await this.getAllTrainers({ includeDeleted: false });

      if (!searchTerm) return { data: trainers, error: null };

      const term = searchTerm.toLowerCase();
      const filtered = trainers.filter((trainer) => {
        return (
          trainer.fullName?.toLowerCase().includes(term) ||
          trainer.email?.toLowerCase().includes(term) ||
          trainer.trainerId?.toLowerCase().includes(term) ||
          trainer.department?.toLowerCase().includes(term) ||
          trainer.specialization?.toLowerCase().includes(term) ||
          trainer.phone?.includes(term)
        );
      });

      return { data: filtered, error: null };
    } catch (error) {
      return {
        data: [],
        error: error.message || 'Failed to search trainers',
      };
    }
  },

  /**
   * Assign courses to trainer
   */
  async assignCoursesToTrainer(uid, courses, updatedBy) {
    return await this.updateTrainer(uid, { assignedCourses: courses }, updatedBy);
  },

  /**
   * Assign batches to trainer
   */
  async assignBatchesToTrainer(uid, batches, updatedBy) {
    return await this.updateTrainer(uid, { assignedBatches: batches }, updatedBy);
  },

  /**
   * Assign subjects to trainer
   */
  async assignSubjectsToTrainer(uid, subjects, updatedBy) {
    return await this.updateTrainer(uid, { assignedSubjects: subjects }, updatedBy);
  },

  // ============================================
  // ADMIN MANAGEMENT METHODS
  // ============================================

  /**
   * Get all admins with optional filters
   */
  async getAllAdmins(filters = {}) {
    const conditions = [
      {
        field: 'role',
        op: 'in',
        value: ['admin', 'super_admin'],
      },
    ];

    // Add soft delete filter
    if (!filters.includeDeleted) {
      conditions.push({ field: 'isDeleted', op: '==', value: false });
    }

    // Add status filter
    if (filters.status) {
      conditions.push({ field: 'status', op: '==', value: filters.status });
    }

    // Add role filter (admin or super_admin)
    if (filters.role && filters.role !== 'all') {
      // Override the role condition
      conditions[0] = { field: 'role', op: '==', value: filters.role };
    }

    const options = {
      orderByField: filters.orderBy || 'createdAt',
      orderDirection: filters.orderDirection || 'desc',
    };

    if (filters.limit) {
      options.limitCount = filters.limit;
    }

    return await firestoreHelpers.queryDocuments('users', conditions, options);
  },

  /**
   * Get admin by ID
   */
  async getAdminById(uid) {
    return await firestoreHelpers.getDocument('users', uid);
  },

  /**
   * Create new admin
   */
  async createAdmin(adminData, createdBy, creatorRole) {
    try {
      // Security: Only Super Admin can create admins
      if (creatorRole !== 'super_admin') {
        return {
          success: false,
          error: 'Only Super Admin can create admin accounts',
        };
      }

      // Step 1: Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        adminData.email,
        adminData.tempPassword || 'TempPass123!' // Temporary password
      );

      const uid = userCredential.user.uid;

      // Step 2: Generate admin ID
      const adminId = await this.generateUserId(adminData.role || 'admin');

      // Step 3: Create Firestore user profile
      const profileData = {
        uid,
        email: adminData.email,
        fullName: adminData.fullName,
        phone: adminData.phone || '',
        cnic: adminData.cnic || '',
        address: adminData.address || '',
        photoURL: adminData.photoURL || null,
        role: adminData.role || 'admin', // admin or super_admin
        status: adminData.status || 'active',

        // Admin-specific fields
        adminId,
        permissionLevel: adminData.permissionLevel || 'standard', // standard, advanced, full
        permissions: adminData.permissions || {}, // Prepare for future permission system
        lastLogin: null,

        // Soft delete fields
        isDeleted: false,
        deletedAt: null,
        deletedBy: null,

        // Audit fields
        createdBy: createdBy || 'super_admin',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
      };

      const result = await firestoreHelpers.setDocument('users', uid, profileData);

      if (result.error) {
        return { success: false, error: result.error };
      }

      return {
        success: true,
        data: { id: uid, ...profileData },
        error: null,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create admin',
      };
    }
  },

  /**
   * Update admin
   */
  async updateAdmin(uid, updates, updatedBy, updaterRole, targetAdmin) {
    try {
      // Security checks
      // 1. Prevent self role downgrade
      if (updates.role && uid === updatedBy && updates.role !== targetAdmin.role) {
        return {
          success: false,
          error: 'You cannot change your own role',
        };
      }

      // 2. Only Super Admin can modify Super Admin accounts
      if (targetAdmin.role === 'super_admin' && updaterRole !== 'super_admin') {
        return {
          success: false,
          error: 'Only Super Admin can modify Super Admin accounts',
        };
      }

      // 3. Only Super Admin can change roles
      if (updates.role && updaterRole !== 'super_admin') {
        return {
          success: false,
          error: 'Only Super Admin can change user roles',
        };
      }

      const updateData = {
        ...updates,
        updatedAt: new Date().toISOString(),
        updatedBy: updatedBy || 'admin',
      };

      // Remove fields that shouldn't be updated
      delete updateData.uid;
      delete updateData.adminId;
      delete updateData.createdAt;
      delete updateData.createdBy;

      const result = await firestoreHelpers.updateDocument('users', uid, updateData);

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update admin',
      };
    }
  },

  /**
   * Soft delete admin
   */
  async deleteAdmin(uid, deletedBy, deleterRole, targetAdmin) {
    try {
      // Security checks
      // 1. Prevent self deletion
      if (uid === deletedBy) {
        return {
          success: false,
          error: 'You cannot delete your own account',
        };
      }

      // 2. Only Super Admin can delete admins
      if (deleterRole !== 'super_admin') {
        return {
          success: false,
          error: 'Only Super Admin can delete admin accounts',
        };
      }

      // 3. Additional check for Super Admin deletion
      if (targetAdmin.role === 'super_admin' && deleterRole !== 'super_admin') {
        return {
          success: false,
          error: 'Only Super Admin can delete Super Admin accounts',
        };
      }

      const result = await firestoreHelpers.updateDocument('users', uid, {
        isDeleted: true,
        deletedAt: new Date().toISOString(),
        deletedBy: deletedBy || 'super_admin',
        status: 'inactive',
        updatedAt: new Date().toISOString(),
      });

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to delete admin',
      };
    }
  },

  /**
   * Restore soft-deleted admin
   */
  async restoreAdmin(uid, restoredBy, restorerRole) {
    try {
      // Only Super Admin can restore admins
      if (restorerRole !== 'super_admin') {
        return {
          success: false,
          error: 'Only Super Admin can restore admin accounts',
        };
      }

      const result = await firestoreHelpers.updateDocument('users', uid, {
        isDeleted: false,
        deletedAt: null,
        deletedBy: null,
        restoredAt: new Date().toISOString(),
        restoredBy: restoredBy || 'super_admin',
        status: 'active',
        updatedAt: new Date().toISOString(),
      });

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to restore admin',
      };
    }
  },

  /**
   * Update admin status
   */
  async updateAdminStatus(uid, status, updatedBy, updaterRole, targetAdmin) {
    // Prevent self status change to inactive
    if (uid === updatedBy && status === 'inactive') {
      return {
        success: false,
        error: 'You cannot deactivate your own account',
      };
    }

    return await this.updateAdmin(uid, { status }, updatedBy, updaterRole, targetAdmin);
  },

  /**
   * Get admin statistics
   */
  async getAdminStats() {
    try {
      const { data: allAdmins } = await firestoreHelpers.queryDocuments('users', [
        {
          field: 'role',
          op: 'in',
          value: ['admin', 'super_admin'],
        },
        { field: 'isDeleted', op: '==', value: false },
      ]);

      const active = allAdmins.filter((a) => a.status === 'active').length;
      const inactive = allAdmins.filter((a) => a.status === 'inactive').length;
      const suspended = allAdmins.filter((a) => a.status === 'suspended').length;
      const admins = allAdmins.filter((a) => a.role === 'admin').length;
      const superAdmins = allAdmins.filter((a) => a.role === 'super_admin').length;

      return {
        data: {
          total: allAdmins.length,
          active,
          inactive,
          suspended,
          admins,
          superAdmins,
        },
        error: null,
      };
    } catch (error) {
      return {
        data: null,
        error: error.message || 'Failed to get admin statistics',
      };
    }
  },

  /**
   * Search admins by name, email, or admin ID
   */
  async searchAdmins(searchTerm) {
    try {
      // Get all admins (Firestore doesn't support full-text search natively)
      const { data: admins } = await this.getAllAdmins({ includeDeleted: false });

      if (!searchTerm) return { data: admins, error: null };

      const term = searchTerm.toLowerCase();
      const filtered = admins.filter((admin) => {
        return (
          admin.fullName?.toLowerCase().includes(term) ||
          admin.email?.toLowerCase().includes(term) ||
          admin.adminId?.toLowerCase().includes(term) ||
          admin.phone?.includes(term)
        );
      });

      return { data: filtered, error: null };
    } catch (error) {
      return {
        data: [],
        error: error.message || 'Failed to search admins',
      };
    }
  },

  /**
   * Update last login timestamp
   */
  async updateLastLogin(uid) {
    try {
      const result = await firestoreHelpers.updateDocument('users', uid, {
        lastLogin: new Date().toISOString(),
      });

      return { success: !result.error, error: result.error };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update last login',
      };
    }
  },
};
