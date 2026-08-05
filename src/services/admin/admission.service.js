import { firestoreHelpers } from '../../firebase/firestore.helpers';
import { userManagementService } from './userManagement.service';

/**
 * Admission Management Service
 * Handles complete admission workflow from application to student registration
 */
export const admissionService = {
  /**
   * Generate unique application ID
   * Format: APP-YYYY-XXXX
   */
  async generateApplicationId() {
    const year = new Date().getFullYear();
    const prefix = 'APP';

    // Query all applications to find the next available number
    const { data: applications } = await firestoreHelpers.queryDocuments('admissions', []);

    // Extract numbers from existing IDs and find max
    const numbers = applications
      .map((app) => {
        const id = app.applicationId || '';
        const match = id.match(/\d{4}$/);
        return match ? parseInt(match[0], 10) : 0;
      })
      .filter((n) => n > 0);

    const maxNumber = numbers.length > 0 ? Math.max(...numbers) : 0;
    const nextNumber = (maxNumber + 1).toString().padStart(4, '0');

    return `${prefix}-${year}-${nextNumber}`;
  },

  /**
   * Submit new admission application (Public form)
   */
  async submitApplication(applicationData) {
    try {
      // Check for duplicate CNIC
      const { data: existingByCnic } = await firestoreHelpers.queryDocuments('admissions', [
        { field: 'cnic', op: '==', value: applicationData.cnic },
      ]);

      if (existingByCnic && existingByCnic.length > 0) {
        return {
          success: false,
          error: 'An application with this CNIC already exists',
        };
      }

      // Check for duplicate email
      const { data: existingByEmail } = await firestoreHelpers.queryDocuments('admissions', [
        { field: 'email', op: '==', value: applicationData.email },
      ]);

      if (existingByEmail && existingByEmail.length > 0) {
        return {
          success: false,
          error: 'An application with this email already exists',
        };
      }

      // Check for duplicate phone
      const { data: existingByPhone } = await firestoreHelpers.queryDocuments('admissions', [
        { field: 'phone', op: '==', value: applicationData.phone },
      ]);

      if (existingByPhone && existingByPhone.length > 0) {
        return {
          success: false,
          error: 'An application with this phone number already exists',
        };
      }

      // Generate application ID
      const applicationId = await this.generateApplicationId();

      // Create admission record
      const admissionData = {
        applicationId,
        
        // Personal Information
        fullName: applicationData.fullName,
        fatherName: applicationData.fatherName,
        cnic: applicationData.cnic,
        gender: applicationData.gender,
        dateOfBirth: applicationData.dateOfBirth,
        email: applicationData.email,
        phone: applicationData.phone,
        guardianPhone: applicationData.guardianPhone || '',
        address: applicationData.address,
        city: applicationData.city,
        
        // Education
        education: applicationData.education,
        previousInstitute: applicationData.previousInstitute || '',
        
        // Course Selection
        selectedCourse: applicationData.selectedCourse,
        preferredBatch: applicationData.preferredBatch || '',
        
        // Emergency & Medical
        emergencyContact: applicationData.emergencyContact || '',
        medicalNotes: applicationData.medicalNotes || '',
        
        // Documents (Cloudinary URLs)
        photoURL: applicationData.photoURL || null,
        cnicURL: applicationData.cnicURL || null,
        bFormURL: applicationData.bFormURL || null,
        resultCardURL: applicationData.resultCardURL || null,
        certificatesURL: applicationData.certificatesURL || [],
        
        // Terms
        termsAccepted: applicationData.termsAccepted || false,
        termsAcceptedAt: applicationData.termsAccepted ? new Date().toISOString() : null,
        
        // Application Status
        status: 'pending', // pending, under_review, documents_required, approved, rejected, cancelled
        
        // Admin Actions
        reviewedBy: null,
        reviewedAt: null,
        approvedBy: null,
        approvedAt: null,
        rejectedBy: null,
        rejectedAt: null,
        rejectionReason: null,
        internalNotes: [],
        
        // Student Registration (after approval)
        isRegistered: false,
        studentId: null,
        studentUid: null,
        registeredAt: null,
        enrollmentId: null,
        
        // Timestamps
        submittedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const result = await firestoreHelpers.addDocument('admissions', admissionData);

      if (result.error) {
        return { success: false, error: result.error };
      }

      return {
        success: true,
        data: { id: result.id, applicationId, ...admissionData },
        error: null,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to submit application',
      };
    }
  },

  /**
   * Get all applications with filters (Admin)
   */
  async getAllApplications(filters = {}) {
    const conditions = [];

    // Add status filter
    if (filters.status) {
      conditions.push({ field: 'status', op: '==', value: filters.status });
    }

    // Add course filter
    if (filters.course) {
      conditions.push({ field: 'selectedCourse', op: '==', value: filters.course });
    }

    // Add batch filter
    if (filters.batch) {
      conditions.push({ field: 'preferredBatch', op: '==', value: filters.batch });
    }

    // Add gender filter
    if (filters.gender) {
      conditions.push({ field: 'gender', op: '==', value: filters.gender });
    }

    // Add city filter
    if (filters.city) {
      conditions.push({ field: 'city', op: '==', value: filters.city });
    }

    const options = {
      orderByField: filters.orderBy || 'submittedAt',
      orderDirection: filters.orderDirection || 'desc',
    };

    if (filters.limit) {
      options.limitCount = filters.limit;
    }

    return await firestoreHelpers.queryDocuments('admissions', conditions, options);
  },

  /**
   * Get application by ID
   */
  async getApplicationById(id) {
    return await firestoreHelpers.getDocument('admissions', id);
  },

  /**
   * Get application by application ID
   */
  async getApplicationByApplicationId(applicationId) {
    try {
      const { data: applications } = await firestoreHelpers.queryDocuments('admissions', [
        { field: 'applicationId', op: '==', value: applicationId },
      ]);

      if (applications && applications.length > 0) {
        return { data: applications[0], error: null };
      }

      return { data: null, error: 'Application not found' };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  /**
   * Update application status (Admin)
   */
  async updateApplicationStatus(id, status, updatedBy, notes = null) {
    try {
      const updateData = {
        status,
        updatedAt: new Date().toISOString(),
      };

      // Add status-specific fields
      if (status === 'under_review') {
        updateData.reviewedBy = updatedBy;
        updateData.reviewedAt = new Date().toISOString();
      }

      if (notes) {
        // Get current application to append notes
        const { data: currentApp } = await this.getApplicationById(id);
        if (currentApp) {
          const existingNotes = currentApp.internalNotes || [];
          updateData.internalNotes = [
            ...existingNotes,
            {
              note: notes,
              addedBy: updatedBy,
              addedAt: new Date().toISOString(),
            },
          ];
        }
      }

      const result = await firestoreHelpers.updateDocument('admissions', id, updateData);

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update application status',
      };
    }
  },

  /**
   * Approve application (Admin)
   */
  async approveApplication(id, approvedBy, notes = null) {
    try {
      const updateData = {
        status: 'approved',
        approvedBy,
        approvedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      if (notes) {
        // Get current application to append notes
        const { data: currentApp } = await this.getApplicationById(id);
        if (currentApp) {
          const existingNotes = currentApp.internalNotes || [];
          updateData.internalNotes = [
            ...existingNotes,
            {
              note: notes,
              addedBy: approvedBy,
              addedAt: new Date().toISOString(),
            },
          ];
        }
      }

      const result = await firestoreHelpers.updateDocument('admissions', id, updateData);

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to approve application',
      };
    }
  },

  /**
   * Reject application (Admin)
   */
  async rejectApplication(id, rejectedBy, rejectionReason, notes = null) {
    try {
      const updateData = {
        status: 'rejected',
        rejectedBy,
        rejectedAt: new Date().toISOString(),
        rejectionReason,
        updatedAt: new Date().toISOString(),
      };

      if (notes) {
        // Get current application to append notes
        const { data: currentApp } = await this.getApplicationById(id);
        if (currentApp) {
          const existingNotes = currentApp.internalNotes || [];
          updateData.internalNotes = [
            ...existingNotes,
            {
              note: notes,
              addedBy: rejectedBy,
              addedAt: new Date().toISOString(),
            },
          ];
        }
      }

      const result = await firestoreHelpers.updateDocument('admissions', id, updateData);

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to reject application',
      };
    }
  },

  /**
   * Add internal note to application (Admin)
   */
  async addInternalNote(id, note, addedBy) {
    try {
      const { data: currentApp } = await this.getApplicationById(id);
      
      if (!currentApp) {
        return { success: false, error: 'Application not found' };
      }

      const existingNotes = currentApp.internalNotes || [];
      const updatedNotes = [
        ...existingNotes,
        {
          note,
          addedBy,
          addedAt: new Date().toISOString(),
        },
      ];

      const result = await firestoreHelpers.updateDocument('admissions', id, {
        internalNotes: updatedNotes,
        updatedAt: new Date().toISOString(),
      });

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to add note',
      };
    }
  },

  /**
   * Register student from approved application (Auto after approval)
   */
  async registerStudentFromApplication(applicationId, registeredBy) {
    try {
      // Get application
      const { data: application } = await this.getApplicationById(applicationId);

      if (!application) {
        return { success: false, error: 'Application not found' };
      }

      if (application.status !== 'approved') {
        return { success: false, error: 'Application must be approved first' };
      }

      if (application.isRegistered) {
        return { success: false, error: 'Student already registered from this application' };
      }

      // Create student using user management service
      const studentData = {
        fullName: application.fullName,
        email: application.email,
        phone: application.phone,
        cnic: application.cnic,
        address: application.address,
        photoURL: application.photoURL,
        course: application.selectedCourse,
        batch: application.preferredBatch,
        tempPassword: 'Welcome@123', // Default password
        status: 'active',
        enrollmentDate: new Date().toISOString(),
      };

      const studentResult = await userManagementService.createStudent(studentData, registeredBy);

      if (!studentResult.success) {
        return { success: false, error: studentResult.error };
      }

      // Update application with student registration info
      const updateResult = await firestoreHelpers.updateDocument('admissions', applicationId, {
        isRegistered: true,
        studentId: studentResult.data.studentId,
        studentUid: studentResult.data.uid,
        registeredAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });

      if (updateResult.error) {
        return { success: false, error: updateResult.error };
      }

      return {
        success: true,
        data: {
          studentId: studentResult.data.studentId,
          studentUid: studentResult.data.uid,
          email: application.email,
          tempPassword: 'Welcome@123',
        },
        error: null,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to register student',
      };
    }
  },

  /**
   * Get admission statistics (Admin)
   */
  async getAdmissionStats() {
    try {
      const { data: allApplications } = await firestoreHelpers.queryDocuments('admissions', []);

      const pending = allApplications.filter((a) => a.status === 'pending').length;
      const underReview = allApplications.filter((a) => a.status === 'under_review').length;
      const documentsRequired = allApplications.filter((a) => a.status === 'documents_required').length;
      const approved = allApplications.filter((a) => a.status === 'approved').length;
      const rejected = allApplications.filter((a) => a.status === 'rejected').length;
      const cancelled = allApplications.filter((a) => a.status === 'cancelled').length;
      const registered = allApplications.filter((a) => a.isRegistered === true).length;

      return {
        data: {
          total: allApplications.length,
          pending,
          underReview,
          documentsRequired,
          approved,
          rejected,
          cancelled,
          registered,
        },
        error: null,
      };
    } catch (error) {
      return {
        data: null,
        error: error.message || 'Failed to get admission statistics',
      };
    }
  },

  /**
   * Search applications (Admin)
   */
  async searchApplications(searchTerm) {
    try {
      const { data: applications } = await this.getAllApplications();

      if (!searchTerm) return { data: applications, error: null };

      const term = searchTerm.toLowerCase();
      const filtered = applications.filter((app) => {
        return (
          app.fullName?.toLowerCase().includes(term) ||
          app.email?.toLowerCase().includes(term) ||
          app.applicationId?.toLowerCase().includes(term) ||
          app.cnic?.includes(term) ||
          app.phone?.includes(term)
        );
      });

      return { data: filtered, error: null };
    } catch (error) {
      return {
        data: [],
        error: error.message || 'Failed to search applications',
      };
    }
  },

  /**
   * Cancel application (Admin or Applicant)
   */
  async cancelApplication(id, cancelledBy, reason = null) {
    try {
      const updateData = {
        status: 'cancelled',
        updatedAt: new Date().toISOString(),
      };

      if (reason) {
        const { data: currentApp } = await this.getApplicationById(id);
        if (currentApp) {
          const existingNotes = currentApp.internalNotes || [];
          updateData.internalNotes = [
            ...existingNotes,
            {
              note: `Cancellation reason: ${reason}`,
              addedBy: cancelledBy,
              addedAt: new Date().toISOString(),
            },
          ];
        }
      }

      const result = await firestoreHelpers.updateDocument('admissions', id, updateData);

      if (result.error) {
        return { success: false, error: result.error };
      }

      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to cancel application',
      };
    }
  },
};
