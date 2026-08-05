# Design Document: SMIT LMS Completion

## Overview

This document provides the technical design for completing the SMIT LMS (Saylani Mass IT Training) Learning Management System. The system is built on React 19 + Firebase 11 with existing User Management, Admission System, and CMS Core modules fully operational. This completion phase addresses three major workstreams:

1. **CMS Module UI Completion**: 9 admin pages following established patterns
2. **Website Redesign**: Hero, statistics, features, courses, testimonials, footer sections
3. **Enterprise LMS Features**: Course management, batches, enrollments, assignments, grading, attendance, finance, reporting

### Design Principles

- **Zero Breaking Changes**: All implementations preserve existing functionality
- **Pattern Consistency**: Follow established UI patterns from HeroManagement.jsx
- **Service Reuse**: Leverage existing CMS_Service methods (45+ CRUD functions)
- **Theme Compliance**: Strict adherence to locked color scheme from Theme_Tokens
- **Progressive Enhancement**: Build upon existing infrastructure without modifications

### Technology Stack

- **Frontend**: React 19, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend**: Firebase 11 (Firestore, Authentication)
- **Media**: Cloudinary CDN
- **State Management**: React Context API, Custom Hooks
- **Routing**: React Router v6 with lazy loading
- **Forms**: React Hook Form with validation
- **Testing**: Vitest, React Testing Library


## Architecture

### System Architecture Overview

```mermaid
graph TB
    subgraph "Frontend Layer"
        A[React 19 SPA]
        B[React Router v6]
        C[Context Providers]
    end
    
    subgraph "Service Layer"
        D[CMS Service]
        E[Course Service]
        F[Batch Service]
        G[Enrollment Service]
        H[Finance Service]
    end
    
    subgraph "Backend Infrastructure"
        I[Firebase Auth]
        J[Firestore DB]
        K[Cloudinary CDN]
    end
    
    A --> B
    A --> C
    B --> D
    B --> E
    B --> F
    B --> G
    B --> H
    D --> J
    D --> K
    E --> J
    F --> J
    G --> J
    H --> J
    C --> I
```

### Module Structure

The system follows a feature-based architecture with clear separation of concerns:


**Workstream 1: CMS Admin Pages (9 modules)**
```
src/pages/admin/cms/
├── HeroManagement.jsx (existing - reference pattern)
├── AboutManagement.jsx (new)
├── CoursesManagement.jsx (new)
├── TrainersManagement.jsx (new)
├── TestimonialsManagement.jsx (new)
├── NoticesManagement.jsx (new)
├── FAQManagement.jsx (new)
├── DownloadsManagement.jsx (new)
├── ContactManagement.jsx (new)
└── SocialManagement.jsx (new)
```

**Workstream 2: Public Website Components**
```
src/components/website/
├── HeroSection.jsx (redesign)
├── StatisticsBar.jsx (redesign)
├── FeaturesGrid.jsx (redesign)
├── CoursesSection.jsx (redesign with filters)
├── TestimonialsCarousel.jsx (redesign)
└── Footer.jsx (comprehensive redesign)
```

**Workstream 3: Enterprise LMS Modules**
```
src/pages/admin/lms/
├── courses/
│   ├── CoursesList.jsx
│   ├── CourseForm.jsx
│   └── CurriculumBuilder.jsx
├── batches/
│   ├── BatchesList.jsx
│   ├── BatchForm.jsx
│   └── ScheduleBuilder.jsx
├── enrollments/
│   ├── EnrollmentsList.jsx
│   └── EnrollmentForm.jsx
├── finance/
│   ├── FinanceDashboard.jsx
│   ├── FeeStructures.jsx
│   └── PaymentRecords.jsx
└── reports/
    ├── ReportsDashboard.jsx
    └── ReportGenerator.jsx
```


### Routing Architecture

All new routes follow the existing pattern with role-based protection and lazy loading:

