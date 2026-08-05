/**
 * Mock / Seed Data Layer for Admin Dashboard
 */

export const adminStatsMock = {
  totalStudents: 45234,
  totalTrainers: 124,
  totalCourses: 48,
  activeBatches: 86,
  pendingAdmissions: 342,
  todayAttendance: 89.5,
  assignmentsPendingReview: 156,
  upcomingQuizzes: 24,
  certificatesIssued: 8940,
  totalAnnouncements: 12,
};

export const adminTrendsMock = {
  students: { trend: 'up', value: '+12.5%', subtitle: 'vs last month' },
  trainers: { trend: 'up', value: '+8', subtitle: 'vs last month' },
  courses: { trend: 'up', value: '+3', subtitle: 'new this month' },
  batches: { trend: 'up', value: '+5', subtitle: 'vs last month' },
};

export const adminActivitiesMock = [
  {
    id: 1,
    title: 'New Student Batch Created',
    description: 'Web Development Batch 25 (Evening) created by Sir Inzamam',
    time: '10 minutes ago',
    icon: 'Users',
    iconBgColor: 'bg-blue-100 dark:bg-blue-900/40',
    iconColor: 'text-blue-600',
    badge: 'Batch',
    badgeColor: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  },
  {
    id: 2,
    title: 'Assignment Submitted',
    description: '48 students submitted React Hooks assignment',
    time: '25 minutes ago',
    icon: 'FileText',
    iconBgColor: 'bg-emerald-100 dark:bg-emerald-900/40',
    iconColor: 'text-emerald-600',
  },
  {
    id: 3,
    title: 'New Trainer Onboarded',
    description: 'Sir Ahmed Raza joined as Python instructor',
    time: '1 hour ago',
    icon: 'UserPlus',
    iconBgColor: 'bg-purple-100 dark:bg-purple-900/40',
    iconColor: 'text-purple-600',
    badge: 'Trainer',
    badgeColor: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
  },
  {
    id: 4,
    title: 'Attendance Marked',
    description: 'Morning batch attendance marked - 98% present',
    time: '2 hours ago',
    icon: 'CheckCircle',
    iconBgColor: 'bg-smit-100 dark:bg-smit-900/40',
    iconColor: 'text-smit-600',
  },
  {
    id: 5,
    title: 'Course Materials Uploaded',
    description: 'Flutter mobile development resources added',
    time: '3 hours ago',
    icon: 'Upload',
    iconBgColor: 'bg-amber-100 dark:bg-amber-900/40',
    iconColor: 'text-amber-600',
  },
];

export const adminLatestRegistrationsMock = [
  {
    id: 'reg_001',
    studentName: 'Muhammad Hassan',
    email: 'hassan@example.com',
    phone: '+92 300 1234567',
    course: 'Web Development',
    registrationDate: '2026-07-28',
    status: 'Pending',
  },
  {
    id: 'reg_002',
    studentName: 'Fatima Khan',
    email: 'fatima.k@example.com',
    phone: '+92 321 9876543',
    course: 'Mobile App Development',
    registrationDate: '2026-07-28',
    status: 'Approved',
  },
  {
    id: 'reg_003',
    studentName: 'Ali Ahmed',
    email: 'ali.ahmed@example.com',
    phone: '+92 333 5554444',
    course: 'Python Programming',
    registrationDate: '2026-07-27',
    status: 'Under Review',
  },
  {
    id: 'reg_004',
    studentName: 'Ayesha Malik',
    email: 'ayesha.m@example.com',
    phone: '+92 345 7778888',
    course: 'UI/UX Design',
    registrationDate: '2026-07-27',
    status: 'Approved',
  },
  {
    id: 'reg_005',
    studentName: 'Usman Raza',
    email: 'usman.r@example.com',
    phone: '+92 300 9998877',
    course: 'Data Science',
    registrationDate: '2026-07-26',
    status: 'Rejected',
  },
];

