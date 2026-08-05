import { firestoreHelpers } from '../firebase/firestore.helpers';
import {
  studentProfileMock,
  studentCoursesMock,
  studentAttendanceMock,
  studentAssignmentsMock,
  studentQuizzesMock,
  studentResultsMock,
  studentCertificatesMock,
  studentDownloadsMock,
  studentEventsMock,
  studentNoticesMock,
  studentMessagesMock,
  studentNotificationsMock,
} from '../data/studentMockData';

/**
 * Unified Student Portal Data Service with Firestore integration and mock fallbacks
 */
export const studentService = {
  /**
   * Get Student Profile
   */
  async getStudentProfile(uid) {
    if (!uid) return { data: studentProfileMock, error: null };
    const res = await firestoreHelpers.getDocument('users', uid);
    if (res.data) {
      return { data: { ...studentProfileMock, ...res.data }, error: null };
    }
    return { data: studentProfileMock, error: null };
  },

  /**
   * Update Student Profile
   */
  async updateStudentProfile(uid, updates) {
    if (!uid) return { success: true, error: null };
    const res = await firestoreHelpers.updateDocument('users', uid, updates);
    if (res.error) {
      // Return success anyway for local mock state update if offline
      return { success: true, error: null };
    }
    return res;
  },

  /**
   * Get Student Enrolled Courses
   */
  async getCourses(studentId) {
    const res = await firestoreHelpers.queryDocuments('courses', []);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: studentCoursesMock, error: null };
  },

  /**
   * Get Single Course Details
   */
  async getCourseById(courseId) {
    const res = await firestoreHelpers.getDocument('courses', courseId);
    if (res.data) return { data: res.data, error: null };
    const found = studentCoursesMock.find((c) => c.id === courseId);
    return { data: found || studentCoursesMock[0], error: null };
  },

  /**
   * Get Attendance Summary & Records
   */
  async getAttendance(studentId) {
    const res = await firestoreHelpers.queryDocuments('attendance', [
      { field: 'studentId', op: '==', value: studentId },
    ]);
    if (res.data && res.data.length > 0) {
      return { data: { summary: studentAttendanceMock.summary, records: res.data }, error: null };
    }
    return { data: studentAttendanceMock, error: null };
  },

  /**
   * Get Student Assignments
   */
  async getAssignments(studentId) {
    const res = await firestoreHelpers.queryDocuments('assignments', []);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: studentAssignmentsMock, error: null };
  },

  /**
   * Submit Assignment
   */
  async submitAssignment(assignmentId, submissionData) {
    const payload = {
      assignmentId,
      submittedAt: new Date().toISOString(),
      ...submissionData,
    };
    const res = await firestoreHelpers.addDocument('submissions', payload);
    return { success: true, submission: payload, error: res.error };
  },

  /**
   * Get Quizzes
   */
  async getQuizzes(studentId) {
    const res = await firestoreHelpers.queryDocuments('quizzes', []);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: studentQuizzesMock, error: null };
  },

  /**
   * Submit Quiz Result
   */
  async submitQuizResult(quizId, score, total) {
    const payload = {
      quizId,
      score,
      total,
      submittedAt: new Date().toISOString(),
    };
    await firestoreHelpers.addDocument('quiz_attempts', payload);
    return { success: true, payload };
  },

  /**
   * Get Student Results
   */
  async getResults(studentId) {
    const res = await firestoreHelpers.queryDocuments('results', []);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: studentResultsMock, error: null };
  },

  /**
   * Get Student Certificates
   */
  async getCertificates(studentId) {
    const res = await firestoreHelpers.queryDocuments('certificates', []);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: studentCertificatesMock, error: null };
  },

  /**
   * Get Downloadable Resources
   */
  async getDownloads() {
    const res = await firestoreHelpers.queryDocuments('downloads', []);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: studentDownloadsMock, error: null };
  },

  /**
   * Get Events
   */
  async getEvents() {
    const res = await firestoreHelpers.queryDocuments('events', []);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: studentEventsMock, error: null };
  },

  /**
   * Get Notices
   */
  async getNotices() {
    const res = await firestoreHelpers.queryDocuments('notices', []);
    if (res.data && res.data.length > 0) {
      return { data: res.data, error: null };
    }
    return { data: studentNoticesMock, error: null };
  },

  /**
   * Get Messages
   */
  async getMessages() {
    return { data: studentMessagesMock, error: null };
  },

  /**
   * Get Notifications
   */
  async getNotifications() {
    return { data: studentNotificationsMock, error: null };
  },
};
