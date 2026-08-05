# Requirements Document

## Introduction

This document specifies the requirements for completing the SMIT LMS (Saylani Mass IT Training) Learning Management System. The system is an existing React 19 + Firebase 11 application with completed User Management, Admission System, and CMS Core modules. This specification covers three major work streams to achieve production readiness: CMS Module UI completion, Website redesign, and Enterprise LMS feature implementation.

The completion focuses on building upon existing infrastructure without breaking changes, following established patterns, and maintaining the locked color scheme throughout all new implementations.

## Glossary

- **LMS**: Learning Management System - the complete educational platform for SMIT
- **CMS**: Content Management System - the admin interface for managing website content
- **CMS_Service**: The existing service layer with 45+ methods in `cms.service.js`
- **Admin**: A user with role 'admin' or 'super_admin' who manages system content
- **Public_Website**: The front-facing website accessible to all visitors
- **Student_Portal**: The authenticated area for enrolled students
- **Trainer_Portal**: The authenticated area for teaching staff
- **Admin_Portal**: The authenticated area for administrative staff
- **Firestore**: Firebase Cloud Firestore NoSQL database
- **Cloudinary**: Cloud-based image and file hosting CDN service
- **Theme_Tokens**: Tailwind CSS configuration tokens for the locked color scheme
- **Primary_Blue**: #1E5AA8 (default), #3B7DD8 (light), #154080 (dark)
- **Secondary_Green**: #7CB342 (default), #9CCC65 (light), #558B2F (dark)
- **CRUD**: Create, Read, Update, Delete operations
- **UI_Pattern**: The established component structure from existing CMS pages
- **Service_Method**: Pre-existing backend function in CMS_Service
- **Route_Protection**: Role-based access control for authenticated routes
- **Lazy_Loading**: Dynamic import of components to optimize bundle size
- **WCAG_AA**: Web Content Accessibility Guidelines Level AA compliance
- **Enterprise_LMS**: Feature set comparable to Canvas, Moodle, Google Classroom

## Requirements

### Requirement 1: CMS Module UI Pages Completion

**User Story:** As an Admin, I want complete UI pages for all 9 remaining CMS modules, so that I can manage all website content through the admin interface without code changes.

#### Acceptance Criteria

1. THE LMS SHALL provide 9 additional CMS admin pages following the established UI_Pattern from HeroManagement.jsx
2. WHEN an Admin accesses any CMS module page, THE LMS SHALL display a responsive interface with edit and preview modes
3. THE LMS SHALL use existing Service_Methods from CMS_Service for all data operations
4. THE LMS SHALL apply Route_Protection requiring 'admin' or 'super_admin' role for all CMS pages
5. THE LMS SHALL integrate all 9 pages into the routing system with Lazy_Loading
6. THE LMS SHALL add navigation menu items for all 9 modules in the Admin sidebar
7. THE LMS SHALL use only Theme_Tokens from tailwind.config.js for all styling

### Requirement 2: About Section Editor UI

**User Story:** As an Admin, I want to edit the About section content, so that I can update the organization's vision, mission, and objectives.

#### Acceptance Criteria

1. THE LMS SHALL create AboutManagement.jsx page at `/admin/cms/about` route
2. WHEN an Admin loads the About page, THE LMS SHALL fetch data using `cmsService.getAboutSection()`
3. THE LMS SHALL provide input fields for title, description, vision statement, mission statement
4. THE LMS SHALL provide an array editor for objectives allowing add, edit, delete, and reorder operations
5. THE LMS SHALL provide multi-image upload functionality using Cloudinary folder `smit-lms/cms/about`
6. THE LMS SHALL validate that title is required and between 10-200 characters
7. THE LMS SHALL validate that description is required and between 50-2000 characters
8. WHEN an Admin clicks Save, THE LMS SHALL call `cmsService.updateAboutSection()` with form data
9. THE LMS SHALL display a preview mode showing formatted content as it will appear on Public_Website
10. THE LMS SHALL provide a publish/unpublish toggle controlling the `isPublished` field
11. THE LMS SHALL track `updatedBy` and `updatedAt` fields automatically
12. THE LMS SHALL display loading states during data fetch and save operations
13. THE LMS SHALL display success confirmation after successful save operations
14. THE LMS SHALL display error messages if save operations fail

### Requirement 3: Courses Management UI

**User Story:** As an Admin, I want to manage course listings displayed on the public website, so that visitors can see current course offerings.

#### Acceptance Criteria

1. THE LMS SHALL create CoursesManagement.jsx page at `/admin/cms/courses` route
2. WHEN an Admin loads the Courses page, THE LMS SHALL fetch courses using `cmsService.getCourses()`
3. THE LMS SHALL display courses in a table with columns: thumbnail, title, description, duration, status, order, actions
4. THE LMS SHALL provide a Create Course button opening a modal form
5. WHEN an Admin clicks Create, THE LMS SHALL display a modal with fields: title, description, duration, category, thumbnail upload, features array, prerequisites, syllabus, visibility
6. THE LMS SHALL validate course title as required and unique within 5-100 characters
7. THE LMS SHALL validate duration as a positive number with unit selection (weeks, months)
8. THE LMS SHALL upload course thumbnails to Cloudinary folder `smit-lms/cms/courses`
9. WHEN an Admin clicks Save, THE LMS SHALL call `cmsService.createCourse()` with form data
10. WHEN an Admin clicks Edit on a course, THE LMS SHALL open the modal pre-filled with course data
11. WHEN an Admin updates a course, THE LMS SHALL call `cmsService.updateCourse()` with updated data
12. WHEN an Admin clicks Delete, THE LMS SHALL display confirmation modal before calling `cmsService.deleteCourse()`
13. THE LMS SHALL provide drag-and-drop reordering calling `cmsService.reorderCourses()` on change
14. THE LMS SHALL provide a Featured toggle marking courses as featured
15. THE LMS SHALL provide search functionality filtering courses by title or category
16. THE LMS SHALL display statistics showing total courses, published courses, draft courses, featured courses

### Requirement 4: Trainers Management UI

**User Story:** As an Admin, I want to manage trainer profiles displayed on the public website, so that visitors can learn about our teaching staff.

#### Acceptance Criteria

1. THE LMS SHALL create TrainersManagement.jsx page at `/admin/cms/trainers` route
2. WHEN an Admin loads the Trainers page, THE LMS SHALL fetch trainers using `cmsService.getTrainers()`
3. THE LMS SHALL display trainers in a grid layout with photo, name, designation, specialization, and actions
4. THE LMS SHALL provide a Create Trainer button opening a modal form
5. WHEN creating a trainer, THE LMS SHALL require fields: name, designation, specialization, bio, photo, social media links
6. THE LMS SHALL validate trainer name as required within 3-100 characters
7. THE LMS SHALL validate bio as required within 50-500 characters
8. THE LMS SHALL upload trainer photos to Cloudinary folder `smit-lms/cms/trainers` with dimensions 400x400px
9. THE LMS SHALL provide input fields for social links: LinkedIn, GitHub, Twitter, Website
10. THE LMS SHALL validate social links as valid URLs when provided
11. WHEN an Admin saves a trainer, THE LMS SHALL call `cmsService.createTrainer()` or `cmsService.updateTrainer()`
12. WHEN an Admin deletes a trainer, THE LMS SHALL show confirmation before calling `cmsService.deleteTrainer()`
13. THE LMS SHALL provide a Featured toggle to highlight specific trainers
14. THE LMS SHALL provide search functionality filtering by name, designation, or specialization
15. THE LMS SHALL display statistics: total trainers, featured trainers, trainers by specialization