```javascript
// Admin CMS Routes (protected by admin/super_admin roles)
/admin/cms/hero          -> HeroManagement (existing)
/admin/cms/about         -> AboutManagement
/admin/cms/courses       -> CoursesManagement
/admin/cms/trainers      -> TrainersManagement
/admin/cms/testimonials  -> TestimonialsManagement
/admin/cms/notices       -> NoticesManagement
/admin/cms/faqs          -> FAQManagement
/admin/cms/downloads     -> DownloadsManagement
/admin/cms/contact       -> ContactManagement
/admin/cms/social        -> SocialManagement

// Enterprise LMS Routes (protected by admin/super_admin roles)
/admin/courses           -> Courses Management
/admin/batches           -> Batches Management
/admin/enrollments       -> Enrollments Management
/admin/finance           -> Finance Management
/admin/reports           -> Reports Dashboard
/admin/settings          -> System Settings (super_admin only)

// Public Website Routes (no authentication)
/                        -> Homepage with redesigned sections
/about                   -> About page with CMS data
/courses                 -> Courses listing with filters
/courses/:id             -> Course detail page
/testimonials            -> Testimonials page
/downloads               -> Downloads center
/contact                 -> Contact page
```

### Authentication & Authorization Flow

```mermaid
sequenceDiagram
    participant U as User
    participant R as Router
    participant A as AuthProvider
    participant P as ProtectedRoute
    participant F as Firebase Auth
    
    U->>R: Navigate to /admin/*
    R->>P: Check route protection
    P->>A: getUser()
    A->>F: currentUser
    F-->>A: User object + role
    A-->>P: User + role
    alt Role authorized
        P->>R: Render component
    else Role unauthorized
        P->>R: Redirect to /login
    end
```


## Components and Interfaces

### Shared UI Pattern: CMS Admin Pages

All 9 CMS admin pages follow the established pattern from HeroManagement.jsx:

**Component Structure:**
```jsx
export default function [Module]Management() {
  // State management
  const [data, setData] = useState(initialState);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  
  // Data fetching
  useEffect(() => {
    loadData();
  }, []);
  
  // CRUD operations
  const loadData = async () => { /* ... */ };
  const handleSave = async () => { /* ... */ };
  const handleCreate = async () => { /* ... */ };
  const handleUpdate = async () => { /* ... */ };
  const handleDelete = async () => { /* ... */ };
  
  // Render edit/preview modes
  return (
    <div className="space-y-6">
      <Header />
      {previewMode ? <PreviewView /> : <EditView />}
      <Modals />
    </div>
  );
}
```

**Common UI Elements:**
- Page header with title, description, preview toggle, save button
- Loading screen with Loader component during data fetch
- Card-based layout for form sections
- Modal dialogs for create/edit operations
- Confirmation dialogs for delete operations
- Success/error toast notifications
- Settings card with publish toggle


### CMS Service Interface

The existing CMS service provides all necessary CRUD methods. New pages will use these without modifications:

```javascript
// About Section
cmsService.getAboutSection() -> { data, error }
cmsService.updateAboutSection(data, userId) -> { success, error }

// Courses
cmsService.getCMSCourses() -> { data: Course[], error }
cmsService.createCMSCourse(data, userId) -> { success, data, error }
cmsService.updateCMSCourse(id, data, userId) -> { success, error }
cmsService.deleteCMSCourse(id) -> { success, error }

// Trainers
cmsService.getCMSTrainers() -> { data: Trainer[], error }
cmsService.createCMSTrainer(data, userId) -> { success, data, error }
cmsService.updateCMSTrainer(id, data, userId) -> { success, error }
cmsService.deleteCMSTrainer(id) -> { success, error }

// Testimonials
cmsService.getTestimonials() -> { data: Testimonial[], error }
cmsService.createTestimonial(data, userId) -> { success, data, error }
cmsService.updateTestimonial(id, data, userId) -> { success, error }
cmsService.deleteTestimonial(id) -> { success, error }

// Notices
cmsService.getNotices(status) -> { data: Notice[], error }
cmsService.createNotice(data, userId) -> { success, data, error }
cmsService.updateNotice(id, data, userId) -> { success, error }
cmsService.deleteNotice(id) -> { success, error }

// FAQs
cmsService.getFAQs(category) -> { data: FAQ[], error }
cmsService.createFAQ(data, userId) -> { success, data, error }
cmsService.updateFAQ(id, data, userId) -> { success, error }
cmsService.deleteFAQ(id) -> { success, error }

// Downloads
cmsService.getDownloads(category) -> { data: Download[], error }
cmsService.createDownload(data, userId) -> { success, data, error }
cmsService.deleteDownload(id) -> { success, error }

// Contact & Social
cmsService.getContactInfo() -> { data, error }
cmsService.updateContactInfo(data, userId) -> { success, error }
cmsService.getSocialLinks() -> { data, error }
cmsService.updateSocialLinks(data, userId) -> { success, error }

// Image Upload (shared utility)
cmsService.uploadCMSImage(file, folder) -> { url, error }
```


