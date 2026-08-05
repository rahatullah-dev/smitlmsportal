/**
 * Mock / Seed Data Layer for Student Portal Modules
 */

export const studentProfileMock = {
  uid: 'std_100982',
  fullName: 'Muhammad Ali',
  studentId: 'SMIT-2026-8841',
  email: 'ali.student@smit.edu.pk',
  phone: '+92 300 1234567',
  cnic: '42101-9876543-1',
  course: 'Full Stack Web & Mobile App Development',
  batch: 'Batch 11 (Morning)',
  enrollmentDate: '2025-09-15',
  status: 'Active',
  photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
  address: 'Block 4, Gulshan-e-Iqbal, Karachi',
  emergencyContact: {
    name: 'Tariq Ali (Father)',
    phone: '+92 321 7654321',
  },
};

export const studentCoursesMock = [
  {
    id: 'course_web_301',
    title: 'Full Stack MERN Architecture & Cloud Deployments',
    code: 'MERN-301',
    category: 'Web Development',
    instructor: 'Sir Inzamam Malik',
    instructorTitle: 'Lead Senior Software Engineer',
    instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    progress: 78,
    completedModules: 14,
    totalModules: 18,
    duration: '6 Months',
    status: 'In Progress',
    banner: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=600',
    description: 'Master MongoDB, Express.js, React, Node.js, Docker, CI/CD, and Firebase setup for production-ready applications.',
    nextTopic: 'State Management with Redux Toolkit & RTK Query',
  },
  {
    id: 'course_ui_202',
    title: 'UI/UX Design Systems & Figma Masterclass',
    code: 'UIUX-202',
    category: 'Design Systems',
    instructor: 'Miss Ayesha Khan',
    instructorTitle: 'Principal Product Designer',
    instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    progress: 92,
    completedModules: 11,
    totalModules: 12,
    duration: '3 Months',
    status: 'Completed',
    banner: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=600',
    description: 'Design accessible, high-converting interfaces using Figma auto-layout, design tokens, and user experience research.',
    nextTopic: 'Course Completed - Certificate Issued',
  },
  {
    id: 'course_flutter_101',
    title: 'Mobile App Engineering with Flutter & Dart',
    code: 'FLTR-101',
    category: 'Mobile Apps',
    instructor: 'Sir Usama Ahmed',
    instructorTitle: 'Mobile Lead Architect',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    progress: 45,
    completedModules: 5,
    totalModules: 12,
    duration: '4 Months',
    status: 'In Progress',
    banner: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600',
    description: 'Build native iOS and Android applications using Flutter, Provider, Bloc pattern, REST APIs, and Firebase Auth.',
    nextTopic: 'Asynchronous Programming & Futures in Dart',
  },
];

export const studentAttendanceMock = {
  summary: {
    totalClasses: 48,
    present: 42,
    absent: 3,
    late: 3,
    percentage: 87.5,
  },
  records: [
    { id: 'att_01', date: '2026-07-28', topic: 'React Context & Custom Hooks', status: 'Present', timeIn: '09:02 AM', remark: 'On Time' },
    { id: 'att_02', date: '2026-07-26', topic: 'Firebase Firestore CRUD Operations', status: 'Present', timeIn: '09:00 AM', remark: 'On Time' },
    { id: 'att_03', date: '2026-07-24', topic: 'Cloudinary Media Storage & Presets', status: 'Late', timeIn: '09:18 AM', remark: 'Late Entry (Grace period applied)' },
    { id: 'att_04', date: '2026-07-21', topic: 'Tailwind CSS Custom Design Systems', status: 'Present', timeIn: '08:58 AM', remark: 'On Time' },
    { id: 'att_05', date: '2026-07-19', topic: 'Node.js & Express RESTful APIs', status: 'Absent', timeIn: '-', remark: 'Medical Leave Submitted' },
    { id: 'att_06', date: '2026-07-17', topic: 'MongoDB Aggregation Framework', status: 'Present', timeIn: '09:05 AM', remark: 'On Time' },
    { id: 'att_07', date: '2026-07-14', topic: 'JWT Authentication & Security', status: 'Present', timeIn: '08:59 AM', remark: 'On Time' },
  ],
};