### Requirement 5: Testimonials Management UI

**User Story:** As an Admin, I want to manage student testimonials and reviews, so that visitors can see authentic success stories.

#### Acceptance Criteria

1. THE LMS SHALL create TestimonialsManagement.jsx page at `/admin/cms/testimonials` route
2. WHEN an Admin loads the Testimonials page, THE LMS SHALL fetch testimonials using `cmsService.getTestimonials()`
3. THE LMS SHALL display testimonials in a list with student photo, name, course, review text, rating, and actions
4. THE LMS SHALL provide a Create Testimonial button opening a modal form
5. WHEN creating a testimonial, THE LMS SHALL require: student name, course, review text, rating, photo
6. THE LMS SHALL validate student name as required within 3-100 characters
7. THE LMS SHALL validate review text as required within 50-500 characters
8. THE LMS SHALL provide a star rating input with 1-5 stars as integers
9. THE LMS SHALL upload student photos to Cloudinary folder `smit-lms/cms/testimonials` with dimensions 200x200px
10. WHEN an Admin saves a testimonial, THE LMS SHALL call `cmsService.createTestimonial()` or `cmsService.updateTestimonial()`
11. THE LMS SHALL provide drag-and-drop reordering for testimonial display order
12. THE LMS SHALL provide a publish/unpublish toggle for each testimonial
13. WHEN an Admin deletes a testimonial, THE LMS SHALL show confirmation before calling `cmsService.deleteTestimonial()`
14. THE LMS SHALL display statistics: total testimonials, published testimonials, average rating
15. THE LMS SHALL provide search functionality filtering by student name or course

### Requirement 6: Notices Board Management UI

**User Story:** As an Admin, I want to manage important notices and announcements, so that students and visitors stay informed about updates.

#### Acceptance Criteria

1. THE LMS SHALL create NoticesManagement.jsx page at `/admin/cms/notices` route
2. WHEN an Admin loads the Notices page, THE LMS SHALL fetch notices using `cmsService.getNotices()`
3. THE LMS SHALL display notices in a table with columns: title, content preview, priority, expiry date, status, actions
4. THE LMS SHALL provide a Create Notice button opening a modal form
5. WHEN creating a notice, THE LMS SHALL require: title, content, priority level, expiry date, target audience
6. THE LMS SHALL validate title as required within 10-200 characters
7. THE LMS SHALL validate content as required within 20-2000 characters
8. THE LMS SHALL provide priority level selection: low, medium, high, urgent
9. THE LMS SHALL provide expiry date picker allowing future dates only
10. THE LMS SHALL provide target audience selection: all, students, trainers, admins
11. WHEN an Admin saves a notice, THE LMS SHALL call `cmsService.createNotice()` or `cmsService.updateNotice()`
12. THE LMS SHALL automatically set notice status to "expired" WHEN current date exceeds expiry date
13. THE LMS SHALL provide filter options for priority, status, and target audience
14. WHEN an Admin deletes a notice, THE LMS SHALL show confirmation before calling `cmsService.deleteNotice()`
15. THE LMS SHALL display statistics: total notices, active notices, expired notices, by priority
16. THE LMS SHALL sort notices by priority descending and creation date descending by default

### Requirement 7: FAQ Management UI

**User Story:** As an Admin, I want to manage frequently asked questions organized by categories, so that visitors can find answers easily.

#### Acceptance Criteria

1. THE LMS SHALL create FAQManagement.jsx page at `/admin/cms/faqs` route
2. WHEN an Admin loads the FAQs page, THE LMS SHALL fetch FAQs using `cmsService.getFAQs()`
3. THE LMS SHALL display FAQs grouped by category with expandable sections
4. THE LMS SHALL provide a Create FAQ button opening a modal form
5. WHEN creating an FAQ, THE LMS SHALL require: question, answer, category
6. THE LMS SHALL validate question as required within 10-300 characters
7. THE LMS SHALL validate answer as required within 20-2000 characters
8. THE LMS SHALL provide category selection: admissions, courses, fees, technical, general
9. THE LMS SHALL allow Admins to create new categories through a separate input
10. WHEN an Admin saves an FAQ, THE LMS SHALL call `cmsService.createFAQ()` or `cmsService.updateFAQ()`
11. THE LMS SHALL provide drag-and-drop reordering within each category
12. THE LMS SHALL provide category filter dropdown to view FAQs by specific category
13. THE LMS SHALL provide search functionality filtering questions and answers
14. WHEN an Admin deletes an FAQ, THE LMS SHALL show confirmation before calling `cmsService.deleteFAQ()`
15. THE LMS SHALL display statistics: total FAQs, FAQs per category, most viewed categories
16. THE LMS SHALL provide a publish/unpublish toggle for each FAQ

### Requirement 8: Downloads Center Management UI

**User Story:** As an Admin, I want to manage downloadable resources organized by categories, so that students can access course materials and documents.

#### Acceptance Criteria

1. THE LMS SHALL create DownloadsManagement.jsx page at `/admin/cms/downloads` route
2. WHEN an Admin loads the Downloads page, THE LMS SHALL fetch files using `cmsService.getDownloads()`
3. THE LMS SHALL display files in a table with columns: name, file type, category, file size, download count, upload date, actions
4. THE LMS SHALL provide an Upload File button opening a modal form
5. WHEN uploading a file, THE LMS SHALL require: file name, description, category, file upload
6. THE LMS SHALL accept file formats: PDF, DOCX, XLSX, ZIP with maximum size 50MB per file
7. THE LMS SHALL upload files to Cloudinary folder `smit-lms/cms/downloads`
8. THE LMS SHALL provide category selection: syllabus, assignments, notes, software, forms, other
9. THE LMS SHALL validate file name as required within 5-200 characters
10. WHEN an Admin saves a download, THE LMS SHALL call `cmsService.createDownload()` with file metadata and URL
11. THE LMS SHALL display upload progress bar during file upload operations
12. THE LMS SHALL extract and store file metadata: name, type, size, upload date
13. THE LMS SHALL track download count incrementing when Public_Website users download files
14. THE LMS SHALL provide category filter to view files by specific category
15. THE LMS SHALL provide search functionality filtering by file name or description
16. WHEN an Admin deletes a file, THE LMS SHALL show confirmation before calling `cmsService.deleteDownload()`
17. THE LMS SHALL display statistics: total files, total downloads, most downloaded files, storage usage
18. THE LMS SHALL provide a publish/unpublish toggle controlling file visibility

### Requirement 9: Contact Information Management UI

**User Story:** As an Admin, I want to manage contact information and office details, so that visitors can reach the organization through multiple channels.

#### Acceptance Criteria

