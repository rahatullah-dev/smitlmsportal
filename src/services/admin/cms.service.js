import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  where, 
  limit,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../../firebase/firebase.config';
import { cloudinaryService } from '../cloudinary.service';

/**
 * Website Content Management System (CMS) Service
 * Manages all content for the public website sections
 */
export const cmsService = {

  // ==============================================================
  // HERO SECTION MANAGEMENT
  // ==============================================================
  
  /**
   * Get Hero Section Data
   */
  async getHeroSection() {
    try {
      const docRef = doc(db, 'cms', 'hero');
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { data: docSnap.data(), error: null };
      }
      
      // Return default hero data if not exists
      return { 
        data: {
          heading: 'Learn. Build. Launch Your Career',
          subHeading: 'Master industry-ready technology skills with Saylani Mass IT Training — completely free, mentor-led, and designed for Pakistan\'s digital future.',
          backgroundImageURL: null,
          bannerImageURL: null,
          ctaButtons: [
            { text: 'Apply for Free Admission', link: '/apply', type: 'primary' },
            { text: 'Explore Courses', link: '/courses', type: 'secondary' }
          ],
          isPublished: true,
          updatedAt: null,
          updatedBy: null
        }, 
        error: null 
      };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  /**
   * Update Hero Section
   */
  async updateHeroSection(heroData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms', 'hero');
      const updateData = {
        ...heroData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, updateData, { merge: true });
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  // ==============================================================
  // ABOUT SECTION MANAGEMENT
  // ==============================================================
  
  /**
   * Get About Section Data
   */
  async getAboutSection() {
    try {
      const docRef = doc(db, 'cms', 'about');
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { data: docSnap.data(), error: null };
      }
      
      // Return default about data
      return { 
        data: {
          title: 'About Saylani Mass IT Training (SMIT)',
          description: 'Empowering hundreds of thousands of young Pakistanis with high-value free IT education.',
          vision: 'To position Pakistan as a leading global technology hub by producing world-class software developers.',
          mission: 'To provide free, accessible, and high-quality IT education to youth regardless of socio-economic background.',
          objectives: [
            'Train 1 million skilled software engineers',
            'Create employment opportunities in tech sector',
            'Bridge the digital skills gap in Pakistan',
            'Promote IT entrepreneurship'
          ],
          images: [],
          isPublished: true,
          updatedAt: null,
          updatedBy: null
        }, 
        error: null 
      };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  /**
   * Update About Section
   */
  async updateAboutSection(aboutData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms', 'about');
      const updateData = {
        ...aboutData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, updateData, { merge: true });
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  // ==============================================================
  // STATISTICS MANAGEMENT
  // ==============================================================
  
  /**
   * Get Statistics Data
   */
  async getStatistics() {
    try {
      const docRef = doc(db, 'cms', 'statistics');
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { data: docSnap.data(), error: null };
      }
      
      // Return default statistics
      return { 
        data: {
          studentsCount: 100000,
          coursesCount: 30,
          trainersCount: 200,
          graduatesCount: 95000,
          campusesCount: 18,
          placementRate: 95,
          isPublished: true,
          updatedAt: null,
          updatedBy: null
        }, 
        error: null 
      };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  /**
   * Update Statistics
   */
  async updateStatistics(statsData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms', 'statistics');
      const updateData = {
        ...statsData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, updateData, { merge: true });
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  // ==============================================================
  // COURSES MANAGEMENT
  // ==============================================================
  
  /**
   * Get All CMS Courses
   */
  async getCMSCourses() {
    try {
      const querySnapshot = await getDocs(
        query(collection(db, 'cms_courses'), orderBy('order', 'asc'))
      );
      
      const courses = [];
      querySnapshot.forEach((doc) => {
        courses.push({ id: doc.id, ...doc.data() });
      });
      
      return { data: courses, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },

  /**
   * Create CMS Course
   */
  async createCMSCourse(courseData, currentUserUid) {
    try {
      const courseId = `course_${Date.now()}`;
      const docRef = doc(db, 'cms_courses', courseId);
      
      const createData = {
        ...courseData,
        id: courseId,
        createdAt: Timestamp.now(),
        createdBy: currentUserUid,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, createData);
      return { success: true, data: createData, error: null };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  /**
   * Update CMS Course
   */
  async updateCMSCourse(courseId, courseData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms_courses', courseId);
      const updateData = {
        ...courseData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await updateDoc(docRef, updateData);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  /**
   * Delete CMS Course
   */
  async deleteCMSCourse(courseId) {
    try {
      const docRef = doc(db, 'cms_courses', courseId);
      await deleteDoc(docRef);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // ==============================================================
  // TRAINERS MANAGEMENT  
  // ==============================================================
  
  /**
   * Get All CMS Trainers
   */
  async getCMSTrainers() {
    try {
      const querySnapshot = await getDocs(
        query(collection(db, 'cms_trainers'), orderBy('order', 'asc'))
      );
      
      const trainers = [];
      querySnapshot.forEach((doc) => {
        trainers.push({ id: doc.id, ...doc.data() });
      });
      
      return { data: trainers, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },

  /**
   * Create CMS Trainer
   */
  async createCMSTrainer(trainerData, currentUserUid) {
    try {
      const trainerId = `trainer_${Date.now()}`;
      const docRef = doc(db, 'cms_trainers', trainerId);
      
      const createData = {
        ...trainerData,
        id: trainerId,
        createdAt: Timestamp.now(),
        createdBy: currentUserUid,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, createData);
      return { success: true, data: createData, error: null };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },
  /**
   * Update CMS Trainer
   */
  async updateCMSTrainer(trainerId, trainerData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms_trainers', trainerId);
      const updateData = {
        ...trainerData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await updateDoc(docRef, updateData);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  /**
   * Delete CMS Trainer
   */
  async deleteCMSTrainer(trainerId) {
    try {
      const docRef = doc(db, 'cms_trainers', trainerId);
      await deleteDoc(docRef);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // ==============================================================
  // TESTIMONIALS MANAGEMENT
  // ==============================================================
  
  /**
   * Get All Testimonials
   */
  async getTestimonials() {
    try {
      const querySnapshot = await getDocs(
        query(collection(db, 'cms_testimonials'), orderBy('order', 'asc'))
      );
      
      const testimonials = [];
      querySnapshot.forEach((doc) => {
        testimonials.push({ id: doc.id, ...doc.data() });
      });
      
      return { data: testimonials, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },
  /**
   * Create Testimonial
   */
  async createTestimonial(testimonialData, currentUserUid) {
    try {
      const testimonialId = `testimonial_${Date.now()}`;
      const docRef = doc(db, 'cms_testimonials', testimonialId);
      
      const createData = {
        ...testimonialData,
        id: testimonialId,
        createdAt: Timestamp.now(),
        createdBy: currentUserUid,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, createData);
      return { success: true, data: createData, error: null };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  /**
   * Update Testimonial
   */
  async updateTestimonial(testimonialId, testimonialData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms_testimonials', testimonialId);
      const updateData = {
        ...testimonialData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await updateDoc(docRef, updateData);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  /**
   * Delete Testimonial
   */
  async deleteTestimonial(testimonialId) {
    try {
      const docRef = doc(db, 'cms_testimonials', testimonialId);
      await deleteDoc(docRef);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  // ==============================================================
  // GALLERY MANAGEMENT
  // ==============================================================
  
  /**
   * Get All Gallery Albums
   */
  async getGalleryAlbums() {
    try {
      const querySnapshot = await getDocs(
        query(collection(db, 'cms_gallery_albums'), orderBy('createdAt', 'desc'))
      );
      
      const albums = [];
      querySnapshot.forEach((doc) => {
        albums.push({ id: doc.id, ...doc.data() });
      });
      
      return { data: albums, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },

  /**
   * Create Gallery Album
   */
  async createGalleryAlbum(albumData, currentUserUid) {
    try {
      const albumId = `album_${Date.now()}`;
      const docRef = doc(db, 'cms_gallery_albums', albumId);
      
      const createData = {
        ...albumData,
        id: albumId,
        itemsCount: 0,
        createdAt: Timestamp.now(),
        createdBy: currentUserUid,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, createData);
      return { success: true, data: createData, error: null };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  /**
   * Get Gallery Items by Album
   */
  async getGalleryItems(albumId = null) {
    try {
      let q = collection(db, 'cms_gallery_items');
      
      if (albumId) {
        q = query(q, where('albumId', '==', albumId), orderBy('order', 'asc'));
      } else {
        q = query(q, orderBy('createdAt', 'desc'));
      }
      
      const querySnapshot = await getDocs(q);
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      
      return { data: items, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },
  /**
   * Create Gallery Item
   */
  async createGalleryItem(itemData, currentUserUid) {
    try {
      const itemId = `item_${Date.now()}`;
      const docRef = doc(db, 'cms_gallery_items', itemId);
      
      const createData = {
        ...itemData,
        id: itemId,
        createdAt: Timestamp.now(),
        createdBy: currentUserUid,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, createData);
      
      // Update album items count
      if (itemData.albumId) {
        await this.updateAlbumItemsCount(itemData.albumId);
      }
      
      return { success: true, data: createData, error: null };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  /**
   * Delete Gallery Item
   */
  async deleteGalleryItem(itemId, albumId) {
    try {
      const docRef = doc(db, 'cms_gallery_items', itemId);
      await deleteDoc(docRef);
      
      // Update album items count
      if (albumId) {
        await this.updateAlbumItemsCount(albumId);
      }
      
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  /**
   * Update Album Items Count
   */
  async updateAlbumItemsCount(albumId) {
    try {
      const itemsQuery = query(
        collection(db, 'cms_gallery_items'), 
        where('albumId', '==', albumId)
      );
      const itemsSnapshot = await getDocs(itemsQuery);
      const count = itemsSnapshot.size;
      
      const albumRef = doc(db, 'cms_gallery_albums', albumId);
      await updateDoc(albumRef, { itemsCount: count });
      
      return { success: true, count };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  // ==============================================================
  // EVENTS MANAGEMENT
  // ==============================================================
  
  /**
   * Get All Events
   */
  async getEvents(status = 'all') {
    try {
      let q = collection(db, 'cms_events');
      
      if (status !== 'all') {
        q = query(q, where('status', '==', status), orderBy('eventDate', 'desc'));
      } else {
        q = query(q, orderBy('eventDate', 'desc'));
      }
      
      const querySnapshot = await getDocs(q);
      const events = [];
      querySnapshot.forEach((doc) => {
        events.push({ id: doc.id, ...doc.data() });
      });
      
      return { data: events, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },

  /**
   * Create Event
   */
  async createEvent(eventData, currentUserUid) {
    try {
      const eventId = `event_${Date.now()}`;
      const docRef = doc(db, 'cms_events', eventId);
      
      const createData = {
        ...eventData,
        id: eventId,
        createdAt: Timestamp.now(),
        createdBy: currentUserUid,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, createData);
      return { success: true, data: createData, error: null };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  /**
   * Update Event
   */
  async updateEvent(eventId, eventData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms_events', eventId);
      const updateData = {
        ...eventData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await updateDoc(docRef, updateData);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  /**
   * Delete Event
   */
  async deleteEvent(eventId) {
    try {
      const docRef = doc(db, 'cms_events', eventId);
      await deleteDoc(docRef);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // ==============================================================
  // NOTICES MANAGEMENT
  // ==============================================================
  
  /**
   * Get All Notices
   */
  async getNotices(status = 'all') {
    try {
      let q = collection(db, 'cms_notices');
      
      if (status !== 'all') {
        q = query(q, where('status', '==', status), orderBy('priority', 'desc'), orderBy('createdAt', 'desc'));
      } else {
        q = query(q, orderBy('priority', 'desc'), orderBy('createdAt', 'desc'));
      }
      
      const querySnapshot = await getDocs(q);
      const notices = [];
      querySnapshot.forEach((doc) => {
        notices.push({ id: doc.id, ...doc.data() });
      });
      
      return { data: notices, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },

  /**
   * Create Notice
   */
  async createNotice(noticeData, currentUserUid) {
    try {
      const noticeId = `notice_${Date.now()}`;
      const docRef = doc(db, 'cms_notices', noticeId);
      
      const createData = {
        ...noticeData,
        id: noticeId,
        createdAt: Timestamp.now(),
        createdBy: currentUserUid,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, createData);
      return { success: true, data: createData, error: null };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },
  /**
   * Update Notice
   */
  async updateNotice(noticeId, noticeData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms_notices', noticeId);
      const updateData = {
        ...noticeData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await updateDoc(docRef, updateData);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  /**
   * Delete Notice
   */
  async deleteNotice(noticeId) {
    try {
      const docRef = doc(db, 'cms_notices', noticeId);
      await deleteDoc(docRef);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // ==============================================================
  // FAQ MANAGEMENT
  // ==============================================================
  
  /**
   * Get All FAQs
   */
  async getFAQs(category = 'all') {
    try {
      let q = collection(db, 'cms_faqs');
      
      if (category !== 'all') {
        q = query(q, where('category', '==', category), orderBy('order', 'asc'));
      } else {
        q = query(q, orderBy('category', 'asc'), orderBy('order', 'asc'));
      }
      
      const querySnapshot = await getDocs(q);
      const faqs = [];
      querySnapshot.forEach((doc) => {
        faqs.push({ id: doc.id, ...doc.data() });
      });
      
      return { data: faqs, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },
  /**
   * Create FAQ
   */
  async createFAQ(faqData, currentUserUid) {
    try {
      const faqId = `faq_${Date.now()}`;
      const docRef = doc(db, 'cms_faqs', faqId);
      
      const createData = {
        ...faqData,
        id: faqId,
        createdAt: Timestamp.now(),
        createdBy: currentUserUid,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, createData);
      return { success: true, data: createData, error: null };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  /**
   * Update FAQ
   */
  async updateFAQ(faqId, faqData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms_faqs', faqId);
      const updateData = {
        ...faqData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await updateDoc(docRef, updateData);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  /**
   * Delete FAQ
   */
  async deleteFAQ(faqId) {
    try {
      const docRef = doc(db, 'cms_faqs', faqId);
      await deleteDoc(docRef);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  // ==============================================================
  // DOWNLOADS MANAGEMENT
  // ==============================================================
  
  /**
   * Get All Downloads
   */
  async getDownloads(category = 'all') {
    try {
      let q = collection(db, 'cms_downloads');
      
      if (category !== 'all') {
        q = query(q, where('category', '==', category), orderBy('createdAt', 'desc'));
      } else {
        q = query(q, orderBy('createdAt', 'desc'));
      }
      
      const querySnapshot = await getDocs(q);
      const downloads = [];
      querySnapshot.forEach((doc) => {
        downloads.push({ id: doc.id, ...doc.data() });
      });
      
      return { data: downloads, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },

  /**
   * Create Download
   */
  async createDownload(downloadData, currentUserUid) {
    try {
      const downloadId = `download_${Date.now()}`;
      const docRef = doc(db, 'cms_downloads', downloadId);
      
      const createData = {
        ...downloadData,
        id: downloadId,
        downloadCount: 0,
        createdAt: Timestamp.now(),
        createdBy: currentUserUid,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, createData);
      return { success: true, data: createData, error: null };
    } catch (error) {
      return { success: false, data: null, error: error.message };
    }
  },

  /**
   * Delete Download
   */
  async deleteDownload(downloadId) {
    try {
      const docRef = doc(db, 'cms_downloads', downloadId);
      await deleteDoc(docRef);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  // ==============================================================
  // CONTACT INFORMATION MANAGEMENT
  // ==============================================================
  
  /**
   * Get Contact Information
   */
  async getContactInfo() {
    try {
      const docRef = doc(db, 'cms', 'contact');
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { data: docSnap.data(), error: null };
      }
      
      // Return default contact info
      return { 
        data: {
          institute: {
            name: 'Saylani Mass IT Training (SMIT)',
            address: 'A-25, Bahadurabad Chowrangi, Karachi, Pakistan',
            email: 'info@smit.org.pk',
            phone: '+92-21-34982391',
            whatsapp: '+92-300-2536769'
          },
          officeHours: {
            weekdays: 'Monday - Friday: 9:00 AM - 6:00 PM',
            saturday: 'Saturday: 9:00 AM - 2:00 PM',
            sunday: 'Sunday: Closed'
          },
          map: {
            latitude: 24.8967,
            longitude: 67.0669,
            embedUrl: 'https://maps.google.com/embed?pb=!1m18!1m12!1m3!1d3618.947!2d67.0669!3d24.8967'
          },
          updatedAt: null,
          updatedBy: null
        }, 
        error: null 
      };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  /**
   * Update Contact Information
   */
  async updateContactInfo(contactData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms', 'contact');
      const updateData = {
        ...contactData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, updateData, { merge: true });
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  // ==============================================================
  // SOCIAL MEDIA MANAGEMENT
  // ==============================================================
  
  /**
   * Get Social Media Links
   */
  async getSocialLinks() {
    try {
      const docRef = doc(db, 'cms', 'social');
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { data: docSnap.data(), error: null };
      }
      
      // Return default social links
      return { 
        data: {
          facebook: 'https://facebook.com/saylanimassiit',
          instagram: 'https://instagram.com/saylanimassiit',
          linkedin: 'https://linkedin.com/company/saylanimassiit',
          youtube: 'https://youtube.com/c/saylanimassiit',
          twitter: 'https://twitter.com/saylanimassiit',
          tiktok: 'https://tiktok.com/@saylanimassiit',
          updatedAt: null,
          updatedBy: null
        }, 
        error: null 
      };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  /**
   * Update Social Media Links
   */
  async updateSocialLinks(socialData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms', 'social');
      const updateData = {
        ...socialData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, updateData, { merge: true });
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  // ==============================================================
  // SEO SETTINGS MANAGEMENT
  // ==============================================================
  
  /**
   * Get SEO Settings
   */
  async getSEOSettings() {
    try {
      const docRef = doc(db, 'cms', 'seo');
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { data: docSnap.data(), error: null };
      }
      
      // Return default SEO settings
      return { 
        data: {
          metaTitle: 'Saylani Mass IT Training - Free IT Education in Pakistan',
          metaDescription: 'Learn cutting-edge technology skills at SMIT. Free courses in Web Development, AI, Mobile Apps, DevOps & more. 100,000+ students trained.',
          keywords: 'SMIT, Saylani, IT Training, Free Education, Web Development, AI, Pakistan, Programming, Courses',
          ogImageURL: null,
          faviconURL: null,
          structuredData: {
            organizationName: 'Saylani Mass IT Training (SMIT)',
            organizationType: 'EducationalOrganization',
            url: 'https://smit.org.pk',
            logo: null,
            contactPoint: {
              telephone: '+92-21-34982391',
              contactType: 'Admissions'
            }
          },
          updatedAt: null,
          updatedBy: null
        }, 
        error: null 
      };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  /**
   * Update SEO Settings
   */
  async updateSEOSettings(seoData, currentUserUid) {
    try {
      const docRef = doc(db, 'cms', 'seo');
      const updateData = {
        ...seoData,
        updatedAt: Timestamp.now(),
        updatedBy: currentUserUid
      };
      
      await setDoc(docRef, updateData, { merge: true });
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  // ==============================================================
  // FILE UPLOAD HELPERS
  // ==============================================================
  
  /**
   * Upload Image for CMS
   */
  async uploadCMSImage(file, folder = 'cms/images') {
    try {
      const folderPath = `smit-lms/${folder}`;
      const result = await cloudinaryService.uploadImage(file, { folder: folderPath });
      
      if (result.error) {
        return { url: null, error: result.error };
      }
      
      return { url: result.url, error: null };
    } catch (error) {
      return { url: null, error: error.message };
    }
  },

  /**
   * Upload Document for CMS
   */
  async uploadCMSDocument(file, folder = 'cms/documents') {
    try {
      const folderPath = `smit-lms/${folder}`;
      const result = await cloudinaryService.uploadPDF(file, { folder: folderPath });
      
      if (result.error) {
        return { url: null, error: result.error };
      }
      
      return { url: result.url, error: null };
    } catch (error) {
      return { url: null, error: error.message };
    }
  },

  // ==============================================================
  // UTILITY METHODS
  // ==============================================================
  
  /**
   * Get All CMS Data for Public Website
   */
  async getAllPublicCMSData() {
    try {
      const [hero, about, stats, courses, trainers, testimonials, contact, social, seo] = await Promise.all([
        this.getHeroSection(),
        this.getAboutSection(),
        this.getStatistics(),
        this.getCMSCourses(),
        this.getCMSTrainers(),
        this.getTestimonials(),
        this.getContactInfo(),
        this.getSocialLinks(),
        this.getSEOSettings()
      ]);
      
      return {
        hero: hero.data,
        about: about.data,
        statistics: stats.data,
        courses: courses.data?.filter(c => c.isPublished) || [],
        trainers: trainers.data?.filter(t => t.isPublished) || [],
        testimonials: testimonials.data?.filter(t => t.isPublished) || [],
        contact: contact.data,
        social: social.data,
        seo: seo.data,
        error: null
      };
    } catch (error) {
      return { error: error.message };
    }
  }

};