export const studentAssignmentsMock = [
  {
    id: 'asgn_101',
    title: 'E-Commerce Dashboard UI Component Integration',
    courseName: 'Full Stack MERN Architecture',
    courseId: 'course_web_301',
    dueDate: '2026-08-05T23:59:00Z',
    status: 'Pending',
    totalMarks: 100,
    obtainedMarks: null,
    instructor: 'Sir Inzamam Malik',
    description: 'Construct a responsive admin dashboard in React with dark mode toggle, filtering, modal dialogs, and clean error handling.',
    attachments: [
      { name: 'assignment_brief_mern_101.pdf', size: '2.4 MB', url: '#' },
      { name: 'figma_component_specs.zip', size: '14.1 MB', url: '#' },
    ],
    submission: null,
  },
  {
    id: 'asgn_102',
    title: 'Firebase Authentication & User Sync Portal',
    courseName: 'Full Stack MERN Architecture',
    courseId: 'course_web_301',
    dueDate: '2026-07-20T23:59:00Z',
    status: 'Graded',
    totalMarks: 100,
    obtainedMarks: 94,
    instructor: 'Sir Inzamam Malik',
    description: 'Implement Firebase Google OAuth and email sign-in with Firestore profile auto-provisioning.',
    attachments: [{ name: 'firebase_architecture_guide.pdf', size: '1.8 MB', url: '#' }],
    submission: {
      submittedAt: '2026-07-19T18:42:00Z',
      fileUrl: 'https://res.cloudinary.com/dsppay62o/raw/upload/v1/smit-lms/documents/assignment_std100982.pdf',
      fileName: 'assignment_std100982.pdf',
      comments: 'All edge cases covered along with unit tests.',
      feedback: 'Excellent clean code organization and solid role-based route guard logic!',
      reviewedAt: '2026-07-20T14:30:00Z',
    },
  },
  {
    id: 'asgn_103',
    title: 'Mobile App Wireframes & Figma Prototype',
    courseName: 'UI/UX Design Systems',
    courseId: 'course_ui_202',
    dueDate: '2026-07-10T23:59:00Z',
    status: 'Submitted',
    totalMarks: 50,
    obtainedMarks: null,
    instructor: 'Miss Ayesha Khan',
    description: 'Design interactive mobile wireframes for a food delivery application using auto-layout.',
    attachments: [{ name: 'wireframe_specs.pdf', size: '3.1 MB', url: '#' }],
    submission: {
      submittedAt: '2026-07-10T20:15:00Z',
      fileUrl: 'https://res.cloudinary.com/dsppay62o/image/upload/v1/smit-lms/images/figma_prototype_preview.png',
      fileName: 'figma_prototype_preview.png',
      comments: 'Figma interactive component prototype link included.',
      feedback: 'Pending review by instructor.',
    },
  },
];

export const studentQuizzesMock = [
  {
    id: 'quiz_301',
    title: 'React Hooks, Lifecycle & State Management Quiz',
    courseName: 'Full Stack MERN Architecture',
    durationMinutes: 20,
    totalQuestions: 10,
    totalMarks: 50,
    dueDate: '2026-08-02T18:00:00Z',
    status: 'Upcoming',
    obtainedScore: null,
    questions: [
      { id: 1, question: 'Which hook should be used for side effects in a React component?', options: ['useState', 'useEffect', 'useMemo', 'useRef'], answer: 1 },
      { id: 2, question: 'What does useMemo return?', options: ['A memoized callback', 'A memoized value', 'A DOM reference', 'A state setter'], answer: 1 },
      { id: 3, question: 'Which rule applies to React Hooks?', options: ['Can call in loops', 'Call only at the top level', 'Call in nested functions', 'Can call conditionally'], answer: 1 },
    ],
  },
  {
    id: 'quiz_201',
    title: 'JavaScript Async ES6+ & Promises Assessment',
    courseName: 'Full Stack MERN Architecture',
    durationMinutes: 15,
    totalQuestions: 8,
    totalMarks: 40,
    dueDate: '2026-07-15T18:00:00Z',
    status: 'Completed',
    obtainedScore: 36,
    questions: [],
  },
];

export const studentResultsMock = [
  { id: 'res_1', subject: 'Web Architecture & Modern JavaScript', code: 'CS-101', semester: 'Semester 1', marks: 92, maxMarks: 100, grade: 'A+', status: 'Passed' },
  { id: 'res_2', subject: 'Database Management Systems & MongoDB', code: 'CS-102', semester: 'Semester 1', marks: 88, maxMarks: 100, grade: 'A', status: 'Passed' },
  { id: 'res_3', subject: 'Frontend UI/UX Systems & Tailwind CSS', code: 'CS-103', semester: 'Semester 1', marks: 95, maxMarks: 100, grade: 'A+', status: 'Passed' },
  { id: 'res_4', subject: 'Backend API Development with Node & Express', code: 'CS-201', semester: 'Semester 2', marks: 84, maxMarks: 100, grade: 'B+', status: 'Passed' },
];

export const studentCertificatesMock = [
  {
    id: 'cert_901',
    title: 'Certified Frontend Web Specialist',
    courseName: 'UI/UX Design Systems & Tailwind CSS',
    issueDate: '2026-06-30',
    verificationId: 'SMIT-CERT-2026-99120',
    instructor: 'Miss Ayesha Khan',
    grade: 'Grade A+',
    status: 'Issued',
    pdfUrl: '#',
    badgeImage: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=300',
  },
];

