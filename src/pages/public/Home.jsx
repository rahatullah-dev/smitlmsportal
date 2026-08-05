import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  BookOpen,
  Users,
  Award,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  Calendar,
  Image as ImageIcon,
  HelpCircle,
  Clock,
  Target,
  Zap,
  Briefcase
} from 'lucide-react';
import Container from '../../components/common/ui/Container';
import Button from '../../components/common/ui/Button';
import SectionTitle from '../../components/common/ui/SectionTitle';
import HeroSection from '../../components/public/HeroSection';
import StatsBar from '../../components/public/StatsBar';
import CourseCard from '../../components/public/CourseCard';
import EventCard from '../../components/public/EventCard';
import TestimonialCard from '../../components/public/TestimonialCard';
import TrainerCard from '../../components/public/TrainerCard';
import FAQAccordion from '../../components/public/FAQAccordion';
import GalleryItem from '../../components/public/GalleryItem';
import ProcessStep from '../../components/public/ProcessStep';
import CTASection from '../../components/public/CTASection';

import CourseDetailModal from '../../components/public/CourseDetailModal';
import EventDetailModal from '../../components/public/EventDetailModal';
import LightboxModal from '../../components/public/LightboxModal';
import AdmissionApplyModal from '../../components/public/AdmissionApplyModal';

import { mockCourses } from '../../data/mockCourses';
import { mockEvents } from '../../data/mockEvents';
import { mockFaqs } from '../../data/mockFaqs';
import { mockTrainers } from '../../data/mockTrainers';
import { mockTestimonials } from '../../data/mockTestimonials';
import { mockGallery } from '../../data/mockGallery';
import { ROUTES } from '../../constants/routes';