### New Services for Enterprise LMS

**Course Service Interface:**
```javascript
// src/services/admin/course.service.js
export const courseService = {
  // Courses CRUD
  getAllCourses(filters) -> { data: Course[], error }
  getCourseById(id) -> { data: Course, error }
  createCourse(data, userId) -> { success, data, error }
  updateCourse(id, data, userId) -> { success, error }
  deleteCourse(id, soft = true) -> { success, error }
  
  // Curriculum Management
  addModuleToCourseCurriculum(courseId, module) -> { success, error }
  updateModuleInCurriculum(courseId, moduleId, data) -> { success, error }
  deleteModuleFromCurriculum(courseId, moduleId) -> { success, error }
  
  // File Attachments
  uploadCourseMaterial(file, courseId, lessonId) -> { url, error }
  deleteCourseMaterial(url) -> { success, error }
}
```

**Batch Service Interface:**
```javascript
// src/services/admin/batch.service.js
export const batchService = {
  // Batches CRUD
  getAllBatches(filters) -> { data: Batch[], error }
  getBatchById(id) -> { data: Batch, error }
  createBatch(data, userId) -> { success, data, error }
  updateBatch(id, data, userId) -> { success, error }
  deleteBatch(id) -> { success, error }
  
  // Status Management
  updateBatchStatus(id, status) -> { success, error }
  calculateEnrollmentPercentage(batch) -> number
  checkCapacity(batchId) -> { available: boolean, remaining: number }
}
```

**Enrollment Service Interface:**
```javascript
// src/services/admin/enrollment.service.js
export const enrollmentService = {
  // Enrollments CRUD
  getAllEnrollments(filters) -> { data: Enrollment[], error }
  getEnrollmentById(id) -> { data: Enrollment, error }
  createEnrollment(data, userId) -> { success, data, error }
  updateEnrollmentStatus(id, status, reason, userId) -> { success, error }
  dropEnrollment(id, reason, userId) -> { success, error }
  
  // Prerequisites Check
  checkPrerequisites(studentId, courseId) -> { met: boolean, missing: Course[] }
  
  // Waitlist Management
  addToWaitlist(enrollmentData) -> { success, data, error }
  promoteFromWaitlist(batchId) -> { success, promoted: Enrollment[], error }
}
```


**Finance Service Interface:**
```javascript
// src/services/admin/finance.service.js
export const financeService = {
  // Fee Structures
  getFeeStructures(courseId = null) -> { data: FeeStructure[], error }
  createFeeStructure(data, userId) -> { success, data, error }
  updateFeeStructure(id, data, userId) -> { success, error }
  
  // Student Fees
  getStudentFees(filters) -> { data: StudentFee[], error }
  createStudentFeeRecord(enrollmentId, structureId) -> { success, data, error }
  calculateLateFee(feeId) -> { amount: number, error }
  
  // Payments
  recordPayment(paymentData, userId) -> { success, data, error }
  getPaymentHistory(studentId) -> { data: Payment[], error }
  
  // Invoices
  generateInvoice(paymentId) -> { pdfUrl: string, error }
  sendInvoiceEmail(paymentId, email) -> { success, error }
  
  // Reports
  getFinancialSummary(dateRange) -> { data: Summary, error }
  exportPaymentsReport(filters, format) -> { fileUrl: string, error }
}
```

