import React, { useState } from 'react';
import Container from '../../components/common/ui/Container';
import PageHeader from '../../components/common/ui/PageHeader';
import CourseCard from '../../components/public/CourseCard';
import CourseDetailModal from '../../components/public/CourseDetailModal';
import AdmissionApplyModal from '../../components/public/AdmissionApplyModal';
import { mockCourses, COURSE_CATEGORIES } from '../../data/mockCourses';
import { Search, BookOpen } from 'lucide-react';

export default function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applyCourseTitle, setApplyCourseTitle] = useState('');

  const filteredCourses = mockCourses.filter((course) => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleOpenApplyModal = (course = null) => {
    if (course) setApplyCourseTitle(course.title);
    setIsApplyModalOpen(true);
  };

  return (
    <div className="py-10 space-y-10">
      <Container>
        <PageHeader
          title="Explore SMIT IT Training Programs"
          subtitle="100% Free, mentor-guided, market-aligned courses designed to launch high-income careers."
          breadcrumbs={['Home', 'Courses']}
        >
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search course title or skill..."
              className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>
        </PageHeader>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 my-6">
          {COURSE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course, idx) => (
              <CourseCard
                key={course.id}
                course={course}
                colorIndex={idx}
                onViewDetails={(item) => setSelectedCourse(item)}
                onApply={(item) => handleOpenApplyModal(item)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3">
            <BookOpen className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">No courses matched your query</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your category filter or search keywords to view available training tracks.
            </p>
          </div>
        )}
      </Container>

      {/* Modals */}
      <CourseDetailModal
        course={selectedCourse}
        isOpen={!!selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onApply={(course) => handleOpenApplyModal(course)}
      />

      <AdmissionApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        defaultCourseTitle={applyCourseTitle}
      />
    </div>
  );
}
