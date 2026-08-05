import React, { useState, useEffect, useCallback } from 'react';
import { UserCheck, History, CheckCircle2, Calendar, Send } from 'lucide-react';
import Button from '../../components/common/ui/Button';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import AttendanceMarkingTable from '../../components/trainer/AttendanceMarkingTable';
import AttendanceHistoryList from '../../components/trainer/AttendanceHistoryList';
import { trainerService } from '../../services/trainer.service';
import { useAuth } from '../../hooks/useAuth';

const TABS = [
  { id: 'mark', label: 'Mark Attendance', icon: UserCheck },
  { id: 'history', label: 'Attendance History', icon: History },
];

export default function TrainerAttendance() {
  const { userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('mark');

  // Mark Attendance State
  const [selectedBatch, setSelectedBatch] = useState('B-11-MERN-AM');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);
  const [attendanceMap, setAttendanceMap] = useState({});
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // History State
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [historyBatchFilter, setHistoryBatchFilter] = useState('all');

  // Load students for the selected batch
  const loadStudents = useCallback(async () => {
    setLoadingStudents(true);
    setAttendanceMap({});
    setSubmitSuccess(false);
    const res = await trainerService.getStudentsByTrainer(userProfile?.uid);
    const allStudents = res.data || [];
    const batchStudents = allStudents.filter((s) => s.batchCode === selectedBatch);
    setStudents(batchStudents);
    setLoadingStudents(false);
  }, [selectedBatch, userProfile?.uid]);

  useEffect(() => {
    if (activeTab === 'mark') {
      loadStudents();
    }
  }, [activeTab, loadStudents]);

  // Load attendance history
  useEffect(() => {
    if (activeTab === 'history') {
      (async () => {
        setLoadingHistory(true);
        const res = await trainerService.getAttendanceHistory(userProfile?.uid);
        setHistory(res.data || []);
        setLoadingHistory(false);
      })();
    }
  }, [activeTab, userProfile?.uid]);

  const handleStatusChange = (studentId, status) => {
    setAttendanceMap((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleMarkAllPresent = () => {
    const map = {};
    students.forEach((s) => { map[s.id] = 'present'; });
    setAttendanceMap(map);
  };

  const handleSubmitAttendance = async () => {
    // Validate all students are marked
    const unmarked = students.filter((s) => !attendanceMap[s.id]);
    if (unmarked.length > 0) {
      alert(`Please mark attendance for all ${unmarked.length} remaining student(s) before submitting.`);
      return;
    }

    setSubmitting(true);
    await trainerService.markAttendance(selectedBatch, selectedDate, attendanceMap, userProfile?.uid);
    setSubmitting(false);
    setSubmitSuccess(true);
  };

  const markedCount = Object.keys(attendanceMap).length;
  const isComplete = students.length > 0 && markedCount === students.length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
          Attendance Management
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Mark daily class attendance for assigned batches and view historical attendance records.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                isActive
                  ? 'bg-white dark:bg-slate-900 text-smit-600 dark:text-smit-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* MARK ATTENDANCE TAB */}
      {activeTab === 'mark' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
          {/* Batch & Date Selectors */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
            <div className="space-y-1.5 flex-1 min-w-0">
              <label htmlFor="att-batch" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Select Batch
              </label>
              <select
                id="att-batch"
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20 font-bold"
              >
                <option value="B-11-MERN-AM">B-11-MERN-AM — MERN Stack Web Development</option>
                <option value="B-09-NEXT-PM">B-09-NEXT-PM — React 19 & Next.js Masterclass</option>
                <option value="B-04-NODE-EVE">B-04-NODE-EVE — Node.js Microservices & Cloud APIs</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="att-date" className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  id="att-date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-smit-500/20 font-bold"
                />
              </div>
            </div>
          </div>

          {/* Student Roster Marking Table */}
          {loadingStudents ? (
            <SkeletonLoader count={3} />
          ) : students.length === 0 ? (
            <div className="text-center py-12">
              <UserCheck className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-500">No students found for batch {selectedBatch}</p>
              <p className="text-xs text-slate-400 mt-1">Ensure students are enrolled in this batch in the system.</p>
            </div>
          ) : (
            <>
              <AttendanceMarkingTable
                students={students}
                attendanceMap={attendanceMap}
                onStatusChange={handleStatusChange}
                onMarkAllPresent={handleMarkAllPresent}
              />

              {/* Submit Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs text-slate-500">
                  {isComplete ? (
                    <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
                      <CheckCircle2 className="w-4 h-4" /> All {students.length} students marked. Ready to submit.
                    </span>
                  ) : (
                    <span>{markedCount} of {students.length} students marked</span>
                  )}
                </p>

                {submitSuccess ? (
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4" /> Attendance submitted successfully!
                  </div>
                ) : (
                  <Button
                    variant="primary"
                    size="md"
                    icon={Send}
                    isLoading={submitting}
                    isDisabled={!isComplete}
                    onClick={handleSubmitAttendance}
                  >
                    Submit Attendance
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* ATTENDANCE HISTORY TAB */}
      {activeTab === 'history' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          {loadingHistory ? (
            <SkeletonLoader count={3} />
          ) : (
            <AttendanceHistoryList
              records={history}
              batchFilter={historyBatchFilter}
              onBatchFilterChange={setHistoryBatchFilter}
            />
          )}
        </div>
      )}
    </div>
  );
}
