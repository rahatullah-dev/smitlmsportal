import React, { useState, useEffect } from 'react';
import { UserCheck, Calendar, Download, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import StatCard from '../../components/student/common/StatCard';
import StatusBadge from '../../components/student/common/StatusBadge';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import Button from '../../components/common/ui/Button';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';

export default function StudentAttendance() {
  const { userProfile } = useAuth();
  const [attendance, setAttendance] = useState({ summary: {}, records: [] });
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState('all');

  useEffect(() => {
    async function loadAttendance() {
      setLoading(true);
      const res = await studentService.getAttendance(userProfile?.uid);
      setAttendance(res.data || { summary: {}, records: [] });
      setLoading(false);
    }
    loadAttendance();
  }, [userProfile?.uid]);

  const handleExport = () => {
    alert('Exporting Attendance Report (PDF/Excel format)...');
  };

  if (loading) {
    return <SkeletonLoader count={4} />;
  }

  const { summary, records } = attendance;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            Attendance Record & Summary
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Monitor class attendance percentages, leave logs, and time-in logs.
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download className="w-4 h-4 mr-1.5" />
          Export Attendance Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Attendance Rate"
          value={`${summary?.percentage || 0}%`}
          subtitle="Minimum 75% required"
          icon={UserCheck}
          color="emerald"
        />
        <StatCard
          title="Present Days"
          value={summary?.present || 0}
          subtitle={`Out of ${summary?.totalClasses || 0} classes`}
          icon={CheckCircle}
          color="blue"
        />
        <StatCard
          title="Late Days"
          value={summary?.late || 0}
          subtitle="Grace time applied"
          icon={Clock}
          color="amber"
        />
        <StatCard
          title="Absent Days"
          value={summary?.absent || 0}
          subtitle="Medical leave logged"
          icon={AlertTriangle}
          color="smit"
        />
      </div>

      {/* Attendance History Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            Attendance History Log
          </h3>

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
          >
            <option value="all">All Months</option>
            <option value="07">July 2026</option>
            <option value="06">June 2026</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Lecture / Topic</th>
                <th className="py-3 px-4">Time In</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-slate-100">{rec.date}</td>
                  <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300 font-medium">{rec.topic}</td>
                  <td className="py-3.5 px-4 text-slate-500 font-mono">{rec.timeIn}</td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={rec.status} />
                  </td>
                  <td className="py-3.5 px-4 text-slate-400">{rec.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
