import React, { useEffect, useState } from 'react';
import { 
  Users, 
  BookOpen, 
  CheckSquare, 
  ClipboardList, 
  UserCheck, 
  Calendar as CalendarIcon, 
  Bell, 
  PlusCircle, 
  Clock, 
  PlayCircle,
  ArrowRight,
  TrendingUp,
  FileText,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import StatCard from '../../components/student/common/StatCard';
import StatusBadge from '../../components/student/common/StatusBadge';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import Button from '../../components/common/ui/Button';
import Modal from '../../components/common/ui/Modal';
import { trainerService } from '../../services/trainer.service';
import { useAuth } from '../../hooks/useAuth';

export default function TrainerDashboard() {
  const { userProfile, currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});
  const [batches, setBatches] = useState([]);
  const [todayClasses, setTodayClasses] = useState([]);
  const [activities, setActivities] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [modalType, setModalType] = useState(null); // 'attendance' | 'announcement' | 'quiz'

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      const [sRes, bRes, cRes, aRes, annRes] = await Promise.all([
        trainerService.getDashboardStats(userProfile?.uid),
        trainerService.getAssignedBatches(userProfile?.uid),
        trainerService.getTodayClasses(userProfile?.uid),
        trainerService.getRecentActivities(userProfile?.uid),
        trainerService.getAnnouncements(userProfile?.uid),
      ]);

      setStats(sRes.data || {});
      setBatches(bRes.data || []);
      setTodayClasses(cRes.data || []);
      setActivities(aRes.data || []);
      setAnnouncements(annRes.data || []);
      setLoading(false);
    }
    loadDashboard();
  }, [userProfile?.uid]);

  const displayName = userProfile?.fullName || currentUser?.email?.split('@')[0] || 'Trainer';

  if (loading) {
    return <SkeletonLoader count={4} />;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-smit-600 to-indigo-800 p-6 md:p-8 text-white shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-blue-100">
              <TrendingUp className="w-3.5 h-3.5" /> Faculty Console
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Good day, {displayName}! 👨‍🏫
            </h1>
            <p className="text-xs md:text-sm text-blue-100/90 leading-relaxed">
              Manage your <strong>{stats.activeBatches || 3} assigned batches</strong>, log daily class attendance, and grade student submissions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button variant="secondary" size="sm" onClick={() => setModalType('attendance')}>
              <UserCheck className="w-4 h-4 mr-1.5" />
              Mark Attendance
            </Button>
            <Button variant="primary" size="sm" onClick={() => setModalType('announcement')}>
              <PlusCircle className="w-4 h-4 mr-1.5" />
              New Announcement
            </Button>
          </div>
        </div>
      </div>

      {/* 5 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Active Batches"
          value={stats.activeBatches || 3}
          subtitle="Running Sessions"
          icon={BookOpen}
          color="blue"
        />
        <StatCard
          title="Total Students"
          value={stats.totalStudents || 185}
          subtitle="Enrolled Roster"
          icon={Users}
          color="smit"
        />
        <StatCard
          title="Pending Reviews"
          value={stats.pendingGrading || 18}
          subtitle="Needs Grading"
          icon={CheckSquare}
          color="purple"
        />
        <StatCard
          title="Today's Classes"
          value={stats.classesToday || 2}
          subtitle="Scheduled Sessions"
          icon={ClipboardList}
          color="amber"
        />
        <StatCard
          title="Avg Attendance"
          value={`${stats.avgAttendanceRate || 89.4}%`}
          subtitle="Target >= 85%"
          icon={UserCheck}
          color="emerald"
        />
      </div>

      {/* Quick Actions Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
          Trainer Quick Tools:
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setModalType('attendance')}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Mark Batch Attendance</span>
          </button>
          <button
            onClick={() => setModalType('quiz')}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <CheckSquare className="w-3.5 h-3.5 text-blue-500" />
            <span>Create Quiz / Test</span>
          </button>
          <button
            onClick={() => setModalType('announcement')}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <Bell className="w-3.5 h-3.5 text-purple-500" />
            <span>Post Notice</span>
          </button>
        </div>
      </div>

      {/* Main Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Today's Schedule & Assigned Batches */}
        <div className="lg:col-span-2 space-y-8">
          {/* Today's Schedule */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Clock className="w-5 h-5 text-smit-500" />
                <span>Today's Class Schedule</span>
              </h2>
              <span className="text-xs font-bold text-smit-600 dark:text-smit-400">
                {todayClasses.length} Sessions Scheduled Today
              </span>
            </div>

            <div className="space-y-3">
              {todayClasses.map((cls) => (
                <div
                  key={cls.id}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-smit-50 dark:bg-smit-950/50 font-mono text-[11px] font-extrabold text-smit-700 dark:text-smit-300">
                        {cls.batchCode}
                      </span>
                      <StatusBadge status={cls.status} />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{cls.topic}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {cls.courseName} • {cls.time} • {cls.room}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setModalType('attendance')}
                      className="px-3 py-1.5 rounded-xl bg-smit-500 hover:bg-smit-600 text-white font-bold text-xs flex items-center gap-1 transition-colors"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>{cls.attendanceMarked ? 'Update Attendance' : 'Mark Attendance'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Assigned Batches Overview */}
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              Assigned Batches Roster
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {batches.map((batch) => (
                <div
                  key={batch.id}
                  className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-smit-600 dark:text-smit-400 uppercase tracking-wider">
                        {batch.code}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">{batch.name}</h4>
                    </div>
                    <StatusBadge status={batch.status} />
                  </div>

                  <div className="text-xs text-slate-500 space-y-1">
                    <p>Schedule: <span className="font-semibold text-slate-700 dark:text-slate-300">{batch.timing}</span></p>
                    <p>Enrolled: <span className="font-semibold text-slate-700 dark:text-slate-300">{batch.studentCount} Students</span></p>
                    <p>Venue: <span className="font-semibold text-slate-700 dark:text-slate-300">{batch.room}</span></p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Attendance: <strong className="text-emerald-600">{batch.avgAttendance}%</strong></span>
                    <button className="text-smit-600 dark:text-smit-400 font-bold hover:underline">Manage Batch →</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Activity Feed & Calendar */}
        <div className="space-y-8">
          {/* Student Submissions / Recent Activity */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Bell className="w-4 h-4 text-smit-500" />
                <span>Recent Student Submissions</span>
              </h3>
            </div>

            <div className="space-y-3">
              {activities.map((act) => (
                <div
                  key={act.id}
                  className="p-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 text-xs space-y-1"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900 dark:text-slate-100">{act.studentName}</span>
                    <span className="text-[10px] text-slate-400">{act.time}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">
                    {act.actionText} for <strong className="text-smit-600">{act.itemTitle}</strong>
                  </p>
                  <span className="inline-block font-mono text-[9px] font-bold text-slate-400 uppercase">
                    {act.batchCode}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Bell className="w-4 h-4 text-smit-500" />
                <span>Faculty Announcements</span>
              </h3>
            </div>

            <div className="space-y-3">
              {announcements.map((ann) => (
                <div key={ann.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1 text-xs">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-slate-900 dark:text-slate-100">{ann.title}</h4>
                    <span className="text-[10px] text-slate-400">{ann.date}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">{ann.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Modals */}
      {modalType === 'attendance' && (
        <Modal isOpen={!!modalType} onClose={() => setModalType(null)} title="Mark Batch Attendance">
          <div className="space-y-4">
            <p className="text-xs text-slate-500">Select assigned batch to open daily attendance roster.</p>
            <select className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold">
              {batches.map((b) => (
                <option key={b.id} value={b.id}>{b.code} - {b.name}</option>
              ))}
            </select>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button variant="outline" size="sm" onClick={() => setModalType(null)}>Cancel</Button>
              <Button variant="primary" size="sm" onClick={() => { alert('Attendance roster loaded!'); setModalType(null); }}>
                Open Roster
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {modalType === 'announcement' && (
        <Modal isOpen={!!modalType} onClose={() => setModalType(null)} title="Post Batch Announcement">
          <form onSubmit={(e) => { e.preventDefault(); alert('Announcement posted to students!'); setModalType(null); }} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Title</label>
              <input type="text" required placeholder="e.g. Assignment Deadline Extended" className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Message Detail</label>
              <textarea rows={3} required placeholder="Write announcement details..." className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button variant="outline" size="sm" type="button" onClick={() => setModalType(null)}>Cancel</Button>
              <Button variant="primary" size="sm" type="submit">Publish Announcement</Button>
            </div>
          </form>
        </Modal>
      )}

      {modalType === 'quiz' && (
        <Modal isOpen={!!modalType} onClose={() => setModalType(null)} title="Create New Quiz / Test">
          <form onSubmit={(e) => { e.preventDefault(); alert('Quiz draft saved successfully!'); setModalType(null); }} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Quiz Title</label>
              <input type="text" required placeholder="e.g. React 19 Custom Hooks Test" className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Duration (Minutes)</label>
                <input type="number" defaultValue={20} className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Total Marks</label>
                <input type="number" defaultValue={50} className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800" />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button variant="outline" size="sm" type="button" onClick={() => setModalType(null)}>Cancel</Button>
              <Button variant="primary" size="sm" type="submit">Save Quiz Draft</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
