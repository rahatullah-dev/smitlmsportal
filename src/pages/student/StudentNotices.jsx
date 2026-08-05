import React, { useState, useEffect } from 'react';
import { Bell, Filter } from 'lucide-react';
import NoticeCard from '../../components/student/common/NoticeCard';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import EmptyState from '../../components/common/ui/EmptyState';
import { studentService } from '../../services/student.service';

export default function StudentNotices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [priorityFilter, setPriorityFilter] = useState('all');

  useEffect(() => {
    async function loadNotices() {
      setLoading(true);
      const res = await studentService.getNotices();
      setNotices(res.data || []);
      setLoading(false);
    }
    loadNotices();
  }, []);

  const filteredNotices = notices.filter(
    (n) => priorityFilter === 'all' || n.priority.toLowerCase() === priorityFilter.toLowerCase()
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Official Notices & Announcements
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Stay updated with academic alerts, holiday schedules, submission deadlines, and campus policies.
          </p>
        </div>

        {/* Priority Filter */}
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none"
        >
          <option value="all">All Priorities</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="normal">Normal Priority</option>
        </select>
      </div>

      {loading ? (
        <SkeletonLoader count={3} />
      ) : filteredNotices.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notices found"
          description="No official notices matching your selected priority filter."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredNotices.map((notice) => (
            <NoticeCard key={notice.id} notice={notice} />
          ))}
        </div>
      )}
    </div>
  );
}