**Reports Service Interface:**
```javascript
// src/services/admin/reports.service.js
export const reportsService = {
  // Attendance Reports
  generateAttendanceReport(filters) -> { data: Report, error }
  
  // Assignment Reports
  generateAssignmentReport(filters) -> { data: Report, error }
  
  // Performance Reports
  generatePerformanceReport(filters) -> { data: Report, error }
  
  // Financial Reports
  generateFinancialReport(filters) -> { data: Report, error }
  
  // Enrollment Reports
  generateEnrollmentReport(filters) -> { data: Report, error }
  
  // Export Utilities
  exportToPDF(reportData, title) -> { pdfUrl: string, error }
  exportToCSV(reportData) -> { csvContent: string, error }
  exportToExcel(reportData) -> { excelUrl: string, error }
  
  // Scheduled Reports
  createReportSchedule(config, userId) -> { success, data, error }
  getReportSchedules() -> { data: Schedule[], error }
  executeScheduledReport(scheduleId) -> { success, error }
}
```


### Public Website Components

**HeroSection Component:**
```jsx
interface HeroSectionProps {
  heroData: {
    heading: string;
    subHeading: string;
    backgroundImageURL: string;
    bannerImageURL: string;
    ctaButtons: Array<{
      text: string;
      link: string;
      type: 'primary' | 'secondary';
    }>;
    isPublished: boolean;
  }
}

// Features:
// - Gradient background with overlay
// - Responsive layout (stacked on mobile, 2-column on desktop)
// - Animated content with framer-motion
// - Theme-compliant button styles
// - Minimum height 600px desktop, 500px mobile
```

**StatisticsBar Component:**
```jsx
interface StatisticsBarProps {
  statistics: {
    studentsCount: number;
    coursesCount: number;
    trainersCount: number;
    graduatesCount: number;
    placementRate: number;
    isPublished: boolean;
  }
}

// Features:
// - Full-width gradient banner
// - 4 statistics in horizontal row (desktop)
// - 2x2 grid on mobile
// - Animated counters on viewport entry
// - Icon + number + label format
// - Number formatting with commas
```

**FeaturesGrid Component:**
```jsx
interface FeatureItem {
  icon: string; // lucide-react icon name
  title: string;
  description: string;
}

interface FeaturesGridProps {
  features: FeatureItem[];
}

// Features:
// - 2x2 grid layout
// - Card-based design with hover effects
// - Centered text alignment
// - Staggered fade-in animations
// - Responsive single-column on mobile
```


**CoursesSection Component:**
```jsx
interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  thumbnail: string;
  isFeatured: boolean;
  isPublished: boolean;
}

interface CoursesSectionProps {
  courses: Course[];
}

// Features:
// - Category filter tabs (All, Web Dev, Mobile Dev, AI/ML, Graphics, Other)
// - Horizontal scrollable container
// - Course cards with thumbnail, title, duration, description preview
// - "Featured" badge for featured courses
// - Navigation arrows for desktop scroll
// - Scroll snap behavior on mobile
// - Link to course detail page
// - Empty state message when no courses
```

**TestimonialsCarousel Component:**
```jsx
interface Testimonial {
  id: string;
  studentName: string;
  studentPhoto: string;
  course: string;
  rating: number; // 1-5
  reviewText: string;
  isPublished: boolean;
}

interface TestimonialsCarouselProps {
  testimonials: Testimonial[];
}

// Features:
// - Auto-play carousel (5-second interval)
// - Pause on hover
// - Previous/next navigation buttons
// - Dot indicators
// - Responsive: 1 on mobile, 2 on tablet, 3 on desktop
// - Circular student photo (80px)
// - Star rating display
// - Fade transition animations
// - Empty state handling
```