export default function Home() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applyCourseTitle, setApplyCourseTitle] = useState('');
  const [courseFilter, setCourseFilter] = useState('All');

  const handleOpenApplyModal = (course = null) => {
    if (course) setApplyCourseTitle(course.title);
    setIsApplyModalOpen(true);
  };

  const filteredCourses = courseFilter === 'All' 
    ? mockCourses 
    : mockCourses.filter(course => course.category === courseFilter);

  return (
    <div className="space-y-20 pb-20 overflow-x-hidden">

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Quick Category Access Icons */}
      <Container>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 -mt-16 relative z-10">
          {[
            { icon: '💻', label: 'Web Development', link: '/courses#web', color: 'from-blue-500 to-cyan-500' },
            { icon: '📱', label: 'Mobile Apps', link: '/courses#mobile', color: 'from-purple-500 to-pink-500' },
            { icon: '🤖', label: 'AI & ML', link: '/courses#ai', color: 'from-green-500 to-emerald-500' },
            { icon: '🔒', label: 'Cyber Security', link: '/courses#security', color: 'from-red-500 to-orange-500' },
            { icon: '☁️', label: 'Cloud & DevOps', link: '/courses#cloud', color: 'from-indigo-500 to-blue-500' },
            { icon: '🎨', label: 'UI/UX Design', link: '/courses#design', color: 'from-yellow-500 to-amber-500' }
          ].map((cat) => (
            <Link key={cat.label} to={cat.link}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-6 text-center shadow-lg hover:shadow-xl transition-all cursor-pointer border border-slate-100 dark:border-slate-700 group"
              >
                <div className={`text-3xl sm:text-4xl mb-2 inline-block p-2 rounded-xl bg-gradient-to-br ${cat.color} bg-opacity-10`}>
                  {cat.icon}
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary-600 dark:group-hover:text-secondary-400 transition-colors">
                  {cat.label}
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </Container>

      {/* 3. Statistics Bar */}
      <Container>
        <StatsBar />
      </Container>

      {/* 3. About Preview */}
      <section className="relative py-12 bg-white dark:bg-slate-900 border-y border-slate-200/60 dark:border-slate-800">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-100 dark:bg-primary-950/60 text-primary-700 dark:text-secondary-400 text-xs font-extrabold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                Saylani Mass IT Training Program
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-100 leading-tight">
                Building Pakistan’s Digital Economy through <span className="text-primary-600 dark:text-secondary-400">Free IT Education</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Saylani Mass IT Training (SMIT) is a groundbreaking welfare initiative by Saylani Welfare International Trust designed to bridge the digital skills gap. We equip thousands of young minds with market-demanded expertise in software engineering, AI, DevOps, cyber security, and UI/UX design.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <div className="font-black text-2xl text-primary-600 dark:text-secondary-400">100% Free</div>
                  <div className="text-xs text-slate-500 font-medium">No Tuition Fees Ever</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <div className="font-black text-2xl text-accent-500">100,000+</div>
                  <div className="text-xs text-slate-500 font-medium">Graduates Trained</div>
                </div>
              </div>
              <div>
                <Link to={ROUTES.ABOUT}>
                  <Button icon={ArrowRight} iconPosition="right" className="bg-primary-600 hover:bg-primary-700 text-white">
                    Read Our Full Institute Story
                  </Button>
                </Link>
              </div>
            </div>

            {/* Visual Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-3xl bg-gradient-to-br from-primary-900 to-primary-700 text-white space-y-3 shadow-lg">
                <Target className="w-8 h-8 text-accent-400" />
                <h3 className="font-bold text-lg">Mission Focused</h3>
                <p className="text-xs text-white/80 leading-relaxed">Empowering students from all socio-economic backgrounds to earn remote IT income.</p>
              </div>
              <div className="p-6 rounded-3xl bg-gradient-to-br from-secondary-600 to-primary-800 text-white space-y-3 shadow-lg mt-6">
                <Award className="w-8 h-8 text-accent-400" />
                <h3 className="font-bold text-lg">Industry Mentors</h3>
                <p className="text-xs text-white/80 leading-relaxed">Taught by active senior software architects and AI researchers.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Why Choose SMIT */}
      <Container>
        <SectionTitle
          title="Why Choose SMIT Academy?"
          subtitle="Discover why over 100,000 students trust SMIT for starting high-growth tech careers."
          badge="Core Pillars"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-10">
          {[
            {
              icon: GraduationCap,
              title: '100% Free Tuition',
              desc: 'World-class tech education with zero financial barrier, funded by Saylani Welfare International Trust.'
            },
            {
              icon: Zap,
              title: 'Market-Aligned Curriculum',
              desc: 'Constantly updated course content covering React 19, Agentic AI, Kubernetes, and Cloud Native development.'
            },
            {
              icon: Briefcase,
              title: 'Job & Freelance Placement',
              desc: 'Dedicated Placement Cell connecting graduates with 80+ hiring tech companies and freelance platforms.'
            },
          ].map((item, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-card hover:shadow-card-hover transition-all duration-300 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-secondary-400 flex items-center justify-center border border-primary-200 dark:border-primary-800">
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* 5. Popular Courses Preview */}
      <section className="py-12 bg-slate-100/60 dark:bg-slate-900/60 border-y border-slate-200/60 dark:border-slate-800">
        <Container>
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
            <SectionTitle
              title="Featured Training Programs"
              subtitle="Market-demanded IT tracks designed to turn absolute beginners into working professionals."
              badge="Course Catalog"
            />
            <Link to={ROUTES.COURSES}>
              <Button variant="outline" icon={ArrowRight} iconPosition="right" className="shrink-0">
                View All Programs
              </Button>
            </Link>
          </div>

          {/* Course Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {['All', 'Software Development', 'AI & Data Science', 'Cyber Security', 'Cloud & DevOps', 'Design & Creative'].map((category) => (
              <button
                key={category}
                onClick={() => setCourseFilter(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                  courseFilter === category
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary-600 hover:text-primary-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCourses.slice(0, 6).map((course, idx) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <CourseCard
                  course={course}
                  colorIndex={idx}
                  onViewDetails={(item) => setSelectedCourse(item)}
                  onApply={(item) => handleOpenApplyModal(item)}
                />
              </motion.div>
            ))}
          </motion.div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500 dark:text-slate-400 text-lg">
                No courses found in this category.
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* 6. Learning Process Timeline */}
      <Container>
        <SectionTitle
          title="Your Journey to Becoming a Tech Leader"
          subtitle="A clear 5-step process designed for student growth and high employment success."
          badge="Learning Roadmap"
          centered
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 my-10">
          {[
            { number: '01', title: 'Online Registration', description: 'Fill candidate application online' },
            { number: '02', title: 'Entrance Test', description: 'Pass analytical & basic logic test' },
            { number: '03', title: 'Intensive Training', description: 'Attend physical lab & mentor lectures' },
            { number: '04', title: 'Capstone Project', description: 'Build production full-stack software' },
            { number: '05', title: 'Career Launch', description: 'Interview at tech companies & job fairs' },
          ].map((item, i) => (
            <ProcessStep
              key={i}
              step={item}
              index={i}
              isLast={i === 4}
            />
          ))}
        </div>
      </Container>

      {/* 7. Trainer Highlights */}
      <section className="py-12 bg-white dark:bg-slate-900 border-y border-slate-200/60 dark:border-slate-800">
        <Container>
          <SectionTitle
            title="Learn from Industry Experts"
            subtitle="Our faculty includes senior software architects, AI researchers, and DevOps engineers."
            badge="Faculty Mentors"
            centered
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-10">
            {mockTrainers.map((trainer, idx) => (
              <TrainerCard key={trainer.id} trainer={trainer} colorIndex={idx} />
            ))}
          </div>
        </Container>
      </section>

      {/* 8. Student Success Stories & Testimonials */}
      <Container>
        <SectionTitle
          title="Student Success Stories"
          subtitle="Read how SMIT alumni transformed their lives and secured high-paying tech roles."
          badge="Real Impact"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10">
          {mockTestimonials.slice(0, 2).map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </Container>

      {/* 8.5 Hiring Partners / Companies Section */}
      <section className="py-16 bg-white dark:bg-slate-900 border-y border-slate-200/60 dark:border-slate-800">
        <Container>
          <SectionTitle
            title="Our Students Work At"
            subtitle="SMIT graduates are hired by Pakistan's top technology companies and startups"
            badge="Hiring Partners"
            centered
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 my-10">
            {[
              { name: 'Systems Limited', logo: '🏢' },
              { name: '10Pearls', logo: '💎' },
              { name: 'Folio3 Software', logo: '📊' },
              { name: 'Contour Software', logo: '📈' },
              { name: 'Netsol Technologies', logo: '🌐' },
              { name: 'Arbisoft', logo: '⚡' }
            ].map((company) => (
              <motion.div
                key={company.name}
                whileHover={{ y: -4, scale: 1.05 }}
                className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col items-center justify-center gap-3 border border-slate-200 dark:border-slate-700 group"
              >
                <div className="text-4xl opacity-60 group-hover:opacity-100 transition-opacity">
                  {company.logo}
                </div>
                <div className="text-slate-700 dark:text-slate-300 font-bold text-xs text-center">
                  {company.name}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              <strong className="text-primary-600 dark:text-secondary-400">80+</strong> tech companies actively recruit from SMIT
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {['Remote Work', 'Freelancing', 'Full-Time Jobs', 'Internships', 'Startups'].map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-secondary-400 text-xs font-semibold border border-primary-200 dark:border-primary-800">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 9. Latest Events */}
      <section className="py-12 bg-slate-100/60 dark:bg-slate-900/60 border-y border-slate-200/60 dark:border-slate-800">
        <Container>
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
            <SectionTitle
              title="Upcoming Campus Events & Hackathons"
              subtitle="Participate in national hackathons, live AI seminars, and hiring job fairs."
              badge="Events Calendar"
            />
            <Link to={ROUTES.EVENTS}>
              <Button variant="outline" icon={ArrowRight} iconPosition="right" className="shrink-0">
                Explore All Events
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockEvents.slice(0, 3).map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onReadMore={(item) => setSelectedEvent(item)}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* 10. Gallery Preview */}
      <Container>
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
          <SectionTitle
            title="Campus & Hackathon Gallery Preview"
            subtitle="Take a peek inside our high-tech computer labs, hackathons, and graduation ceremonies."
            badge="Visual Gallery"
          />
          <Link to={ROUTES.GALLERY}>
            <Button variant="outline" icon={ArrowRight} iconPosition="right" className="shrink-0">
              View Full Gallery
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockGallery.slice(0, 3).map((item) => (
            <GalleryItem
              key={item.id}
              item={item}
              onClick={(gal) => setSelectedGalleryItem(gal)}
            />
          ))}
        </div>
      </Container>

      {/* 11. FAQ Preview */}
      <section className="py-12 bg-white dark:bg-slate-900 border-y border-slate-200/60 dark:border-slate-800">
        <Container>
          <SectionTitle
            title="Frequently Asked Questions"
            subtitle="Got questions about admissions, test dates, or course schedules?"
            badge="FAQ Helper"
            centered
          />

          <div className="max-w-3xl mx-auto my-8">
            <FAQAccordion items={mockFaqs.slice(0, 4)} defaultOpenIndex={0} />
          </div>

          <div className="text-center">
            <Link to={ROUTES.FAQS}>
              <Button variant="outline" icon={HelpCircle}>
                View All FAQs & Knowledge Base
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* 12. Call To Action (CTA) */}
      <Container>
        <CTASection onApplyClick={() => handleOpenApplyModal()} />
      </Container>

      {/* Interactive Modals */}
      <CourseDetailModal
        course={selectedCourse}
        isOpen={!!selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onApply={(course) => handleOpenApplyModal(course)}
      />

      <EventDetailModal
        event={selectedEvent}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      <LightboxModal
        item={selectedGalleryItem}
        isOpen={!!selectedGalleryItem}
        onClose={() => setSelectedGalleryItem(null)}
      />

      <AdmissionApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        defaultCourseTitle={applyCourseTitle}
      />
    </div>
  );
}