export const studentDownloadsMock = [
  { id: 'dl_1', title: 'Complete React 19 & Hooks Cheat Sheet', category: 'PDF Notes', fileSize: '4.2 MB', fileType: 'PDF', course: 'Full Stack MERN', uploadedDate: '2026-07-20', url: '#' },
  { id: 'dl_2', title: 'Node.js & Express REST Architecture Guide', category: 'Course Files', fileSize: '12.5 MB', fileType: 'ZIP', course: 'Full Stack MERN', uploadedDate: '2026-07-18', url: '#' },
  { id: 'dl_3', title: 'Figma Mobile Design UI Kit & Tokens', category: 'Resources', fileSize: '18.1 MB', fileType: 'FIG', course: 'UI/UX Design Systems', uploadedDate: '2026-07-15', url: '#' },
  { id: 'dl_4', title: 'MongoDB Schema Optimization Practices', category: 'PDF Notes', fileSize: '3.1 MB', fileType: 'PDF', course: 'Full Stack MERN', uploadedDate: '2026-07-10', url: '#' },
];

export const studentEventsMock = [
  {
    id: 'evt_1',
    title: 'SMIT Annual Tech Hackathon & Project Showcase 2026',
    date: '2026-08-15',
    time: '09:00 AM - 05:00 PM',
    location: 'Main Auditorium, Saylani Complex, Karachi',
    type: 'Hackathon',
    isUpcoming: true,
    banner: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600',
    description: '24-hour live coding hackathon with cash rewards, industry mentors, and recruitment opportunities.',
  },
  {
    id: 'evt_2',
    title: 'Guest Lecture: Cloud Architecture & DevOps in Enterprise',
    date: '2026-08-08',
    time: '03:00 PM - 05:00 PM',
    location: 'Online via Zoom Webinars',
    type: 'Webinar',
    isUpcoming: true,
    banner: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=600',
    description: 'Learn modern CI/CD pipelines, Kubernetes, and AWS deployment strategies from lead DevOps engineers.',
  },
];

export const studentNoticesMock = [
  { id: 'not_1', title: 'Mid-Term Project Submission Guidelines Updated', priority: 'High', date: '2026-07-28', category: 'Academics', text: 'All MERN Stack students must ensure their project GitHub repository includes a detailed README.md and live demo link before August 5th.' },
  { id: 'not_2', title: 'Public Holiday Announcement - Ashura Break', priority: 'Medium', date: '2026-07-25', category: 'Holiday', text: 'Classes will remain suspended on 9th and 10th Muharram. Make-up classes will be scheduled in the following week.' },
  { id: 'not_3', title: 'Campus Wi-Fi Infrastructure Upgrade Notice', priority: 'Normal', date: '2026-07-22', category: 'Facility', text: 'Campus high-speed fiber internet upgrade will take place this Sunday. Minor intermittent service outages may occur.' },
];

export const studentMessagesMock = [
  {
    id: 'msg_conv_1',
    sender: 'Sir Inzamam Malik',
    role: 'Trainer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    unreadCount: 1,
    lastMessage: 'Good job on the Firebase authentication assignment!',
    lastMessageTime: '10:45 AM',
    messages: [
      { id: 'm1', sender: 'Sir Inzamam Malik', text: 'Assalam-o-Alaikum Ali, please review the code review comments on assignment #2.', time: 'Yesterday 04:20 PM', isSelf: false },
      { id: 'm2', sender: 'Muhammad Ali', text: 'Walaikum Assalam Sir, I have updated the pull request as requested.', time: 'Yesterday 05:15 PM', isSelf: true },
      { id: 'm3', sender: 'Sir Inzamam Malik', text: 'Good job on the Firebase authentication assignment! Keep it up.', time: '10:45 AM', isSelf: false },
    ],
  },
  {
    id: 'msg_conv_2',
    sender: 'SMIT Help Desk / Administration',
    role: 'Admin',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
    unreadCount: 0,
    lastMessage: 'Your attendance record for medical leave has been updated.',
    lastMessageTime: 'Jul 26',
    messages: [
      { id: 'm201', sender: 'Muhammad Ali', text: 'Hi, I submitted a leave request for July 19th due to illness.', time: 'Jul 25', isSelf: true },
      { id: 'm202', sender: 'SMIT Help Desk / Administration', text: 'Your attendance record for medical leave has been updated.', time: 'Jul 26', isSelf: false },
    ],
  },
];

export const studentNotificationsMock = [
  { id: 'ntf_1', title: 'Assignment Due Soon', message: 'E-Commerce Dashboard assignment is due in 6 days.', time: '2 hours ago', type: 'assignment', read: false },
  { id: 'ntf_2', title: 'Quiz Score Released', message: 'You scored 36/40 in JS Async Assessment.', time: '1 day ago', type: 'quiz', read: false },
  { id: 'ntf_3', title: 'Attendance Marked', message: 'Your attendance for React Context class has been marked as Present.', time: '2 days ago', type: 'attendance', read: true },
  { id: 'ntf_4', title: 'New Notice Posted', message: 'Mid-Term Project Submission Guidelines Updated by Sir Inzamam.', time: '3 days ago', type: 'notice', read: true },
];