export const adminLatestAdmissionsMock = [
  {
    id: 'adm_001',
    studentName: 'Zainab Aslam',
    studentId: 'SMIT-2026-8901',
    course: 'Full Stack MERN',
    batch: 'Batch 11 (Morning)',
    admissionDate: '2026-07-28',
    status: 'Active',
  },
  {
    id: 'adm_002',
    studentName: 'Hamza Tariq',
    studentId: 'SMIT-2026-8902',
    course: 'Flutter Development',
    batch: 'Batch 8 (Evening)',
    admissionDate: '2026-07-27',
    status: 'Active',
  },
  {
    id: 'adm_003',
    studentName: 'Sana Iqbal',
    studentId: 'SMIT-2026-8903',
    course: 'Python & AI',
    batch: 'Batch 5 (Morning)',
    admissionDate: '2026-07-27',
    status: 'Active',
  },
];

export const adminSystemServicesMock = [
  {
    id: 'svc_1',
    name: 'Firebase Authentication',
    description: 'User login and session management',
    status: 'operational',
  },
  {
    id: 'svc_2',
    name: 'Firestore Database',
    description: 'Student, trainer, and course data',
    status: 'operational',
  },
  {
    id: 'svc_3',
    name: 'Cloudinary Storage',
    description: 'Media and document uploads',
    status: 'operational',
  },
  {
    id: 'svc_4',
    name: 'Email Service',
    description: 'Notifications and announcements',
    status: 'operational',
  },
];

export const adminQuickActionsMock = [
  {
    id: 'qa_1',
    label: 'Add New Student',
    description: 'Register a new student',
    icon: 'UserPlus',
    iconBgColor: 'bg-blue-100 dark:bg-blue-900/40',
    iconColor: 'text-blue-600',
    disabled: true,
  },
  {
    id: 'qa_2',
    label: 'Create Batch',
    description: 'Setup a new class batch',
    icon: 'Users',
    iconBgColor: 'bg-emerald-100 dark:bg-emerald-900/40',
    iconColor: 'text-emerald-600',
    disabled: true,
  },
  {
    id: 'qa_3',
    label: 'Add Trainer',
    description: 'Onboard new trainer',
    icon: 'UserCheck',
    iconBgColor: 'bg-purple-100 dark:bg-purple-900/40',
    iconColor: 'text-purple-600',
    disabled: true,
  },
  {
    id: 'qa_4',
    label: 'Upload Course',
    description: 'Add new course content',
    icon: 'BookOpen',
    iconBgColor: 'bg-amber-100 dark:bg-amber-900/40',
    iconColor: 'text-amber-600',
    disabled: true,
  },
];

export const adminQuickLinksMock = [
  {
    id: 'ql_1',
    label: 'User Management',
    description: 'Manage students and trainers',
    icon: 'Users',
    iconBgColor: 'bg-blue-100 dark:bg-blue-900/40',
    iconColor: 'text-blue-600',
    href: '#users',
  },
  {
    id: 'ql_2',
    label: 'Course Catalog',
    description: 'View and manage courses',
    icon: 'BookOpen',
    iconBgColor: 'bg-emerald-100 dark:bg-emerald-900/40',
    iconColor: 'text-emerald-600',
    href: '#courses',
  },
  {
    id: 'ql_3',
    label: 'Admissions Portal',
    description: 'Review applications',
    icon: 'ClipboardCheck',
    iconBgColor: 'bg-purple-100 dark:bg-purple-900/40',
    iconColor: 'text-purple-600',
    href: '#admissions',
  },
  {
    id: 'ql_4',
    label: 'Reports & Analytics',
    description: 'View system analytics',
    icon: 'BarChart3',
    iconBgColor: 'bg-amber-100 dark:bg-amber-900/40',
    iconColor: 'text-amber-600',
    href: '#reports',
  },
  {
    id: 'ql_5',
    label: 'System Settings',
    description: 'Configure platform',
    icon: 'Settings',
    iconBgColor: 'bg-slate-100 dark:bg-slate-800',
    iconColor: 'text-slate-600',
    href: '#settings',
  },
];