**Footer Component:**
```jsx
interface FooterData {
  about: {
    logo: string;
    description: string;
  };
  quickLinks: Array<{ label: string; path: string }>;
  courses: Course[]; // featured courses
  contact: {
    address: string;
    phone: string;
    email: string;
    officeHours: string;
  };
  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
    twitter: string;
    tiktok: string;
  };
}

// Features:
// - 4-column layout on desktop, stacked on mobile
// - Surface_Dark background (#111111)
// - White text with Secondary_Green hover effects
// - Social icons row below columns
// - Copyright text at bottom
// - External links open in new tab
// - Minimum height 400px desktop
// - Fully responsive
```

## Data Models

### Firestore Collections Schema

**cms_courses Collection:**
```javascript
{
  id: string,
  title: string,
  description: string,
  category: string,
  duration: string,
  thumbnail: string,
  features: string[],
  prerequisites: string[],
  syllabus: string,
  order: number,
  isFeatured: boolean,
  isPublished: boolean,
  createdAt: Timestamp,
  createdBy: string,
  updatedAt: Timestamp,
  updatedBy: string
}
```


**cms_trainers Collection:**
```javascript
{
  id: string,
  name: string,
  designation: string,
  specialization: string,
  bio: string,
  photo: string, // 400x400px
  socialLinks: {
    linkedin: string,
    github: string,
    twitter: string,
    website: string
  },
  order: number,
  isFeatured: boolean,
  isPublished: boolean,
  createdAt: Timestamp,
  createdBy: string,
  updatedAt: Timestamp,
  updatedBy: string
}
```

**cms_testimonials Collection:**
```javascript
{
  id: string,
  studentName: string,
  studentPhoto: string, // 200x200px
  course: string,
  rating: number, // 1-5
  reviewText: string,
  order: number,
  isPublished: boolean,
  createdAt: Timestamp,
  createdBy: string,
  updatedAt: Timestamp,
  updatedBy: string
}
```

**cms_notices Collection:**
```javascript
{
  id: string,
  title: string,
  content: string,
  priority: 'low' | 'medium' | 'high' | 'urgent',
  expiryDate: Timestamp,
  targetAudience: 'all' | 'students' | 'trainers' | 'admins',
  status: 'active' | 'expired',
  isPublished: boolean,
  createdAt: Timestamp,
  createdBy: string,
  updatedAt: Timestamp,
  updatedBy: string
}
```


**cms_faqs Collection:**
```javascript
{
  id: string,
  question: string,
  answer: string,
  category: 'admissions' | 'courses' | 'fees' | 'technical' | 'general',
  order: number,
  isPublished: boolean,
  createdAt: Timestamp,
  createdBy: string,
  updatedAt: Timestamp,
  updatedBy: string
}
```

**cms_downloads Collection:**
```javascript
{
  id: string,
  fileName: string,
  description: string,
  category: 'syllabus' | 'assignments' | 'notes' | 'software' | 'forms' | 'other',
  fileUrl: string,
  fileType: string, // PDF, DOCX, XLSX, ZIP
  fileSize: number, // bytes
  downloadCount: number,
  isPublished: boolean,
  createdAt: Timestamp,
  createdBy: string,
  updatedAt: Timestamp,
  updatedBy: string
}
```

**courses Collection (Enterprise LMS):**
```javascript
{
  courseId: string,
  courseCode: string, // unique alphanumeric 6-10 chars
  title: string,
  description: string,
  category: string,
  duration: number, // weeks
  prerequisites: string[],
  curriculum: Array<{
    moduleId: string,
    moduleTitle: string,
    lessons: Array<{
      lessonId: string,
      lessonTitle: string,
      topics: string[],
      learningObjectives: string[],
      estimatedDuration: number, // minutes
      materials: Array<{
        name: string,
        type: 'pdf' | 'video' | 'document',
        url: string
      }>
    }>
  }>,
  instructorId: string,
  batchIds: string[],
  capacity: number,
  enrolledCount: number,
  status: 'draft' | 'active' | 'archived' | 'discontinued',
  versionHistory: Array<{
    version: number,
    data: object,
    changedAt: Timestamp,
    changedBy: string
  }>,
  createdAt: Timestamp,
  createdBy: string,
  updatedAt: Timestamp,
  updatedBy: string,
  isDeleted: boolean
}
```

