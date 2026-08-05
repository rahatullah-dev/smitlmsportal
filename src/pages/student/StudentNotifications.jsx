import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle2, FileText, CheckSquare, UserCheck, AlertCircle } from 'lucide-react';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import EmptyState from '../../components/common/ui/EmptyState';
import Button from '../../components/common/ui/Button';
import { studentService } from '../../services/student.service';

export default function StudentNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    async function loadNotifications() {
      setLoading(true);
      const res = await studentService.getNotifications();
      setNotifications(res.data || []);
      setLoading(false);
    }
    loadNotifications();
  }, []);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const filtered = notifications.filter(
    (n) => filter === 'all' || n.type === filter
  );

  if (loading) {
    return <SkeletonLoader count={3} />;
  }

  const getIcon = (type) => {
    switch (type) {
      case 'assignment':
        return <FileText className="w-5 h-5 text-amber-500" />;
      case 'quiz':
        return <CheckSquare className="w-5 h-5 text-blue-500" />;
      case 'attendance':
        return <UserCheck className="w-5 h-5 text-emerald-500" />;
      default:
        return <Bell className="w-5 h-5 text-smit-500" />;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Notifications Center
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            System alerts, assignment deadlines, attendance logs, and quiz results.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={handleMarkAllRead}>
          <CheckCircle2 className="w-4 h-4 mr-1.5" />
          Mark All As Read
        </Button>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto">
        {['all', 'assignment', 'quiz', 'attendance', 'notice'].map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl capitalize transition-colors ${
              filter === t
                ? 'bg-smit-500 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications"
          description="You have no unread or logged notifications in this category."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((ntf) => (
            <div
              key={ntf.id}
              className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                ntf.read
                  ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-75'
                  : 'bg-smit-50/50 dark:bg-smit-950/20 border-smit-200 dark:border-smit-900/50 shadow-sm'
              }`}
            >
              <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0">
                {getIcon(ntf.type)}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{ntf.title}</h4>
                  <span className="text-[10px] text-slate-400 font-medium">{ntf.time}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{ntf.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