1. THE LMS SHALL create ContactManagement.jsx page at `/admin/cms/contact` route
2. WHEN an Admin loads the Contact page, THE LMS SHALL fetch data using `cmsService.getContactInfo()`
3. THE LMS SHALL provide input fields for: organization name, primary email, primary phone, WhatsApp number, address, city, postal code
4. THE LMS SHALL validate email format as valid email address
5. THE LMS SHALL validate phone numbers as valid Pakistani phone format: +92-XXX-XXXXXXX
6. THE LMS SHALL provide office hours editor with day-wise timings (Monday-Sunday)
7. THE LMS SHALL provide a map integration section for Google Maps embed URL
8. THE LMS SHALL allow multiple location entries for different campuses
9. WHEN managing multiple locations, THE LMS SHALL require: location name, address, phone, map coordinates
10. WHEN an Admin saves contact info, THE LMS SHALL call `cmsService.updateContactInfo()` with form data
11. THE LMS SHALL validate that at least one contact method (email or phone) is provided
12. THE LMS SHALL provide a preview mode showing formatted contact information
13. THE LMS SHALL track `updatedBy` and `updatedAt` fields automatically
14. THE LMS SHALL display success confirmation after save operations

### Requirement 10: Social Media Links Management UI

**User Story:** As an Admin, I want to manage social media profile links, so that visitors can connect with the organization on various platforms.

#### Acceptance Criteria

1. THE LMS SHALL create SocialManagement.jsx page at `/admin/cms/social` route
2. WHEN an Admin loads the Social page, THE LMS SHALL fetch data using `cmsService.getSocialLinks()`
3. THE LMS SHALL provide input fields for: Facebook URL, Instagram URL, LinkedIn URL, YouTube URL, Twitter URL, TikTok URL, WhatsApp link
4. THE LMS SHALL validate each URL as a valid URL format when provided (all fields optional)
5. THE LMS SHALL display platform icons next to each input field for visual clarity
6. THE LMS SHALL provide a toggle for each platform to enable/disable display on Public_Website
7. WHEN an Admin saves social links, THE LMS SHALL call `cmsService.updateSocialLinks()` with form data
8. THE LMS SHALL provide a preview section showing social icons as they will appear on website footer
9. THE LMS SHALL validate that at least one social platform URL is provided
10. THE LMS SHALL display real-time validation feedback for URL format errors
11. THE LMS SHALL track `updatedBy` and `updatedAt` fields automatically
12. THE LMS SHALL display success confirmation after save operations
13. THE LMS SHALL provide a "Copy to Clipboard" button for each validated URL

### Requirement 11: Website Section Redesign - Hero Banner

**User Story:** As a visitor, I want to see an attractive hero section with clear messaging, so that I understand the value proposition immediately upon landing.

#### Acceptance Criteria

1. WHEN a visitor loads the homepage, THE Public_Website SHALL display a hero section with gradient background using Theme_Tokens
2. THE Public_Website SHALL display the main heading from CMS hero data in large, bold typography
3. THE Public_Website SHALL display the subheading below the main heading with body text styling
4. THE Public_Website SHALL display hero banner image on the right side as a floating card on desktop layouts
5. WHEN viewport width is less than 768px, THE Public_Website SHALL stack banner image above text content
6. THE Public_Website SHALL render CTA buttons from CMS data with primary and secondary variants using Theme_Tokens
7. THE Public_Website SHALL apply hover animations to CTA buttons showing scale and shadow effects
8. THE Public_Website SHALL display background image with overlay gradient maintaining 4.5:1 text contrast ratio
9. THE Public_Website SHALL apply fade-in animations to heading, subheading, and CTA buttons on page load
10. THE Public_Website SHALL ensure hero section height is minimum 600px on desktop and 500px on mobile
11. THE Public_Website SHALL render hero content only WHEN `isPublished` field is true in CMS data

### Requirement 12: Website Section Redesign - Statistics Bar

**User Story:** As a visitor, I want to see key statistics in an attractive format, so that I can quickly understand the organization's scale and impact.

#### Acceptance Criteria

1. WHEN a visitor scrolls to the statistics section, THE Public_Website SHALL display a full-width gradient banner using `bg-gradient-primary`
2. THE Public_Website SHALL display 4 statistic blocks in a horizontal row on desktop layouts
3. WHEN viewport width is less than 768px, THE Public_Website SHALL stack statistic blocks in 2x2 grid
4. THE Public_Website SHALL fetch statistics from CMS using `cmsService.getStatistics()`
5. THE Public_Website SHALL display each statistic with: animated counter, label, and icon
6. THE Public_Website SHALL animate counters from 0 to target value WHEN statistics section enters viewport
7. THE Public_Website SHALL use framer-motion for smooth counter animations over 2 seconds duration
8. THE Public_Website SHALL display icons in Secondary_Green color with 48px size on desktop
9. THE Public_Website SHALL format large numbers with commas for thousands separators (e.g., 10,000)
10. THE Public_Website SHALL display percentage values with "%" suffix
11. THE Public_Website SHALL render statistics only WHEN `isPublished` field is true in CMS data
12. THE Public_Website SHALL maintain statistics bar readability with white text on gradient background

### Requirement 13: Website Section Redesign - Feature Icons Grid

**User Story:** As a visitor, I want to see key features highlighted with icons, so that I can quickly understand what makes the program unique.

#### Acceptance Criteria

1. WHEN a visitor views the features section, THE Public_Website SHALL display 4 feature blocks in a 2x2 grid layout
2. THE Public_Website SHALL display a centered heading "Why Choose SMIT?" above the feature grid
3. THE Public_Website SHALL display each feature block with: icon (64px), title, and description
4. THE Public_Website SHALL use lucide-react icons with Primary_Blue color for feature icons
5. THE Public_Website SHALL apply card styling with white background, border-radius, and hover shadow effects
6. WHEN a user hovers over a feature card, THE Public_Website SHALL apply scale transform and elevated shadow
7. WHEN viewport width is less than 768px, THE Public_Website SHALL display features in single column layout
8. THE Public_Website SHALL fetch feature content from CMS about section `features` array
9. THE Public_Website SHALL apply fade-in animations staggered by 100ms delay per card
10. THE Public_Website SHALL ensure feature titles are 3-50 characters and descriptions are 20-200 characters
11. THE Public_Website SHALL center-align all text within feature cards
12. THE Public_Website SHALL maintain consistent spacing of 24px between feature cards

### Requirement 14: Website Section Redesign - Courses Section with Filters

**User Story:** As a visitor, I want to browse courses with category filters and horizontal scrolling, so that I can find relevant courses easily.

#### Acceptance Criteria

1. WHEN a visitor views the courses section, THE Public_Website SHALL display a heading "Explore Our Courses"
2. THE Public_Website SHALL display category filter tabs above the course cards (All, Web Development, Mobile Development, AI/ML, Graphics Design, Other)
3. WHEN a visitor clicks a category tab, THE Public_Website SHALL filter courses showing only matching category
4. THE Public_Website SHALL display filtered courses in a horizontal scrollable container
5. THE Public_Website SHALL display course cards with: thumbnail image, title, duration, description preview, "Learn More" button
6. THE Public_Website SHALL fetch courses from CMS using `cmsService.getCourses()` with `isPublished: true` filter
7. THE Public_Website SHALL display only published and non-deleted courses
8. THE Public_Website SHALL apply card styling with 16px border-radius and shadow-card
9. WHEN a user hovers over a course card, THE Public_Website SHALL apply shadow-card-hover and slight lift animation
10. THE Public_Website SHALL enable horizontal scrolling with scroll snap behavior on mobile devices
11. THE Public_Website SHALL display left/right navigation arrows for desktop horizontal scroll
12. THE Public_Website SHALL truncate course descriptions to 100 characters with ellipsis
13. THE Public_Website SHALL mark featured courses with a "Featured" badge in Primary_Blue
14. THE Public_Website SHALL link "Learn More" button to course detail page at `/courses/:courseId`
15. WHEN no courses exist for selected category, THE Public_Website SHALL display "No courses available in this category" message

