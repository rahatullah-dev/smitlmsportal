import React from 'react';
import { CheckCircle2, XCircle, Clock, Users as UsersIcon } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: 'present', label: 'Present', color: 'emerald', icon: CheckCircle2 },
  { value: 'absent', label: 'Absent', color: 'rose', icon: XCircle },
  { value: 'late', label: 'Late', color: 'amber', icon: Clock },
];

export default function AttendanceMarkingTable({ students, attendanceMap, onStatusChange, onMarkAllPresent }) {
  const presentCount = Object.values(attendanceMap).filter((s) => s === 'present').length;
  const absentCount = Object.values(attendanceMap).filter((s) => s === 'absent').length;
  const lateCount = Object.values(attendanceMap).filter((s) => s === 'late').length;
  const unmarkedCount = students.length - presentCount - absentCount - lateCount;

  return (
    <div className="space-y-4">
      {/* Summary Strip & Bulk Action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
          <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
            <UsersIcon className="w-4 h-4" /> Total: {students.length}
          </span>
          <span className="flex items-center gap-1.5 text-emerald-600">
            <CheckCircle2 className="w-4 h-4" /> Present: {presentCount}
          </span>
          <span className="flex items-center gap-1.5 text-rose-600">
            <XCircle className="w-4 h-4" /> Absent: {absentCount}
          </span>
          <span className="flex items-center gap-1.5 text-amber-600">
            <Clock className="w-4 h-4" /> Late: {lateCount}
          </span>
          {unmarkedCount > 0 && (
            <span className="text-slate-400">Unmarked: {unmarkedCount}</span>
          )}
        </div>
        <button
          type="button"
          onClick={onMarkAllPresent}
          className="px-4 py-2 text-xs font-bold rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-colors shadow-sm"
        >
          Mark All Present
        </button>
      </div>

      {/* Student Attendance Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
              <th className="py-3 px-4">#</th>
              <th className="py-3 px-4">Student</th>
              <th className="py-3 px-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {students.map((student, idx) => {
              const currentStatus = attendanceMap[student.id] || '';
              return (
                <tr
                  key={student.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-3 px-4 text-slate-400 font-mono">{idx + 1}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={student.avatar}
                        alt={student.fullName}
                        className="w-8 h-8 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
                      />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-slate-100">{student.fullName}</p>
                        <p className="text-[10px] font-mono text-slate-400">{student.studentId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      {STATUS_OPTIONS.map((opt) => {
                        const isActive = currentStatus === opt.value;
                        const colorMap = {
                          emerald: isActive
                            ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm shadow-emerald-500/20'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:border-emerald-300 hover:text-emerald-500',
                          rose: isActive
                            ? 'bg-rose-500 text-white border-rose-500 shadow-sm shadow-rose-500/20'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:border-rose-300 hover:text-rose-500',
                          amber: isActive
                            ? 'bg-amber-500 text-white border-amber-500 shadow-sm shadow-amber-500/20'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:border-amber-300 hover:text-amber-500',
                        };
                        const Icon = opt.icon;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => onStatusChange(student.id, opt.value)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-bold transition-all duration-200 ${colorMap[opt.color]}`}
                            aria-label={`Mark ${student.fullName} as ${opt.label}`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
