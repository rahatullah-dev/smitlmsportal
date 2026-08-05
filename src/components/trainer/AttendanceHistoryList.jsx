import React, { useState } from 'react';
import { Calendar, CheckCircle2, XCircle, Clock, Eye, Download, ChevronDown, ChevronUp } from 'lucide-react';
import StatusBadge from '../student/common/StatusBadge';
import EmptyState from '../common/ui/EmptyState';

export default function AttendanceHistoryList({ records, batchFilter, onBatchFilterChange }) {
  const [expandedRecord, setExpandedRecord] = useState(null);

  const filteredRecords = batchFilter === 'all'
    ? records
    : records.filter((r) => r.batchCode === batchFilter);

  if (filteredRecords.length === 0) {
    return (
      <EmptyState
        icon={Calendar}
        title="No attendance records found"
        description="No attendance history matches the selected batch filter. Mark attendance for a batch to see records appear here."
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Batch Filter */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Showing <span className="font-bold text-slate-700 dark:text-slate-200">{filteredRecords.length}</span> attendance session(s)
        </p>
        <select
          value={batchFilter}
          onChange={(e) => onBatchFilterChange(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none font-bold"
        >
          <option value="all">All Batches</option>
          <option value="B-11-MERN-AM">B-11-MERN-AM</option>
          <option value="B-09-NEXT-PM">B-09-NEXT-PM</option>
          <option value="B-04-NODE-EVE">B-04-NODE-EVE</option>
        </select>
      </div>

      {/* Records List */}
      <div className="space-y-3">
        {filteredRecords.map((record) => {
          const isExpanded = expandedRecord === record.id;
          const presentPct = ((record.present / record.totalStudents) * 100).toFixed(1);

          return (
            <div
              key={record.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden transition-shadow hover:shadow-md"
            >
              {/* Record Header */}
              <div
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 cursor-pointer"
                onClick={() => setExpandedRecord(isExpanded ? null : record.id)}
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setExpandedRecord(isExpanded ? null : record.id);
                  }
                }}
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  {/* Date Icon */}
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-smit-50 dark:bg-smit-950/30 flex flex-col items-center justify-center border border-smit-200 dark:border-smit-800">
                    <span className="text-[10px] font-bold text-smit-600 uppercase">
                      {new Date(record.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className="text-sm font-extrabold text-smit-700 dark:text-smit-300 leading-none">
                      {new Date(record.date).getDate()}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded-md bg-smit-50 dark:bg-smit-950/50 text-smit-700 dark:text-smit-300 font-mono text-[11px] font-bold">
                        {record.batchCode}
                      </span>
                      <StatusBadge status={record.status} />
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-1 truncate">
                      {record.topic}
                    </p>
                  </div>
                </div>

                {/* Stats + Toggle */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 text-[11px] font-bold">
                    <span className="flex items-center gap-1 text-emerald-600">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {record.present}
                    </span>
                    <span className="flex items-center gap-1 text-rose-500">
                      <XCircle className="w-3.5 h-3.5" /> {record.absent}
                    </span>
                    <span className="flex items-center gap-1 text-amber-500">
                      <Clock className="w-3.5 h-3.5" /> {record.late}
                    </span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-0 border-t border-slate-100 dark:border-slate-800">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                    <div className="text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                      <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100">{record.totalStudents}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Total Students</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20">
                      <p className="text-lg font-extrabold text-emerald-600">{presentPct}%</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Attendance Rate</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-rose-50/50 dark:bg-rose-950/20">
                      <p className="text-lg font-extrabold text-rose-500">{record.absent}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Absent</p>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-amber-50/50 dark:bg-amber-950/20">
                      <p className="text-lg font-extrabold text-amber-500">{record.late}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Late</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] text-slate-400">
                      Marked at: {new Date(record.markedAt).toLocaleString()}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="px-3 py-1.5 rounded-lg text-[11px] font-bold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5"
                        onClick={(e) => { e.stopPropagation(); }}
                      >
                        <Download className="w-3.5 h-3.5" /> Export CSV
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