### Requirement 15: Website Section Redesign - Student Reviews Carousel

**User Story:** As a visitor, I want to see authentic student testimonials with photos and ratings, so that I can trust the quality of education.

#### Acceptance Criteria

1. WHEN a visitor views the testimonials section, THE Public_Website SHALL display a heading "What Our Students Say"
2. THE Public_Website SHALL fetch testimonials from CMS using `cmsService.getTestimonials()` with `isPublished: true` filter
3. THE Public_Website SHALL display testimonials in a carousel with auto-play every 5 seconds
4. THE Public_Website SHALL display each testimonial with: student photo (circular, 80px), name, course, star rating, review text
5. THE Public_Website SHALL render star ratings as filled/unfilled star icons based on rating value 1-5
6. THE Public_Website SHALL display 1 testimonial on mobile, 2 on tablet, 3 on desktop viewports
7. THE Public_Website SHALL provide previous/next navigation buttons for manual carousel control
8. THE Public_Website SHALL provide dot indicators at bottom showing total testimonials and current position
9. WHEN a user hovers over the carousel, THE Public_Website SHALL pause auto-play
10. THE Public_Website SHALL apply fade transition animation between testimonial slides over 500ms
11. THE Public_Website SHALL display testimonials with white card background and shadow-card styling
12. THE Public_Website SHALL ensure review text is maximum 300 characters per testimonial
13. WHEN no testimonials exist, THE Public_Website SHALL display "No testimonials available" message

### Requirement 16: Website Footer Redesign

**User Story:** As a visitor, I want a comprehensive footer with links and contact information, so that I can navigate to important pages and find contact details easily.

#### Acceptance Criteria

