import { firestoreHelpers } from '../firebase/firestore.helpers';
import {
  trainerProfileMock,
  trainerStatsMock,
  trainerBatchesMock,
  trainerTodayClassesMock,
  trainerRecentActivitiesMock,
  trainerAnnouncementsMock,
  trainerStudentRosterMock,
  trainerAttendanceHistoryMock,
  trainerQuizzesMock,
  trainerQuizResultsMock,
  trainerAssignmentsMock,
} from '../data/trainerMockData';

/**
 * Unified Trainer Service interfacing Firestore with mock fallbacks
 */
export const trainerService = {
  /**
   * Get Trainer Profile
   */
  async getProfile(uid) {
    if (!uid) return { data: trainerProfileMock, error: null };
    const res = await firestoreHelpers.getDocument('users', uid);
    if (res.data) {
      return { data: { ...trainerProfileMock, ...res.data }, error: null };
    }
    return { data: trainerProfileMock, error: null };
  },

  /**
   * Get Trainer Dashboard Overview Stats
   */
  async getDashboardStats(trainerId) {
    return { data: trainerStatsMock, error: null };
  },

  /**
   * Get Assigned Batches
   */
  async getAssignedBatches(trainerId) {
    const res = await firestoreHelpers.queryDocuments('batches', []);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: trainerBatchesMock, error: null };
  },

  /**
   * Get Today's Classes
   */
  async getTodayClasses(trainerId) {
    return { data: trainerTodayClassesMock, error: null };
  },

  /**
   * Get Recent Activities Feed
   */
  async getRecentActivities(trainerId) {
    return { data: trainerRecentActivitiesMock, error: null };
  },

  /**
   * Get Trainer Announcements
   */
  async getAnnouncements(trainerId) {
    return { data: trainerAnnouncementsMock, error: null };
  },

  /**
   * Get Enrolled Students for Trainer Batches
   */
  async getStudentsByTrainer(trainerId) {
    const res = await firestoreHelpers.queryDocuments('users', [
      { field: 'role', op: '==', value: 'student' },
    ]);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: trainerStudentRosterMock, error: null };
  },

  /**
   * Submit/Mark Attendance for a Batch
   */
  async markAttendance(batchCode, date, attendanceData, trainerId) {
    try {
      // Logic would insert this bulk record to Firestore
      const res = await firestoreHelpers.addDocument('attendance', {
        batchCode,
        date,
        attendanceData,
        trainerId,
        markedAt: new Date().toISOString(),
      });
      return { data: res.data, error: null };
    } catch (error) {
      console.error('Error marking attendance:', error);
      return { data: null, error: 'Failed to mark attendance. Mock submission complete.' };
    }
  },

  /**
   * Get Attendance History for a Trainer
   */
  async getAttendanceHistory(trainerId) {
    const res = await firestoreHelpers.queryDocuments('attendance', [
      { field: 'trainerId', op: '==', value: trainerId },
    ]);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: trainerAttendanceHistoryMock, error: null };
  },

  /**
   * Get All Quizzes for Trainer
   */
  async getQuizzes(trainerId) {
    const res = await firestoreHelpers.queryDocuments('quizzes', []);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: trainerQuizzesMock, error: null };
  },

  /**
   * Get Single Quiz by ID
   */
  async getQuizById(quizId) {
    const res = await firestoreHelpers.getDocument('quizzes', quizId);
    if (res.data) return { data: res.data, error: null };
    const found = trainerQuizzesMock.find((q) => q.id === quizId);
    return { data: found || trainerQuizzesMock[0], error: null };
  },

  /**
   * Create New Quiz
   */
  async createQuiz(quizData, trainerId) {
    try {
      const payload = {
        ...quizData,
        trainerId,
        createdAt: new Date().toISOString(),
        status: quizData.status || 'Draft',
      };
      const res = await firestoreHelpers.addDocument('quizzes', payload);
      return { data: res.data || payload, error: null };
    } catch (error) {
      console.error('Error creating quiz:', error);
      return { data: null, error: 'Failed to create quiz. Mock creation complete.' };
    }
  },

  /**
   * Update Existing Quiz
   */
  async updateQuiz(quizId, updates, trainerId) {
    try {
      const payload = {
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      const res = await firestoreHelpers.updateDocument('quizzes', quizId, payload);
      return { data: res.data || payload, error: null };
    } catch (error) {
      console.error('Error updating quiz:', error);
      return { data: null, error: 'Failed to update quiz. Mock update complete.' };
    }
  },

  /**
   * Delete Quiz
   */
  async deleteQuiz(quizId) {
    try {
      await firestoreHelpers.deleteDocument('quizzes', quizId);
      return { success: true, error: null };
    } catch (error) {
      console.error('Error deleting quiz:', error);
      return { success: false, error: 'Failed to delete quiz. Mock deletion complete.' };
    }
  },

  /**
   * Publish Quiz (change status to Published)
   */
  async publishQuiz(quizId) {
    try {
      const res = await firestoreHelpers.updateDocument('quizzes', quizId, {
        status: 'Published',
        publishedAt: new Date().toISOString(),
      });
      return { success: true, data: res.data, error: null };
    } catch (error) {
      console.error('Error publishing quiz:', error);
      return { success: false, error: 'Failed to publish quiz. Mock publish complete.' };
    }
  },

  /**
   * Get Quiz Results & Student Scores
   */
  async getQuizResults(quizId) {
    const res = await firestoreHelpers.queryDocuments('quiz_attempts', [
      { field: 'quizId', op: '==', value: quizId },
    ]);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    const found = trainerQuizResultsMock.find((qr) => qr.quizId === quizId);
    return { data: found || trainerQuizResultsMock[0], error: null };
  },

  /**
   * Get All Quiz Results for Trainer
   */
  async getAllQuizResults(trainerId) {
    return { data: trainerQuizResultsMock, error: null };
  },

  /**
   * Get All Assignments for Trainer
   */
  async getAssignments(trainerId) {
    const res = await firestoreHelpers.queryDocuments('assignments', []);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: trainerAssignmentsMock, error: null };
  },

  /**
   * Get Single Assignment by ID
   */
  async getAssignmentById(assignmentId) {
    const res = await firestoreHelpers.getDocument('assignments', assignmentId);
    if (res.data) return { data: res.data, error: null };
    const found = trainerAssignmentsMock.find((a) => a.id === assignmentId);
    return { data: found || trainerAssignmentsMock[0], error: null };
  },

  /**
   * Create New Assignment
   */
  async createAssignment(assignmentData, trainerId) {
    try {
      const payload = {
        ...assignmentData,
        trainerId,
        createdAt: new Date().toISOString(),
        status: assignmentData.status || 'Draft',
        submissions: [],
      };
      const res = await firestoreHelpers.addDocument('assignments', payload);
      return { data: res.data || payload, error: null };
    } catch (error) {
      console.error('Error creating assignment:', error);
      return { data: null, error: 'Failed to create assignment. Mock creation complete.' };
    }
  },

  /**
   * Update Existing Assignment
   */
  async updateAssignment(assignmentId, updates, trainerId) {
    try {
      const payload = {
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      const res = await firestoreHelpers.updateDocument('assignments', assignmentId, payload);
      return { data: res.data || payload, error: null };
    } catch (error) {
      console.error('Error updating assignment:', error);
      return { data: null, error: 'Failed to update assignment. Mock update complete.' };
    }
  },

  /**
   * Delete Assignment
   */
  async deleteAssignment(assignmentId) {
    try {
      await firestoreHelpers.deleteDocument('assignments', assignmentId);
      return { success: true, error: null };
    } catch (error) {
      console.error('Error deleting assignment:', error);
      return { success: false, error: 'Failed to delete assignment. Mock deletion complete.' };
    }
  },

  /**
   * Publish Assignment (change status to Published)
   */
  async publishAssignment(assignmentId) {
    try {
      const res = await firestoreHelpers.updateDocument('assignments', assignmentId, {
        status: 'Published',
        publishedAt: new Date().toISOString(),
      });
      return { success: true, data: res.data, error: null };
    } catch (error) {
      console.error('Error publishing assignment:', error);
      return { success: false, error: 'Failed to publish assignment. Mock publish complete.' };
    }
  },

  /**
   * Get Student Submissions for an Assignment
   */
  async getSubmissions(assignmentId) {
    const res = await firestoreHelpers.queryDocuments('submissions', [
      { field: 'assignmentId', op: '==', value: assignmentId },
    ]);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    const assignment = trainerAssignmentsMock.find((a) => a.id === assignmentId);
    return { data: assignment?.submissions || [], error: null };
  },

  /**
   * Grade Student Submission
   */
  async gradeSubmission(submissionId, marks, feedback) {
    try {
      const res = await firestoreHelpers.updateDocument('submissions', submissionId, {
        marks,
        feedback,
        status: 'Graded',
        reviewedAt: new Date().toISOString(),
      });
      return { success: true, data: res.data, error: null };
    } catch (error) {
      console.error('Error grading submission:', error);
      return { success: false, error: 'Failed to grade submission. Mock grading complete.' };
    }
  },
};
