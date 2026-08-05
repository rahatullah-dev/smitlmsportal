import React, { useState, useEffect } from 'react';
import { Download, Search, FileText } from 'lucide-react';
import DownloadCard from '../../components/student/common/DownloadCard';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import EmptyState from '../../components/common/ui/EmptyState';
import { studentService } from '../../services/student.service';

export default function StudentDownloads() {
  const [downloads, setDownloads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    async function loadDownloads() {
      setLoading(true);
      const res = await studentService.getDownloads();
      setDownloads(res.data || []);
      setLoading(false);
    }
    loadDownloads();
  }, []);

  const filteredDownloads = downloads.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat =
      categoryFilter === 'all' || item.category.toLowerCase().replace(/\s+/g, '_') === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Resource Library & Downloads
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Access lecture PDF notes, source code packages, lab assignment assets, and software toolkits.
          </p>
        </div>

        {/* Search & Category */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20 w-48 sm:w-64"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none"
          >
            <option value="all">All Categories</option>
            <option value="pdf_notes">PDF Notes</option>
            <option value="course_files">Course Files</option>
            <option value="resources">Resources</option>
          </select>
        </div>
      </div>

      {loading ? (
        <SkeletonLoader count={4} />
      ) : filteredDownloads.length === 0 ? (
        <EmptyState
          icon={Download}
          title="No downloadable files found"
          description="Try broadening your search query or switching categories."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDownloads.map((item) => (
            <DownloadCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