1. THE Public_Website SHALL display a footer with Surface_Dark background (#111111) and white text
2. THE Public_Website SHALL organize footer content in 4 columns on desktop: About, Quick Links, Courses, Contact
3. WHEN viewport width is less than 1024px, THE Public_Website SHALL stack footer columns vertically
4. THE Public_Website SHALL display organization logo and short description (100 characters) in About column
5. THE Public_Website SHALL display Quick Links: Home, About Us, Admissions, Courses, Gallery, Events, FAQs, Contact
6. THE Public_Website SHALL display popular course links fetched from featured courses in Courses column
7. THE Public_Website SHALL fetch contact information from CMS using `cmsService.getContactInfo()`
8. THE Public_Website SHALL display in Contact column: address, phone, email, office hours
9. THE Public_Website SHALL fetch social media links from CMS using `cmsService.getSocialLinks()`
10. THE Public_Website SHALL display social media icons below footer columns with links to respective platforms
11. THE Public_Website SHALL render social icons with 24px size and white color with hover effect to Secondary_Green
12. THE Public_Website SHALL display copyright text at bottom center: "© 2024 Saylani Mass IT Training. All rights reserved."
13. THE Public_Website SHALL apply hover effect to footer links changing color to Secondary_Green
14. THE Public_Website SHALL ensure footer links open in same tab for internal links and new tab for external links
15. THE Public_Website SHALL maintain footer minimum height of 400px on desktop and auto height on mobile

### Requirement 17: Enterprise LMS - Course Management Module

**User Story:** As an Admin, I want comprehensive course management tools, so that I can create and maintain course catalogs with curriculum details.

#### Acceptance Criteria

1. THE LMS SHALL provide a Course Management page at `/admin/courses` route protected by Admin role
2. WHEN an Admin accesses Course Management, THE LMS SHALL display a dashboard with: total courses, active courses, archived courses, total enrolled students
3. THE LMS SHALL provide a Create Course button opening a multi-step form
4. WHEN creating a course, THE LMS SHALL require: course code, title, description, category, duration, prerequisites, instructor assignment, enrollment capacity
5. THE LMS SHALL validate course code as unique alphanumeric 6-10 characters
6. THE LMS SHALL validate title as required within 10-200 characters
7. THE LMS SHALL validate description as required within 100-2000 characters
8. THE LMS SHALL provide category selection from predefined list extendable by Admins
9. THE LMS SHALL provide a curriculum builder allowing Admins to add modules, lessons, and topics hierarchically
10. WHEN building curriculum, THE LMS SHALL allow adding: module title, lesson title, topics, learning objectives, estimated duration per lesson
11. THE LMS SHALL allow file attachments per lesson (PDF, video links, documents) stored in Cloudinary `smit-lms/courses/materials`
12. THE LMS SHALL provide instructor assignment dropdown populated from trainers with `status: active`
13. THE LMS SHALL provide batch assignment allowing multiple batch associations per course
14. THE LMS SHALL save course data to Firestore collection `courses` with fields: courseId, courseCode, title, description, category, duration, prerequisites, curriculum, instructorId, batchIds, capacity, enrolledCount, status, createdBy, createdAt, updatedBy, updatedAt
15. WHEN an Admin updates a course, THE LMS SHALL track version history storing previous course data
16. THE LMS SHALL provide course status management: draft, active, archived, discontinued
17. THE LMS SHALL provide search and filter by: status, category, instructor, batch
18. WHEN an Admin deletes a course, THE LMS SHALL perform soft delete setting `isDeleted: true` if enrollments exist, otherwise allow hard delete

### Requirement 18: Enterprise LMS - Batch Management System

**User Story:** As an Admin, I want to manage student batches with schedules and capacity, so that I can organize classes effectively.

#### Acceptance Criteria

1. THE LMS SHALL provide a Batch Management page at `/admin/batches` route protected by Admin role
2. WHEN an Admin accesses Batch Management, THE LMS SHALL display statistics: total batches, active batches, completed batches, total students enrolled
3. THE LMS SHALL provide a Create Batch button opening a form modal
4. WHEN creating a batch, THE LMS SHALL require: batch code, batch name, course assignment, start date, end date, schedule, capacity, trainer assignment
5. THE LMS SHALL validate batch code as unique alphanumeric 6-10 characters
6. THE LMS SHALL validate batch name as required within 5-100 characters
7. THE LMS SHALL validate end date as after start date
8. THE LMS SHALL provide schedule builder allowing day-wise timing configuration (Monday-Sunday with start/end times)
9. THE LMS SHALL validate that schedule times are in 24-hour format HH:MM
10. THE LMS SHALL provide capacity as positive integer with default 30 and maximum 100
11. THE LMS SHALL allow single course assignment per batch from active courses
12. THE LMS SHALL allow single primary trainer and multiple co-trainers assignment
13. THE LMS SHALL save batch data to Firestore collection `batches` with fields: batchId, batchCode, batchName, courseId, startDate, endDate, schedule, capacity, enrolledCount, trainerId, coTrainerIds, status, location, createdBy, createdAt, updatedBy, updatedAt
14. THE LMS SHALL automatically calculate and display enrollment percentage: (enrolledCount / capacity) * 100
15. THE LMS SHALL provide batch status: upcoming, ongoing, completed, cancelled
16. THE LMS SHALL automatically update status to "ongoing" WHEN current date is between start and end dates
17. THE LMS SHALL automatically update status to "completed" WHEN current date exceeds end date
18. WHEN enrolled students exceed 80% capacity, THE LMS SHALL display a warning badge "Near Capacity"
19. WHEN capacity is reached, THE LMS SHALL prevent new enrollments and display "Batch Full" status
20. THE LMS SHALL provide search and filter by: status, course, trainer, date range
21. THE LMS SHALL allow batch editing with validation preventing capacity reduction below current enrolledCount

### Requirement 19: Enterprise LMS - Enrollment System

**User Story:** As an Admin, I want to enroll students in courses and batches with prerequisite checking, so that students are placed appropriately.

#### Acceptance Criteria

1. THE LMS SHALL provide an Enrollment page at `/admin/enrollments` route protected by Admin role
2. WHEN an Admin accesses Enrollments, THE LMS SHALL display statistics: total enrollments, active enrollments, completed enrollments, pending approvals
3. THE LMS SHALL provide an Enroll Student button opening a multi-step enrollment form
4. WHEN enrolling a student, THE LMS SHALL require: student selection, course selection, batch selection, enrollment date
5. THE LMS SHALL provide student search by: studentId, name, email, phone with autocomplete
6. THE LMS SHALL display selected student's current enrollments and completed courses
7. THE LMS SHALL validate that selected course has available batches with capacity
8. WHEN a course has prerequisites, THE LMS SHALL check student's completed courses against prerequisites
9. IF prerequisites are not met, THE LMS SHALL display warning message and require Admin confirmation to proceed
10. THE LMS SHALL validate that selected batch has available capacity (enrolledCount < capacity)
11. IF batch is full, THE LMS SHALL prevent enrollment and suggest waitlist or alternative batches
12. THE LMS SHALL provide waitlist functionality allowing enrollment with `status: waitlisted` when batch is full
13. THE LMS SHALL save enrollment to Firestore collection `enrollments` with fields: enrollmentId, studentId, courseId, batchId, enrollmentDate, status, completionPercentage, grade, certificateIssued, createdBy, createdAt, updatedBy, updatedAt
14. WHEN enrollment is created, THE LMS SHALL increment batch.enrolledCount by 1
15. WHEN enrollment is created, THE LMS SHALL increment course.enrolledCount by 1
16. THE LMS SHALL provide enrollment status: active, completed, dropped, suspended, waitlisted
17. THE LMS SHALL allow Admins to change enrollment status with reason notes
18. WHEN an Admin drops an enrollment, THE LMS SHALL decrement batch.enrolledCount and course.enrolledCount
19. THE LMS SHALL provide search and filter enrollments by: student, course, batch, status, date range
20. THE LMS SHALL display enrollments in table with columns: studentId, studentName, course, batch, enrollmentDate, status, progress, actions

### Requirement 20: Enterprise LMS - Finance Module

**User Story:** As an Admin, I want to manage student fees, payments, and financial records, so that I can track payment status and generate invoices.

#### Acceptance Criteria

1. THE LMS SHALL provide a Finance Management page at `/admin/finance` route protected by Admin role
2. WHEN an Admin accesses Finance, THE LMS SHALL display statistics: total revenue, pending payments, completed payments, overdue payments
3. THE LMS SHALL provide a Fee Structure submenu allowing Admins to define fee structures per course
4. WHEN creating fee structure, THE LMS SHALL require: course selection, total fee amount, installment plan (single/multiple), due dates, late fee policy
5. THE LMS SHALL save fee structures to Firestore collection `fee_structures` with fields: structureId, courseId, totalFee, currency, installments array (amount, dueDate, description), lateFeePercentage, gracePeriodDays
6. THE LMS SHALL automatically create fee records in collection `student_fees` WHEN a student enrolls in a course
7. THE LMS SHALL save student fee records with fields: feeId, studentId, enrollmentId, courseId, structureId, totalAmount, paidAmount, remainingAmount, installments array, status, createdAt, updatedAt
8. THE LMS SHALL calculate remainingAmount as: totalAmount - paidAmount
9. THE LMS SHALL provide payment status: unpaid, partial, paid, overdue, waived
10. THE LMS SHALL automatically update status to "overdue" WHEN current date exceeds due date and remainingAmount > 0
11. THE LMS SHALL calculate late fees WHEN payment date exceeds (dueDate + gracePeriodDays)
12. THE LMS SHALL provide Record Payment functionality opening a payment form
13. WHEN recording payment, THE LMS SHALL require: amount, payment date, payment method, transaction reference, receipt upload
14. THE LMS SHALL accept payment methods: cash, bank transfer, online payment, cheque
15. THE LMS SHALL upload payment receipts to Cloudinary folder `smit-lms/finance/receipts`
16. THE LMS SHALL save payments to Firestore collection `payments` with fields: paymentId, feeId, studentId, amount, paymentDate, paymentMethod, transactionRef, receiptURL, recordedBy, recordedAt
17. WHEN a payment is recorded, THE LMS SHALL update student_fees.paidAmount by adding payment amount
18. THE LMS SHALL automatically generate invoice PDF WHEN payment is recorded
19. THE LMS SHALL provide Invoice Generation functionality creating PDF with: organization details, student details, fee breakdown, payment details, due dates
20. THE LMS SHALL allow Admins to send invoices via email to student email address
21. THE LMS SHALL provide search and filter by: student, course, payment status, date range
22. THE LMS SHALL provide export functionality generating CSV/Excel reports of payments and outstanding fees

### Requirement 21: Enterprise LMS - Reports and Analytics Module

**User Story:** As an Admin, I want comprehensive reports on attendance, assignments, and performance, so that I can make data-driven decisions.

#### Acceptance Criteria

1. THE LMS SHALL provide a Reports page at `/admin/reports` route protected by Admin role
2. WHEN an Admin accesses Reports, THE LMS SHALL display report categories: Attendance, Assignments, Quizzes, Performance, Financial, Enrollment
3. THE LMS SHALL provide Attendance Report generator with filters: batch, date range, student, trainer
4. WHEN generating attendance report, THE LMS SHALL calculate for each student: total classes, attended classes, absent classes, attendance percentage
5. THE LMS SHALL display attendance report in table with columns: studentId, studentName, batch, totalClasses, attended, absent, percentage, status
6. THE LMS SHALL provide Assignment Report generator with filters: course, batch, assignment, date range
7. WHEN generating assignment report, THE LMS SHALL display: assignmentId, title, totalStudents, submitted, pending, graded, averageScore
8. THE LMS SHALL provide Quiz Report generator with filters: course, batch, quiz, date range
9. WHEN generating quiz report, THE LMS SHALL calculate: totalStudents, attempted, not attempted, averageScore, highestScore, lowestScore, passRate
10. THE LMS SHALL provide Performance Report aggregating student data: enrollments, attendance percentage, average assignment score, average quiz score, overall grade
11. THE LMS SHALL calculate overall grade based on weightage: attendance 20%, assignments 40%, quizzes 40%
12. THE LMS SHALL provide Financial Report with filters: date range, payment status, course
13. THE LMS SHALL display financial metrics: total expected revenue, total collected, total pending, total overdue, collection percentage
14. THE LMS SHALL provide Enrollment Report with filters: course, batch, status, date range
15. THE LMS SHALL display enrollment trends over time using line charts
16. THE LMS SHALL provide export functionality for all reports in formats: PDF, CSV, Excel
17. WHEN exporting PDF, THE LMS SHALL include: report title, filters applied, generation date, organization logo, data table/chart
18. THE LMS SHALL provide email functionality to send reports to selected recipients
19. THE LMS SHALL provide scheduled reports functionality allowing Admins to configure automatic report generation and email delivery
20. THE LMS SHALL save report configurations to Firestore collection `report_schedules` with fields: scheduleId, reportType, filters, recipients, frequency (daily, weekly, monthly), nextRunDate, createdBy, createdAt

### Requirement 22: Enterprise LMS - System Settings

**User Story:** As a Super Admin, I want to configure system-wide settings and preferences, so that I can customize the LMS behavior.

#### Acceptance Criteria

1. THE LMS SHALL provide a Settings page at `/admin/settings` route protected by Super Admin role only
2. WHEN a Super Admin accesses Settings, THE LMS SHALL display setting categories: General, Notifications, Security, Backup, Theme
3. THE LMS SHALL provide General Settings with fields: organization name, academic year, semester configuration, grading scale, passing percentage, attendance threshold
4. THE LMS SHALL validate passing percentage as integer between 40-100
5. THE LMS SHALL validate attendance threshold as integer between 50-100
6. THE LMS SHALL provide Notification Settings with toggles for: email notifications, SMS notifications, in-app notifications
7. THE LMS SHALL provide notification preference configuration per event: enrollment, assignment deadline, quiz deadline, attendance alert, fee reminder, announcement
8. THE LMS SHALL save notification settings to Firestore document `settings/notifications`
9. THE LMS SHALL provide Security Settings displaying: password policy, session timeout, two-factor authentication, IP whitelist
10. THE LMS SHALL allow configuring password policy: minimum length (8-20 characters), require uppercase, require lowercase, require numbers, require special characters, password expiry days
11. THE LMS SHALL allow configuring session timeout in minutes (15-1440) with default 60 minutes
12. THE LMS SHALL provide Activity Log viewer displaying system activities: user actions, admin actions, security events
13. THE LMS SHALL fetch activity logs from Firestore collection `activity_logs` with fields: logId, userId, action, resourceType, resourceId, ipAddress, userAgent, timestamp
14. THE LMS SHALL provide log filters: date range, user, action type, resource type
15. THE LMS SHALL provide Backup Settings with manual backup trigger and restore functionality
16. WHEN Super Admin clicks Create Backup, THE LMS SHALL export all Firestore collections to JSON format
17. THE LMS SHALL upload backup files to Cloudinary folder `smit-lms/backups` with timestamp in filename
18. THE LMS SHALL provide restore functionality uploading backup file and importing to Firestore (with confirmation warning)
19. THE LMS SHALL provide Theme Customization with color picker for: primary color, secondary color, accent color (validating hex format)
20. WHEN theme colors are changed, THE LMS SHALL update tailwind.config.js configuration
21. THE LMS SHALL save all settings to Firestore collection `settings` with category-based documents
22. THE LMS SHALL require Super Admin confirmation before applying changes affecting all users

### Requirement 23: Security Requirements

**User Story:** As a System Administrator, I want robust security measures protecting user data and preventing unauthorized access, so that the LMS maintains data integrity and privacy.

#### Acceptance Criteria

1. THE LMS SHALL implement Firestore security rules preventing unauthorized read/write operations
2. THE LMS SHALL allow read access to `users` collection only for authenticated users
3. THE LMS SHALL allow write access to `users` collection only for Admin and Super Admin roles
4. THE LMS SHALL allow students to read only their own user document in `users` collection
5. THE LMS SHALL allow read access to `cms` documents for all users including unauthenticated visitors
6. THE LMS SHALL allow write access to `cms` documents only for Admin and Super Admin roles
7. THE LMS SHALL prevent users from modifying their own role field in `users` collection
8. THE LMS SHALL validate all user inputs on client-side using regex patterns before submission
9. THE LMS SHALL sanitize all user inputs on client-side preventing XSS attacks by escaping HTML characters
10. THE LMS SHALL validate file uploads checking file type, size, and format before uploading to Cloudinary
11. THE LMS SHALL implement rate limiting on authentication endpoints preventing brute force attacks
12. THE LMS SHALL hash all passwords using Firebase Authentication (bcrypt) before storage
13. THE LMS SHALL implement session timeout logging out inactive users after configured duration
14. THE LMS SHALL log all admin actions to `activity_logs` collection for audit trail
15. THE LMS SHALL validate all API requests checking user authentication status and role permissions
16. THE LMS SHALL implement CORS policy allowing requests only from whitelisted domains
17. THE LMS SHALL encrypt sensitive data in Firestore using client-side encryption before storage
18. THE LMS SHALL validate all Cloudinary upload signatures preventing unauthorized uploads
19. THE LMS SHALL implement Content Security Policy headers preventing inline script execution
20. THE LMS SHALL regularly audit Firestore rules and security configurations for vulnerabilities

### Requirement 24: Performance Optimization Requirements

**User Story:** As a user, I want fast page load times and smooth interactions, so that I can use the LMS efficiently without delays.

#### Acceptance Criteria

1. THE LMS SHALL achieve initial page load time under 3 seconds on 3G network connection
2. THE LMS SHALL implement code splitting for all route components using React.lazy()
3. THE LMS SHALL implement lazy loading for all admin pages reducing initial bundle size
4. THE LMS SHALL implement lazy loading for images using intersection observer API
5. THE LMS SHALL compress all images uploaded to Cloudinary with quality 80% and format auto (WebP when supported)
6. THE LMS SHALL implement pagination for all list views displaying maximum 20 items per page
7. THE LMS SHALL cache Firestore query results using React Query or SWR library
8. THE LMS SHALL set cache time to 5 minutes for static content (CMS data) and 1 minute for dynamic content (users, enrollments)
9. THE LMS SHALL implement optimistic UI updates for mutations showing changes immediately before server confirmation
10. THE LMS SHALL debounce search inputs with 300ms delay reducing unnecessary API calls
11. THE LMS SHALL memoize expensive calculations using React.useMemo hook
12. THE LMS SHALL memoize component renders using React.memo for pure components
13. THE LMS SHALL implement virtual scrolling for tables with more than 100 rows using react-window library
14. THE LMS SHALL minimize bundle size keeping main chunk under 500KB gzipped
15. THE LMS SHALL use dynamic imports for heavy libraries (charts, PDF generators) loading them only when needed
16. THE LMS SHALL implement service worker for offline functionality caching static assets
17. THE LMS SHALL prefetch critical routes on hover over navigation links using React Router prefetch
18. THE LMS SHALL optimize Firestore queries using composite indexes for all filtered queries
19. THE LMS SHALL batch multiple Firestore writes into single transaction reducing latency
20. THE LMS SHALL implement CDN caching for static assets with cache-control headers (max-age 1 year)

### Requirement 25: Accessibility Compliance Requirements

**User Story:** As a user with disabilities, I want an accessible interface supporting screen readers and keyboard navigation, so that I can use the LMS independently.

#### Acceptance Criteria

1. THE LMS SHALL achieve WCAG_AA compliance level for all pages and components
2. THE LMS SHALL provide alternative text for all images with meaningful descriptions
3. THE LMS SHALL ensure color contrast ratio of 4.5:1 minimum for normal text and 3:1 for large text
4. THE LMS SHALL provide keyboard navigation for all interactive elements with visible focus indicators
5. THE LMS SHALL implement logical tab order following visual layout left-to-right, top-to-bottom
6. THE LMS SHALL provide skip navigation links allowing keyboard users to skip repetitive content
7. THE LMS SHALL use semantic HTML elements (header, nav, main, article, aside, footer) for proper structure
8. THE LMS SHALL implement proper heading hierarchy (h1-h6) without skipping levels
9. THE LMS SHALL provide ARIA labels for all form inputs, buttons, and interactive elements
10. THE LMS SHALL implement ARIA live regions for dynamic content updates announcing changes to screen readers
11. THE LMS SHALL provide ARIA expanded state for collapsible sections indicating open/closed status
12. THE LMS SHALL ensure all form errors are announced to screen readers using aria-invalid and aria-describedby
13. THE LMS SHALL provide text alternatives for all icons using aria-label or sr-only class
14. THE LMS SHALL ensure all modals trap focus preventing keyboard navigation outside modal
15. THE LMS SHALL provide close button as first focusable element in modals for easy dismissal
16. THE LMS SHALL return focus to trigger element WHEN modal is closed
17. THE LMS SHALL provide visible focus indicators with 2px solid outline in Primary_Blue color
18. THE LMS SHALL support browser zoom up to 200% without horizontal scrolling or content overlap
19. THE LMS SHALL provide text resizing support maintaining layout integrity up to 200% text size
20. THE LMS SHALL test all pages with NVDA, JAWS screen readers and VoiceOver for compatibility

### Requirement 26: Responsive Design Requirements

**User Story:** As a user accessing the LMS on various devices, I want optimized layouts for mobile, tablet, and desktop, so that I have a consistent experience across all devices.

#### Acceptance Criteria

1. THE LMS SHALL implement mobile-first responsive design approach
2. THE LMS SHALL define breakpoints: mobile (0-639px), tablet (640px-1023px), desktop (1024px+)
3. WHEN viewport width is mobile, THE LMS SHALL display single column layouts for all content sections
4. WHEN viewport width is mobile, THE LMS SHALL display hamburger menu icon collapsing navigation links
5. WHEN viewport width is tablet, THE LMS SHALL display 2-column grid layouts where applicable
6. WHEN viewport width is desktop, THE LMS SHALL display multi-column layouts (3-4 columns) for optimal space usage
7. THE LMS SHALL make all touch targets minimum 44x44 pixels on mobile devices
8. THE LMS SHALL use responsive typography scaling font sizes: mobile 14px base, tablet 15px base, desktop 16px base
9. THE LMS SHALL implement responsive images using srcset attribute providing multiple resolutions
10. THE LMS SHALL hide non-essential content on mobile using display:none or collapsible sections
11. THE LMS SHALL make all tables horizontally scrollable on mobile using overflow-x-auto
12. THE LMS SHALL convert complex tables to card layouts on mobile for better readability
13. THE LMS SHALL stack form fields vertically on mobile and display them in rows on desktop
14. THE LMS SHALL make all modals full-screen on mobile and centered with max-width on desktop
15. THE LMS SHALL adjust spacing reducing padding/margin on mobile (16px) compared to desktop (24-32px)
16. THE LMS SHALL test all pages on real devices: iPhone (iOS Safari), Android (Chrome), iPad, Windows PC
17. THE LMS SHALL test all pages on browser DevTools responsive mode simulating various devices
18. THE LMS SHALL ensure all interactive elements are easily tappable on touch devices without accidental clicks
19. THE LMS SHALL implement swipe gestures for carousels and horizontal scrolling on touch devices
20. THE LMS SHALL avoid hover-dependent interactions on touch devices providing alternative touch interactions

### Requirement 27: Testing Requirements

**User Story:** As a developer, I want comprehensive test coverage ensuring code quality and preventing regressions, so that the LMS maintains reliability.

#### Acceptance Criteria

1. THE LMS SHALL implement unit tests for all service layer functions achieving 80% code coverage minimum
2. THE LMS SHALL use Vitest testing framework for unit and integration tests
3. THE LMS SHALL implement unit tests for CMS service methods testing: getHeroSection, updateHeroSection, getCourses, createCourse, etc.
4. THE LMS SHALL mock Firestore calls in unit tests using jest.mock or vi.mock avoiding actual database calls
5. THE LMS SHALL implement component tests for all form components testing validation logic
6. THE LMS SHALL implement component tests for all modal components testing open/close behavior
7. THE LMS SHALL implement integration tests for authentication flow testing login, logout, role-based access
8. THE LMS SHALL implement integration tests for enrollment flow testing student enrollment end-to-end
9. THE LMS SHALL implement integration tests for CMS data flow testing CRUD operations
10. THE LMS SHALL use React Testing Library for component tests avoiding implementation details
11. THE LMS SHALL test accessibility in components using jest-axe library checking WCAG violations
12. THE LMS SHALL implement E2E tests using Playwright or Cypress for critical user journeys
13. THE LMS SHALL implement E2E test for: user registration, login, course enrollment, assignment submission, quiz taking
14. THE LMS SHALL run all tests in CI/CD pipeline before deployment blocking failed builds
15. THE LMS SHALL generate test coverage reports using c8 or Istanbul showing uncovered lines
16. THE LMS SHALL implement visual regression tests using Percy or Chromatic detecting UI changes
17. THE LMS SHALL test all forms with valid and invalid inputs ensuring proper validation messages
18. THE LMS SHALL test all API error scenarios ensuring graceful error handling and user feedback
19. THE LMS SHALL test cross-browser compatibility on Chrome, Firefox, Safari, Edge latest versions
20. THE LMS SHALL maintain test documentation describing test scenarios, setup, and expected outcomes

### Requirement 28: Locked Color Scheme Compliance

**User Story:** As a designer, I want all new components to strictly use the locked color scheme, so that visual consistency is maintained throughout the LMS.

#### Acceptance Criteria

1. THE LMS SHALL use only Theme_Tokens defined in tailwind.config.js for all color applications
2. THE LMS SHALL use Primary_Blue (#1E5AA8) as the default primary color for all primary actions, buttons, and links
3. THE LMS SHALL use Primary_Blue_Light (#3B7DD8) for hover states of primary elements
4. THE LMS SHALL use Primary_Blue_Dark (#154080) for active/pressed states of primary elements
5. THE LMS SHALL use Secondary_Green (#7CB342) as the default secondary color for success states and secondary actions
6. THE LMS SHALL use Secondary_Green_Light (#9CCC65) for hover states of secondary elements
7. THE LMS SHALL use Secondary_Green_Dark (#558B2F) for active states of secondary elements
8. THE LMS SHALL use Surface_Light (#F5F7FA) for section backgrounds and card backgrounds
9. THE LMS SHALL use Surface_Dark (#111111) for footer background and dark mode surfaces
10. THE LMS SHALL use Body_Text (#6B7280) for all body text content
11. THE LMS SHALL use gradient `bg-gradient-primary` (linear-gradient(90deg, #1E5AA8 0%, #7CB342 100%)) for hero sections and feature banners
12. THE LMS SHALL reference colors using Tailwind utility classes: text-primary, bg-primary, border-secondary, etc.
13. THE LMS SHALL avoid hardcoded hex color values in component styles
14. THE LMS SHALL avoid using colors outside the defined Theme_Tokens palette
15. WHEN a component requires a new color, THE LMS SHALL extend tailwind.config.js with the new color BEFORE implementation
16. THE LMS SHALL apply consistent color usage: primary for CTAs/links, secondary for success/confirmations, red-500 for errors, yellow-500 for warnings
17. THE LMS SHALL ensure text contrast meets WCAG_AA standards: 4.5:1 on colored backgrounds
18. THE LMS SHALL use white text on Primary_Blue, Primary_Blue_Dark, Secondary_Green_Dark, Surface_Dark backgrounds
19. THE LMS SHALL use dark text (gray-900) on Surface_Light, white, and light colored backgrounds
20. THE LMS SHALL validate color usage in code review ensuring no hardcoded colors or theme violations

### Requirement 29: Code Quality and Maintainability Requirements

**User Story:** As a developer, I want clean, well-documented, and maintainable code, so that future modifications are easier and technical debt is minimized.

#### Acceptance Criteria

1. THE LMS SHALL follow existing code patterns and conventions from completed modules
2. THE LMS SHALL use consistent file naming: PascalCase for components, camelCase for services/hooks, kebab-case for utilities
3. THE LMS SHALL organize files by feature: pages, components, services, hooks within respective directories
4. THE LMS SHALL limit component files to maximum 400 lines of code splitting complex components into subcomponents
5. THE LMS SHALL limit service files to maximum 1000 lines of code splitting large services by domain
6. THE LMS SHALL provide JSDoc comments for all service methods documenting parameters, return values, and examples
7. THE LMS SHALL provide inline comments explaining complex logic or business rules
8. THE LMS SHALL use ESLint with existing configuration enforcing code style consistency
9. THE LMS SHALL use Prettier for code formatting maintaining consistent indentation and style
10. THE LMS SHALL use TypeScript strict mode eliminating any types and enforcing type safety (future enhancement)
11. THE LMS SHALL extract magic numbers and strings to constants files with descriptive names
12. THE LMS SHALL avoid code duplication by creating reusable utility functions and custom hooks
13. THE LMS SHALL handle all errors with try-catch blocks logging errors and displaying user-friendly messages
14. THE LMS SHALL validate all function parameters checking for null, undefined, and invalid types
15. THE LMS SHALL use early returns in functions reducing nested if-else statements
16. THE LMS SHALL limit function parameters to maximum 4 using object destructuring for more parameters
17. THE LMS SHALL use meaningful variable and function names describing purpose without abbreviations
18. THE LMS SHALL keep functions pure and side-effect-free where possible facilitating testing
19. THE LMS SHALL avoid console.log statements in production code using proper logging service
20. THE LMS SHALL maintain consistent error handling patterns using custom error classes or error codes

### Requirement 30: Documentation Requirements

**User Story:** As a team member, I want comprehensive documentation covering system architecture, API, and deployment, so that I can understand and maintain the system effectively.

#### Acceptance Criteria

1. THE LMS SHALL maintain an updated README.md file documenting: project overview, setup instructions, available scripts, folder structure, technology stack
2. THE LMS SHALL provide API documentation for all service methods including parameters, return types, error codes, and usage examples
3. THE LMS SHALL document all Firestore collections in a FIRESTORE_SCHEMA.md file with: collection name, document fields, field types, indexes, security rules
4. THE LMS SHALL document all environment variables in .env.example file with descriptions and example values
5. THE LMS SHALL provide deployment documentation covering: prerequisites, build process, Firebase configuration, Cloudinary setup, production deployment steps
6. THE LMS SHALL document component props using PropTypes or TypeScript interfaces describing expected types
7. THE LMS SHALL maintain a CHANGELOG.md file documenting all significant changes, additions, and bug fixes per version
8. THE LMS SHALL provide user manuals for: Admin portal usage, Student portal usage, Trainer portal usage with screenshots
9. THE LMS SHALL document all custom hooks with usage examples and parameter descriptions
10. THE LMS SHALL provide troubleshooting guide documenting common issues and solutions
11. THE LMS SHALL document security best practices for: Firestore rules configuration, user authentication, data validation
12. THE LMS SHALL document testing approach covering: unit test examples, integration test setup, E2E test execution
13. THE LMS SHALL provide code comments explaining complex algorithms, business logic, and non-obvious implementations
14. THE LMS SHALL document all third-party integrations: Firebase setup, Cloudinary configuration, authentication flow
15. THE LMS SHALL maintain architecture diagrams showing: system components, data flow, authentication flow, module relationships
16. THE LMS SHALL document responsive design breakpoints and mobile-first approach guidelines
17. THE LMS SHALL document accessibility features implemented and testing procedures
18. THE LMS SHALL provide onboarding guide for new developers covering: codebase overview, development workflow, git conventions
19. THE LMS SHALL document performance optimization strategies implemented and benchmarks
20. THE LMS SHALL maintain FAQ document answering common development and deployment questions

### Requirement 31: Zero Breaking Changes Constraint

**User Story:** As a system maintainer, I want all new implementations to preserve existing functionality, so that currently working features remain operational.

#### Acceptance Criteria

1. THE LMS SHALL NOT modify any existing service methods in userManagement.service.js, admission.service.js, or auth service
2. THE LMS SHALL NOT modify existing component props or API contracts that are currently in use
3. THE LMS SHALL NOT rename or move existing files that are referenced by multiple modules
4. THE LMS SHALL NOT modify existing Firestore collection structures for users, admissions, or activity_logs
5. THE LMS SHALL NOT modify existing routes that are currently accessible and functional
6. THE LMS SHALL NOT remove existing navigation menu items from Student_Portal, Trainer_Portal, or Admin_Portal
7. THE LMS SHALL NOT modify tailwind.config.js color definitions already in use (only additions allowed)
8. THE LMS SHALL NOT modify existing authentication flow or user role definitions
9. THE LMS SHALL NOT modify existing Firebase configuration or initialization code
10. THE LMS SHALL NOT modify existing Cloudinary integration or upload preset configuration
11. THE LMS SHALL extend existing functionality through new modules rather than modifying core modules
12. THE LMS SHALL maintain backward compatibility for all public APIs and exported functions
13. THE LMS SHALL test existing features after new implementations ensuring no regressions
14. THE LMS SHALL run full build process after changes confirming zero build errors
15. THE LMS SHALL verify existing pages load correctly after new route additions
16. THE LMS SHALL verify existing forms submit successfully after any shared component modifications
17. THE LMS SHALL verify existing authentication still works after any auth-related changes
18. THE LMS SHALL verify existing file uploads work after any Cloudinary-related changes
19. THE LMS SHALL maintain existing sidebar navigation structure adding new items only
20. THE LMS SHALL preserve all existing user data structures and migration paths
